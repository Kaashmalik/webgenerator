import { consentTextFor, type LeadEnvelope, type Site } from '@mtk/site-schema';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { serverSubmitter } from './index.ts';
import { createLeadReceiver } from './receiver.ts';
import { createQuoteHandler, type QuoteHandlerOptions } from './server.ts';
import { HEADERS, sign } from './signature.ts';
import { assertLocal } from './targets.ts';

const key = 'k'.repeat(40);
const NOW = Date.parse('2026-12-22T10:00:00.000Z');
const site = {
  id: 'demo-punch-list',
  kind: 'demo',
  brand: 'Punch List',
  jobs: [{ id: 'faucet', label: 'Dripping faucet', minutes: 45 }],
  leads: { destination: 'mtkcodex' },
} as unknown as Site;
const quote = {
  submissionId: '6f1c1a52-6a0e-4a53-9f0e-0f5f3d1f8a11',
  name: 'Sam Example',
  email: 'sam@example.com',
  zip: '78701',
  jobIds: ['faucet', 'made-up'],
  consentText: consentTextFor(site),
  submittedAt: '2026-12-22T10:00:00.000Z',
};

function lab(change: Partial<QuoteHandlerOptions> = {}) {
  const saved = new Map<string, LeadEnvelope>();
  const receive = createLeadReceiver({
    sites: { [site.id]: { key, isDemo: true }, 'client-real': { key: 'r'.repeat(40), isDemo: false } },
    now: () => NOW,
    store: { saveOnce: async (id, lead) => !saved.has(id) && Boolean(saved.set(id, lead)) },
  });
  const calls: Request[] = [];
  const logs: unknown[] = [];
  const crm = async (url: string, init: RequestInit) => {
    const { signal: _signal, ...rest } = init;
    const request = new Request(url, rest);
    calls.push(request.clone());
    return receive(request);
  };
  const handle = createQuoteHandler({
    site,
    destination: { via: 'signed', url: 'http://127.0.0.1:9/leads', key },
    origins: ['http://localhost:4511'],
    allow: async () => true,
    visitorOf: () => 'v',
    log: (event) => logs.push(event),
    fetch: crm,
    now: () => NOW,
    ...change,
  });
  const post = (body: unknown = quote, headers: Record<string, string> = {}) =>
    handle(
      new Request('http://localhost:4511/api/quote', {
        method: 'POST',
        headers: { origin: 'http://localhost:4511', 'content-type': 'application/json', ...headers },
        body: typeof body === 'string' ? body : JSON.stringify(body),
      }),
    );
  return { handle, post, receive, saved, calls, logs, crm };
}
const read = async (response: Response) => ({ http: response.status, ...((await response.json()) as object) });

