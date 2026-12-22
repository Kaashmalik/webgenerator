import { leadEnvelopeSchema, type LeadEnvelope } from '@mtk/site-schema';
import { readLimited } from './body.ts';
import { HEADERS, isSigned } from './signature.ts';

/**
 * Reference receiver: the rules a CRM endpoint must follow. Used by the local test CRM. The MTK Codex endpoint
 * will be written in its own repository against the same tests, once approved.
 */
export type LeadStore = {
  /** Saves once per site and submission id, in one step. Returns false when it was already there. */
  saveOnce(id: string, lead: LeadEnvelope): Promise<boolean>;
};
export type KnownSite = { key: string; isDemo: boolean };

const answer = (status: number, code: string) => new Response(JSON.stringify({ code }), { status, headers: { 'content-type': 'application/json' } });

export function createLeadReceiver({ sites, store, now = Date.now }: { sites: Readonly<Record<string, KnownSite>>; store: LeadStore; now?: () => number }) {
  return async (request: Request): Promise<Response> => {
    if (request.method !== 'POST') return answer(405, 'method');
    const body = await readLimited(request, 32 * 1024);
    if (body === null) return answer(413, 'too_large');
    const header = (name: string) => request.headers.get(name) ?? '';
    const siteId = header(HEADERS.site);
    const site = Object.hasOwn(sites, siteId) ? sites[siteId] : undefined;
    // An unknown site and a wrong key get the same answer, so site names cannot be guessed.
    if (!site || !(await isSigned(site.key, siteId, header(HEADERS.time), body, header(HEADERS.signature), now()))) return answer(401, 'unauthorized');
    let input: unknown;
    try {
      input = JSON.parse(body);
    } catch {
      return answer(400, 'json');
    }
    const lead = leadEnvelopeSchema.safeParse(input);
    if (!lead.success) return answer(422, 'shape');
    // A site can only speak for itself, and a demo can never file a real lead.
    if (lead.data.siteId !== siteId || lead.data.isDemo !== site.isDemo) return answer(403, 'site');
    const saved = await store.saveOnce(`${siteId}:${lead.data.submission.submissionId}`, lead.data);
    return saved ? answer(201, 'saved') : answer(200, 'duplicate');
  };
}
