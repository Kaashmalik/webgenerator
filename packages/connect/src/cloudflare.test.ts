import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { consentTextFor, leadEnvelopeSchema, type Site } from '@mtk/site-schema';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { handleQuote, LIMIT, siteWorker, underLimit, visitorKey, type Env } from './cloudflare.ts';
import { PROOF_HEADER } from './index.ts';
import { HEADERS, isSigned } from './signature.ts';
import { leadEmail, targetFor } from './targets.ts';

const KEY = 'k'.repeat(40);
const make = (destination: Site['leads']['destination']) =>
  ({
    id: 'client-a',
    kind: 'client',
    brand: 'Client A',
    origin: 'https://client.example',
    jobs: [{ id: 'fridge', label: 'Fridge is warm' }],
    leads: { destination },
  }) as unknown as Site;
const crm = make('client-crm');
const quote = {
  submissionId: '6f1c1a52-6a0e-4a53-9f0e-0f5f3d1f8a11',
  name: 'Sam Example',
  email: 'sam@example.com',
  zip: '78701',
  jobIds: ['fridge'],
  message: 'Side door',
  consentText: consentTextFor(crm),
  submittedAt: '2026-12-22T10:00:00.000Z',
};

/** The real SQL on a real SQLite, in the shape of D1. */
function d1(): NonNullable<Env['DB']> {
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync(new URL('../limits.sql', import.meta.url), 'utf8'));
  return {
    prepare: (sql) => ({
      bind: (...values) => ({
        first: async <T>(column: string) => ((db.prepare(sql).get(...(values as string[])) as Record<string, T> | undefined)?.[column] ?? null) as T | null,
        run: async () => db.prepare(sql).run(...(values as string[])),
      }),
    }),
  };
}
function setUp({ human = true, hostname = 'client.example', status = 201 } = {}) {
  const sent: { url: string; init: RequestInit }[] = [];
  const send = (async (url: string, init: RequestInit) => {
    sent.push({ url, init });
    if (url.includes('siteverify')) return Response.json({ success: human, hostname });
    return new Response(null, { status: url.includes('resend') ? 200 : status });
  }) as typeof fetch;
  const env: Env = { LEADS_LIVE: 'yes', LEAD_URL: 'https://crm.example/leads', LEAD_KEY: KEY, TURNSTILE_SECRET: 'ts', DB: d1() };
  const post = (site = crm, change: Env = {}, body: object = quote) =>
    handleQuote(
      site,
      new Request('https://client.example/api/quote', {
        method: 'POST',
        headers: { origin: 'https://client.example', 'content-type': 'application/json', 'cf-connecting-ip': '203.0.113.5', [PROOF_HEADER]: 'token' },
        body: JSON.stringify(body),
      }),
      { ...env, ...change },
      send,
    );
  return { post, sent, urls: () => sent.map(({ url }) => new URL(url).hostname) };
}
afterEach(() => vi.restoreAllMocks());
const quiet = () => vi.spyOn(console, 'log').mockImplementation(() => undefined);

