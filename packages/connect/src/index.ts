import { leadEnvelopeSchema, quoteSubmissionSchema, type Job, type LeadEnvelope, type QuoteSubmission, type Site } from '@mtk/site-schema';

export type FieldErrors = Record<string, string>;
export type SubmitResult =
  /** Checked, but nothing left the browser. */
  { status: 'preview' } | { status: 'received'; reference: string } | { status: 'invalid'; errors: FieldErrors } | { status: 'failed'; retryable: boolean };

/** Every destination implements this one method, so forms never know which CRM they feed. */
export interface QuoteSubmitter {
  submit(input: unknown): Promise<SubmitResult>;
}

export function checkQuote(input: unknown): { ok: true; quote: QuoteSubmission } | { ok: false; errors: FieldErrors } {
  const result = quoteSubmissionSchema.safeParse(input);
  if (result.success) return { ok: true, quote: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) errors[String(issue.path[0] ?? 'form')] ??= issue.message;
  return { ok: false, errors };
}

/** Phase 3 submitter: checks the form and makes no network request. */
export const previewSubmitter: QuoteSubmitter = {
  async submit(input) {
    const checked = checkQuote(input);
    return checked.ok ? { status: 'preview', quote: checked.quote } : { status: 'invalid', errors: checked.errors };
  },
};

/** The site's own server route. The browser never learns the CRM address or any key. */
export const QUOTE_ROUTE = '/api/quote';

/** Checks in the browser first, then hands the quote to the site's own server. */
export const serverSubmitter: QuoteSubmitter = {
  async submit(input) {
    const checked = checkQuote(input);
    if (!checked.ok) return { status: 'invalid', errors: checked.errors };
    try {
      // eslint-disable-next-line no-restricted-globals -- the single network call a page may make
      const response = await fetch(QUOTE_ROUTE, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(checked.quote) });
      const result = (await response.json()) as SubmitResult;
      // Only a clear "received" counts as success. Anything unexpected is a failure the visitor hears about.
      if (result.status === 'received' && response.ok) return result;
      if (result.status === 'invalid' && result.errors) return result;
      return { status: 'failed', retryable: result.status === 'failed' && result.retryable === true };
    } catch {
      return { status: 'failed', retryable: true };
    }
  },
};

/** Which CRM a site feeds is decided on its server, so every real destination uses the same route here. */
export function submitterFor(destination: Site['leads']['destination']): QuoteSubmitter {
  return destination === 'preview' ? previewSubmitter : serverSubmitter;
}

/** Runs on a site's server. Site id and demo flag come from its config, never from the visitor. */
export function toLeadEnvelope(site: Pick<Site, 'id' | 'kind' | 'jobs'>, submission: QuoteSubmission): LeadEnvelope {
  const jobs: Job[] = site.jobs.filter((job) => submission.jobIds.includes(job.id));
  return leadEnvelopeSchema.parse({ version: 1, siteId: site.id, isDemo: site.kind === 'demo', kind: 'quote', jobs, submission });
}
