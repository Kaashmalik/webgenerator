import { consentTextFor, type Site } from '@mtk/site-schema';
import { readLimited } from './body.ts';
import { checkQuote, toLeadEnvelope, type SubmitResult } from './index.ts';
import { HEADERS, sign } from './signature.ts';

// SERVER ONLY. Holds the signing key. No page script may import this file; tools/check-build.mjs checks the built sites.

export type QuoteHandlerOptions = {
  site: Site;
  /** Where leads go, and the key for this one site. Both come from the server's own settings. */
  destination: { url: string; key: string };
  /** Addresses allowed to send this form, for example https://handyman-demo.mtkcodex.tech */
  origins: readonly string[];
  /** Says whether this visitor may send now. Must be shared between server copies once public. */
  allow: (visitor: string) => Promise<boolean>;
  visitorOf: (request: Request) => string;
  /** Codes and ids only. Never pass names, numbers or messages to it. */
  log?: (event: { code: string; submissionId?: string; status?: number }) => void;
  fetch?: (url: string, init: RequestInit) => Promise<Response>;
  now?: () => number;
  timeoutMs?: number;
};

const HTTP: Record<SubmitResult['status'], number> = { preview: 200, received: 200, invalid: 422, failed: 502 };
const reply = (result: SubmitResult, status = HTTP[result.status]) =>
  new Response(JSON.stringify(result), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const refuse = (status: number, retryable = false) => reply({ status: 'failed', retryable }, status);

/** Until the owner approves a live connection, leads can only go to this computer. */
export function assertLocal(url: string): void {
  const { protocol, hostname } = new URL(url);
  if (protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(hostname))
    throw new Error('Live lead destinations are not approved yet. Use a local test address.');
}

/** The one place a quote crosses from the public internet to a CRM. */
export function createQuoteHandler(options: QuoteHandlerOptions): (request: Request) => Promise<Response> {
  const { site, destination, origins, allow, visitorOf, log = () => {}, fetch: send = globalThis.fetch, now = Date.now, timeoutMs = 5000 } = options;
  assertLocal(destination.url);
  if (destination.key.length < 32) throw new Error('A signing key needs at least 32 characters');

  const deliver = async (body: string): Promise<number> => {
    const time = String(now());
    const response = await send(destination.url, {
      method: 'POST',
      redirect: 'error',
      signal: AbortSignal.timeout(timeoutMs),
      headers: {
        'content-type': 'application/json',
        [HEADERS.site]: site.id,
        [HEADERS.time]: time,
        [HEADERS.signature]: await sign(destination.key, site.id, time, body),
      },
      body,
    });
    await response.body?.cancel();
    return response.status;
  };

  return async (request) => {
    if (request.method !== 'POST') return refuse(405);
    // Browsers always send Origin with a cross-site POST, so other websites cannot use this form.
    if (!origins.includes(request.headers.get('origin') ?? '')) return refuse(403);
    if (!/^application\/json\b/i.test(request.headers.get('content-type') ?? '')) return refuse(415);
    if (!(await allow(visitorOf(request)))) return refuse(429, true);
    const text = await readLimited(request);
    if (text === null) return refuse(413);
    let input: unknown;
    try {
      input = JSON.parse(text);
    } catch {
      return refuse(400);
    }
    const checked = checkQuote(input);
    if (!checked.ok) return reply({ status: 'invalid', errors: checked.errors });
    const { quote } = checked;
    // The stored consent must be the sentence this site really shows.
    if (quote.consentText !== consentTextFor(site)) return reply({ status: 'invalid', errors: { consentText: 'Consent text does not match' } });

    const { submissionId } = quote;
    const body = JSON.stringify(toLeadEnvelope(site, quote));
    // Two tries. The receiver ignores a repeated submissionId, so a lost answer cannot create two leads.
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const status = await deliver(body);
        if (status >= 200 && status < 300) {
          log({ code: 'lead_delivered', submissionId, status });
          return reply({ status: 'received', reference: submissionId.slice(0, 8).toUpperCase() });
        }
        log({ code: 'lead_refused', submissionId, status });
        if (status < 500 && status !== 429) return refuse(502);
      } catch {
        log({ code: 'lead_unreachable', submissionId });
      }
    }
    return refuse(502, true);
  };
}
