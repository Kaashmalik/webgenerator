import { consentTextFor, type LeadEnvelope, type Site } from '@mtk/site-schema';
import { readLimited } from './body.ts';
import { checkQuote, toLeadEnvelope, type SubmitResult } from './index.ts';
import { targetFor, type Destination } from './targets.ts';

// SERVER ONLY. Holds the keys. No page script may import this file; tools/check-build.mjs checks the built sites.

export type QuoteHandlerOptions = {
  site: Site;
  /** Where leads go, and the key for this one site. Both come from the server's own settings. */
  destination: Destination;
  /** Addresses allowed to send this form, for example https://handyman-demo.mtkcodex.tech */
  origins: readonly string[];
  /** Says whether this visitor may send now. Must be shared between server copies once public. */
  allow: (visitor: string) => Promise<boolean>;
  visitorOf: (request: Request) => string;
  /** The bot check. Required for any live destination; the local lab has none. */
  human?: (request: Request) => Promise<boolean>;
  /** Told when a checked lead could not be delivered, so a person can act. Gets no personal details. */
  alert?: (event: { code: string; submissionId: string; status?: number }) => Promise<void>;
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

/** The one place a quote crosses from the public internet to a CRM. */
export function createQuoteHandler(options: QuoteHandlerOptions): (request: Request) => Promise<Response> {
  const {
    site,
    destination,
    origins,
    allow,
    visitorOf,
    human,
    alert,
    log = () => {},
    fetch: send = globalThis.fetch,
    now = Date.now,
    timeoutMs = 5000,
  } = options;
  const target = targetFor(destination);
  if (target.live && !human) throw new Error('A live destination needs a bot check');

  const deliver = async (lead: LeadEnvelope): Promise<number> => {
    const { url, headers, body } = await target.request(lead, String(now()));
    const response = await send(url, { method: 'POST', redirect: 'error', signal: AbortSignal.timeout(timeoutMs), headers, body });
    await response.body?.cancel();
    return response.status;
  };
  /** The visitor already hears that it failed. A broken alert must not change that answer. */
  const giveUp = async (event: { code: string; submissionId: string; status?: number }, retryable: boolean) => {
    await alert?.(event).catch(() => log({ code: 'alert_failed', submissionId: event.submissionId }));
    return refuse(502, retryable);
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

    // After the form is known to be good: a check can be used only once, and a typing mistake should not spend it.
    if (human && !(await human(request))) return reply({ status: 'failed', retryable: true, reason: 'check' }, 403);

    const { submissionId } = quote;
    const lead = toLeadEnvelope(site, quote);
    let last: { code: string; submissionId: string; status?: number } = { code: 'lead_unreachable', submissionId };
    // Two tries. The receiver ignores a repeated submissionId, so a lost answer cannot create two leads.
    for (let attempt = 1; attempt <= 2; attempt += 1) {
      try {
        const status = await deliver(lead);
        if (status >= 200 && status < 300) {
          log({ code: 'lead_delivered', submissionId, status });
          return reply({ status: 'received', reference: submissionId.slice(0, 8).toUpperCase() });
        }
        last = { code: 'lead_refused', submissionId, status };
        log(last);
        if (status < 500 && status !== 429) return giveUp(last, false);
      } catch {
        last = { code: 'lead_unreachable', submissionId };
        log(last);
      }
    }
    return giveUp(last, true);
  };
}