describe('live form on Cloudflare', () => {
  it('checks the visitor, then delivers one signed lead', async () => {
    quiet();
    const { post, sent, urls } = setUp();
    expect(await (await post()).json()).toEqual({ status: 'received', reference: '6F1C1A52' });
    expect(urls()).toEqual(['challenges.cloudflare.com', 'crm.example']);
    const { headers, body } = sent[1]!.init as { headers: Record<string, string>; body: string };
    expect(await isSigned(KEY, 'client-a', headers[HEADERS.time]!, body, headers[HEADERS.signature]!, Date.now())).toBe(true);
    expect(JSON.parse(body)).toMatchObject({ siteId: 'client-a', isDemo: false });
  });
  it('stays closed when any setting is missing or it is not switched on', async () => {
    quiet();
    for (const change of [
      { LEADS_LIVE: '' },
      { LEAD_KEY: '' },
      { TURNSTILE_SECRET: '' },
      { DB: undefined as never },
      { LEAD_URL: 'http://crm.example/' },
      { LEAD_KEY: 'short' },
    ]) {
      const { post, urls } = setUp();
      expect((await post(crm, change)).status, JSON.stringify(change)).toBe(503);
      expect(urls()).not.toContain('crm.example');
    }
    expect((await setUp().post(make('preview'))).status).toBe(503);
  });
  it('sends nothing for a bot, or for a check passed on another website', async () => {
    quiet();
    for (const options of [{ human: false }, { hostname: 'evil.example' }]) {
      const { post, urls } = setUp(options);
      const answer = await post();
      expect([answer.status, await answer.json()]).toEqual([403, { status: 'failed', retryable: true, reason: 'check' }]);
      expect(urls()).toEqual(['challenges.cloudflare.com']);
    }
  });
  it('does not spend the check on a form with a mistake', async () => {
    const { post, urls } = setUp();
    expect((await post(crm, {}, { ...quote, zip: 'x' })).status).toBe(422);
    expect(urls()).toEqual([]);
  });
  it('emails an alert without personal details when a lead is lost, and never claims success', async () => {
    quiet();
    const { post, sent } = setUp({ status: 503 });
    const answer = await post(crm, { RESEND_API_KEY: 'r', LEAD_EMAIL_FROM: 'site@client.example', ALERT_EMAIL_TO: 'owner@client.example' });
    expect(await answer.json()).toEqual({ status: 'failed', retryable: true });
    const alert = String(sent.at(-1)!.init.body);
    expect(alert).toContain('was not delivered');
    expect(alert).not.toMatch(/Sam|sam@|78701|Side door/);
  });
  it('can email the lead instead, once per request', async () => {
    quiet();
    const { post, sent } = setUp();
    const answer = await post(make('email'), { RESEND_API_KEY: 'r', LEAD_EMAIL_FROM: 'site@client.example', LEAD_EMAIL_TO: 'office@client.example' });
    expect(answer.status).toBe(200);
    const { headers, body } = sent[1]!.init as { headers: Record<string, string>; body: string };
    expect(headers['idempotency-key']).toBe(`client-a:${quote.submissionId}`);
    expect(JSON.parse(body)).toMatchObject({ to: ['office@client.example'], reply_to: 'sam@example.com', subject: 'Quote request from Sam Example, 78701' });
  });
  it('serves the site files for every other address', async () => {
    const files = { fetch: vi.fn(async () => new Response('page')) };
    expect(await (await siteWorker(crm).fetch(new Request('https://client.example/services/'), { ASSETS: files })).text()).toBe('page');
  });
});

describe('shared limit', () => {
  it('counts each visitor apart and starts again after the hour', async () => {
    const db = d1();
    const now = Date.parse('2026-12-23T10:00:00Z');
    const tries = [];
    for (let i = 0; i <= LIMIT.max; i += 1) tries.push(await underLimit(db, 'a', now + i));
    expect(tries).toEqual([...Array<boolean>(LIMIT.max).fill(true), false]);
    expect(await underLimit(db, 'b', now)).toBe(true);
    expect(await underLimit(db, 'a', now + LIMIT.seconds * 1000 + 1000)).toBe(true);
  });
  it('never stores an address', async () => {
    expect(await visitorKey('203.0.113.5', 's')).toMatch(/^[0-9a-f]{64}$/);
    expect(await visitorKey('203.0.113.5', 's')).not.toBe(await visitorKey('203.0.113.5', 'other'));
  });
});

describe('targets', () => {
  it('needs https and a long key when live', () => {
    expect(() => targetFor({ via: 'signed', url: 'http://crm.example/', key: KEY, live: true })).toThrow(/https/);
    expect(() => targetFor({ via: 'signed', url: 'https://crm.example/', key: KEY })).toThrow(/not approved/);
    expect(() => targetFor({ via: 'email', apiKey: '', from: 'a', to: 'b' })).toThrow(/Email leads/);
  });
  it('keeps typed line breaks out of the subject and the facts', () => {
    const lead = leadEnvelopeSchema.parse({
      version: 1,
      siteId: 'a',
      isDemo: false,
      kind: 'quote',
      jobs: [],
      submission: { ...quote, name: 'Sam\nPhone: 555' },
    });
    const { subject, text } = leadEmail(lead);
    expect(subject).not.toContain('\n');
    expect(text).toContain('Name: Sam Phone: 555');
    expect(text).not.toMatch(/^Phone: 555/m);
  });
});
