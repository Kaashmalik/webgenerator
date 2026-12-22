import { afterEach, describe, expect, it, vi } from 'vitest';
import { quoteSubmissionSchema } from '@mtk/site-schema';
import { previewSubmitter, serverSubmitter, submitterFor, toLeadEnvelope } from './index.ts';

const quote = {
  submissionId: '6f1c1a52-6a0e-4a53-9f0e-0f5f3d1f8a11',
  name: 'Sam Example',
  email: 'sam@example.com',
  zip: '78701',
  jobIds: ['faucet', 'made-up'],
  consentText: 'You may contact me about this request.',
  submittedAt: '2026-12-22T10:00:00.000Z',
};
afterEach(() => vi.unstubAllGlobals());

describe('quote submission', () => {
  it('checks a preview without any network request', async () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    expect(await previewSubmitter.submit(quote)).toEqual({ status: 'preview', quote: quoteSubmissionSchema.parse(quote) });
    expect(fetch).not.toHaveBeenCalled();
  });
  it('returns one message per wrong field', async () => {
    expect(await previewSubmitter.submit({ ...quote, name: '', zip: 'x', email: '' })).toEqual({
      status: 'invalid',
      errors: { name: 'Enter your name', zip: 'Enter a 5-digit ZIP code', phone: 'Enter a phone number or an email' },
    });
  });
  it('sends nothing for a preview, and uses the site server for every CRM', () => {
    expect(submitterFor('preview')).toBe(previewSubmitter);
    for (const crm of ['mtkcodex', 'jellybean', 'client-crm', 'email'] as const) expect(submitterFor(crm)).toBe(serverSubmitter);
  });
  it('marks demo leads and keeps only real jobs', () => {
    const site = { id: 'demo-punch-list', kind: 'demo' as const, jobs: [{ id: 'faucet', label: 'Dripping faucet', minutes: 45 }] };
    expect(toLeadEnvelope(site, quoteSubmissionSchema.parse(quote))).toMatchObject({
      siteId: 'demo-punch-list',
      isDemo: true,
      kind: 'quote',
      jobs: [{ id: 'faucet' }],
    });
  });
});
