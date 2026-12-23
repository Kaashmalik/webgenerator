import type { LeadEnvelope } from '@mtk/site-schema';
import { HEADERS, sign } from './signature.ts';

// SERVER ONLY. Turns one checked lead into the request a destination expects.

export type Destination =
  /** MTK Codex, Jelly Bean or a client's CRM: anything that follows the rules in receiver.ts. */
  | { via: 'signed'; url: string; key: string; live?: boolean }
  /** An email to the business, sent through Resend. For a client without a CRM. */
  | { via: 'email'; apiKey: string; from: string; to: string };

export type Target = { live: boolean; request(lead: LeadEnvelope, time: string): Promise<{ url: string; headers: Record<string, string>; body: string }> };

/** Without the `live` setting, leads can only go to this computer. */
export function assertLocal(url: string): void {
  const { protocol, hostname } = new URL(url);
  if (protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(hostname))
    throw new Error('Live lead destinations are not approved for this site. Use a local test address.');
}

/** Plain text, so nothing a visitor types can become a link or a picture in the business's inbox. */
export function leadEmail(lead: LeadEnvelope): { subject: string; text: string } {
  const { submission: quote } = lead;
  // Line breaks could forge extra lines above the message, so every field but the message is kept on one.
  const line = (value: string) => value.replace(/\s+/g, ' ').trim();
  const rows = {
    Jobs: lead.jobs.map((job) => job.label).join(', '),
    Name: quote.name,
    Phone: quote.phone,
    Email: quote.email,
    'ZIP code': quote.zip,
    'First page': quote.landingPage,
    Campaign: [quote.utm.source, quote.utm.medium, quote.utm.campaign].filter(Boolean).join(' / '),
    Sent: quote.submittedAt,
    'Agreed to': quote.consentText,
  };
  const facts = Object.entries(rows).flatMap(([name, value]) => (value ? [`${name}: ${line(value)}`] : []));
  return {
    subject: line(`${lead.isDemo ? '[Demo] ' : ''}Quote request from ${quote.name}, ${quote.zip}`),
    text: [...facts, ...(quote.message ? ['', 'Message:', quote.message] : [])].join('\n'),
  };
}

export function targetFor(destination: Destination): Target {
  if (destination.via === 'email') {
    const { apiKey, from, to } = destination;
    if (!apiKey || !from || !to) throw new Error('Email leads need a key, a sender and a receiver');
    return {
      live: true,
      async request(lead) {
        const { email, submissionId } = lead.submission;
        return {
          url: 'https://api.resend.com/emails',
          // The same id on a second try, so Resend sends one email.
          headers: { 'content-type': 'application/json', authorization: `Bearer ${apiKey}`, 'idempotency-key': `${lead.siteId}:${submissionId}` },
          body: JSON.stringify({ from, to: [to], ...(email && { reply_to: email }), ...leadEmail(lead) }),
        };
      },
    };
  }
  const { url, key, live = false } = destination;
  if (!live) assertLocal(url);
  else if (new URL(url).protocol !== 'https:') throw new Error('A live destination needs an https address');
  if (key.length < 32) throw new Error('A signing key needs at least 32 characters');
  return {
    live,
    async request(lead, time) {
      const body = JSON.stringify(lead);
      return {
        url,
        headers: {
          'content-type': 'application/json',
          [HEADERS.site]: lead.siteId,
          [HEADERS.time]: time,
          [HEADERS.signature]: await sign(key, lead.siteId, time, body),
        },
        body,
      };
    },
  };
}
