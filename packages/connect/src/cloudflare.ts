import type { Site } from '@mtk/site-schema';
import { PROOF_HEADER, QUOTE_ROUTE } from './index.ts';
import { createQuoteHandler } from './server.ts';
import type { Destination } from './targets.ts';

// SERVER ONLY. The one server route of a site on Cloudflare, with the shared limit and bot check a public form needs.

/** The parts of a D1 database this file uses. */
type Database = {
  prepare(sql: string): { bind(...values: unknown[]): { first<T>(column: string): Promise<T | null>; run(): Promise<unknown> } };
};

export type Env = {
  /** 'yes' lets leads leave this site. Anything else, or missing, and the form answers that it could not send. */
  LEADS_LIVE?: string;
  /** Destination `email` needs the RESEND_ and LEAD_EMAIL_ settings; every other one needs LEAD_URL and LEAD_KEY. */
  LEAD_URL?: string;
  LEAD_KEY?: string;
  RESEND_API_KEY?: string;
  LEAD_EMAIL_FROM?: string;
  LEAD_EMAIL_TO?: string;
  /** Who hears that a lead could not be delivered. Uses RESEND_API_KEY and LEAD_EMAIL_FROM. */
  ALERT_EMAIL_TO?: string;
  TURNSTILE_SECRET?: string;
  DB?: Database;
};

/** Per visitor, per hour. A person correcting a mistake stays well below it. */
export const LIMIT = { max: 8, seconds: 3600 };
/** Run once per site: `wrangler d1 execute <name> --remote --file packages/connect/limits.sql`. One statement counts and answers, so two requests cannot both slip through. */
const COUNT = `INSERT INTO rate_limits (key, count, resets_at) VALUES (?1, 1, ?2)
ON CONFLICT (key) DO UPDATE SET
  count = CASE WHEN resets_at <= ?3 THEN 1 ELSE count + 1 END,
  resets_at = CASE WHEN resets_at <= ?3 THEN ?2 ELSE resets_at END
RETURNING count`;

export async function underLimit(db: Database, visitor: string, now: number): Promise<boolean> {
  const seconds = Math.floor(now / 1000);
  await db.prepare('DELETE FROM rate_limits WHERE resets_at <= ?1').bind(seconds).run();
  const count = await db
    .prepare(COUNT)
    .bind(visitor, seconds + LIMIT.seconds, seconds)
    .first<number>('count');
  return typeof count === 'number' && count <= LIMIT.max;
}

/** The address is mixed with a secret and hashed, so the table never holds an address or a guessable stand-in. */
export async function visitorKey(ip: string, secret: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${secret}:${ip}`));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

/** Asks Cloudflare whether the bot check passed, on this website. No answer counts as no. */
export async function passedCheck(token: string, secret: string, hostname: string, send: typeof fetch = globalThis.fetch): Promise<boolean> {
  if (!token || token.length > 2048) return false;
  try {
    const response = await send('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      signal: AbortSignal.timeout(5000),
      body: new URLSearchParams({ secret, response: token }),
    });
    const result = (await response.json()) as { success?: boolean; hostname?: string };
    return result.success === true && result.hostname === hostname;
  } catch {
    return false;
  }
}

function destinationOf(site: Site, env: Env): Destination | null {
  if (site.leads.destination === 'email') {
    const { RESEND_API_KEY: apiKey, LEAD_EMAIL_FROM: from, LEAD_EMAIL_TO: to } = env;
    return apiKey && from && to ? { via: 'email', apiKey, from, to } : null;
  }
  return env.LEAD_URL && env.LEAD_KEY ? { via: 'signed', url: env.LEAD_URL, key: env.LEAD_KEY, live: true } : null;
}

const log = (event: object) => console.log(JSON.stringify(event));
const closed = (code: string) => {
  log({ code });
  return Response.json({ status: 'failed', retryable: false }, { status: 503, headers: { 'cache-control': 'no-store' } });
};

/** Answers QUOTE_ROUTE. A missing setting closes the form instead of leaving it open without a limit or a check. */
export async function handleQuote(site: Site, request: Request, env: Env, send: typeof fetch = (...args) => globalThis.fetch(...args)): Promise<Response> {
  const { DB: db, TURNSTILE_SECRET: secret } = env;
  if (env.LEADS_LIVE !== 'yes' || site.leads.destination === 'preview') return closed('leads_off');
  const destination = destinationOf(site, env);
  if (!destination || !db || !secret) return closed('settings_missing');
  try {
    const visitor = await visitorKey(request.headers.get('cf-connecting-ip') ?? 'unknown', secret);
    return await createQuoteHandler({
      site,
      destination,
      origins: [site.origin],
      visitorOf: () => visitor,
      allow: (key) => underLimit(db, key, Date.now()),
      human: (from) => passedCheck(from.headers.get(PROOF_HEADER) ?? '', secret, new URL(site.origin).hostname, send),
      log,
      fetch: send,
      alert: async ({ code, submissionId, status }) => {
        const { RESEND_API_KEY: key, LEAD_EMAIL_FROM: from, ALERT_EMAIL_TO: to } = env;
        if (!key || !from || !to) return;
        const response = await send('https://api.resend.com/emails', {
          method: 'POST',
          signal: AbortSignal.timeout(5000),
          headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
          body: JSON.stringify({
            from,
            to: [to],
            subject: `${site.brand}: a quote request was not delivered`,
            text: `The visitor was told that it did not send, and to call.\nReason: ${code}${status ? ` (${status})` : ''}\nReference: ${submissionId}\nThe details are not in this email and were not kept.`,
          }),
        });
        if (!response.ok) throw new Error(`Alert email answered ${response.status}`);
      },
    })(request);
  } catch (error) {
    return closed(error instanceof Error ? `quote_error: ${error.message}` : 'quote_error');
  }
}

/** A client site's whole Worker: its built files, plus the one route. */
export const siteWorker = (site: Site) => ({
  fetch: (request: Request, env: Env & { ASSETS: { fetch(request: Request): Promise<Response> } }): Promise<Response> =>
    new URL(request.url).pathname === QUOTE_ROUTE ? handleQuote(site, request, env) : env.ASSETS.fetch(request),
});