describe('site server route', () => {
  it('delivers one signed demo lead, with site facts set by the server', async () => {
    const { post, saved, calls, logs } = lab();
    expect(await read(await post())).toEqual({ http: 200, status: 'received', reference: '6F1C1A52' });
    expect([...saved.values()]).toMatchObject([{ siteId: 'demo-punch-list', isDemo: true, kind: 'quote', jobs: [{ id: 'faucet' }] }]);
    expect(JSON.stringify([...calls[0]!.headers])).not.toContain(key);
    expect(JSON.stringify(logs)).not.toMatch(/Sam|sam@|78701/);
  });
  it('saves one lead when the same request is sent again', async () => {
    const { post, saved } = lab();
    await post();
    expect(await read(await post())).toMatchObject({ status: 'received' });
    expect(saved.size).toBe(1);
  });
  it('retries once when the answer is lost, without a second lead', async () => {
    const flow = lab();
    let first = true;
    const { post } = lab({
      fetch: async (url, init) => {
        const response = await flow.crm(url, init);
        if (!first) return response;
        first = false;
        throw new Error('connection lost');
      },
    });
    expect(await read(await post())).toMatchObject({ status: 'received' });
    expect(flow.calls).toHaveLength(2);
    expect(flow.saved.size).toBe(1);
  });
  it('never reports success when the CRM is down or refuses', async () => {
    const down = vi.fn(async () => new Response(null, { status: 503 }));
    expect(await read(await lab({ fetch: down }).post())).toEqual({ http: 502, status: 'failed', retryable: true });
    expect(down).toHaveBeenCalledTimes(2);
    const refused = vi.fn(async () => new Response(null, { status: 401 }));
    expect(await read(await lab({ fetch: refused }).post())).toEqual({ http: 502, status: 'failed', retryable: false });
    expect(refused).toHaveBeenCalledTimes(1);
  });
  it.each([
    ['another website', quote, { origin: 'https://evil.example' }, 403],
    ['a plain form post', quote, { 'content-type': 'text/plain' }, 415],
    ['broken JSON', '{', {}, 400],
    ['a huge body', JSON.stringify({ ...quote, message: 'x'.repeat(20_000) }), {}, 413],
    ['fields only the server may set', { ...quote, isDemo: false }, {}, 422],
    ['a changed consent sentence', { ...quote, consentText: 'Anything goes' }, {}, 422],
    ['a missing contact', { ...quote, email: '' }, {}, 422],
  ])('refuses %s before contacting the CRM', async (_name, body, headers, status) => {
    const { post, calls } = lab();
    expect((await post(body, headers as Record<string, string>)).status).toBe(status);
    expect(calls).toHaveLength(0);
  });
  it('stops a visitor who sends too often, and other methods', async () => {
    const { post, calls } = lab({ allow: async () => false });
    expect((await post()).status).toBe(429);
    expect(calls).toHaveLength(0);
    expect((await lab().handle(new Request('http://localhost:4511/api/quote'))).status).toBe(405);
  });
  it('will not start with a live address or a short key', () => {
    for (const url of ['https://mtkcodex.tech/api', 'http://127.0.0.1.evil.example/', 'https://localhost/'])
      expect(() => assertLocal(url)).toThrow(/not approved/);
    expect(() => lab({ destination: { via: 'signed', url: 'http://localhost:1/', key: 'short' } })).toThrow(/32/);
  });
});

describe('CRM receiver rules', () => {
  const lead = { version: 1, siteId: site.id, isDemo: true, kind: 'quote', jobs: [], submission: quote };
  const signed = async (body: string, { as = site.id, with: secret = key, at = NOW } = {}) =>
    lab().receive(
      new Request('http://127.0.0.1/leads', {
        method: 'POST',
        headers: { [HEADERS.site]: as, [HEADERS.time]: String(at), [HEADERS.signature]: await sign(secret, as, String(at), body) },
        body,
      }),
    );
  it('accepts a good lead', async () => expect((await signed(JSON.stringify(lead))).status).toBe(201));
  it('refuses a wrong key, an unknown site and an old request the same way', async () => {
    const body = JSON.stringify(lead);
    for (const options of [{ with: 'w'.repeat(40) }, { as: 'nobody' }, { as: '__proto__' }, { at: NOW - 6 * 60_000 }])
      expect((await signed(body, options)).status).toBe(401);
  });
  it('refuses a changed body', async () => {
    const signature = await sign(key, site.id, String(NOW), JSON.stringify(lead));
    const request = new Request('http://127.0.0.1/leads', {
      method: 'POST',
      headers: { [HEADERS.site]: site.id, [HEADERS.time]: String(NOW), [HEADERS.signature]: signature },
      body: JSON.stringify({ ...lead, kind: 'chat' }),
    });
    expect((await lab().receive(request)).status).toBe(401);
  });
  it('stops a site speaking for another, and a demo filing a real lead', async () => {
    expect((await signed(JSON.stringify({ ...lead, siteId: 'client-real' }))).status).toBe(403);
    expect((await signed(JSON.stringify({ ...lead, isDemo: false }))).status).toBe(403);
  });
});

describe('browser side', () => {
  afterEach(() => vi.unstubAllGlobals());
  it('calls only the site route, and trusts nothing but a clear answer', async () => {
    const fetch = vi.fn(async () => Response.json({ status: 'received', reference: 'A' }));
    vi.stubGlobal('fetch', fetch);
    expect(await serverSubmitter.submit(quote)).toEqual({ status: 'received', reference: 'A' });
    expect(fetch).toHaveBeenCalledWith('/api/quote', expect.anything());
    for (const odd of [
      new Response('<html>'),
      Response.json({ status: 'received' }, { status: 500 }),
      Response.json({}),
      Response.json({ status: 'preview' }),
    ]) {
      vi.stubGlobal('fetch', async () => odd);
      expect(await serverSubmitter.submit(quote)).toMatchObject({ status: 'failed' });
    }
  });
});
