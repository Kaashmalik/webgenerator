import { describe, expect, it } from 'vitest';
import { defineSite, quoteSubmissionSchema, siteSchema, type SiteInput } from './index.ts';

const demo: SiteInput = {
  id: 'demo-example',
  kind: 'demo',
  brand: 'Example',
  trade: 'handyman',
  origin: 'https://example.mtkcodex.tech',
  title: 'Example handyman demo',
  description: 'A demo website that shows how a handyman business could present its services online.',
  phone: { display: '555-0118', e164: '+15555550118' },
  navigation: [{ label: 'Services', href: '#services' }],
  primaryAction: { label: 'Get a quote', href: '#quote' },
  services: [{ id: 'drywall', title: 'Drywall', summary: 'Holes and cracks', href: '#quote' }],
  indexable: false,
  leads: { destination: 'preview' },
};
const client: SiteInput = {
  ...demo,
  id: 'client-example',
  kind: 'client',
  phone: { display: '(212) 736-5000', e164: '+12127365000' },
  indexable: true,
  leads: { destination: 'client-crm', turnstileSiteKey: '1x00000000000000000000AA' },
  verification: { verifiedBy: 'QA', verifiedOn: '2026-12-22', permissionForPhotos: true },
};
const errorsOf = (input: unknown) => siteSchema.safeParse(input).error?.issues.map((i) => i.path.join('.')) ?? [];

describe('site config', () => {
  it('accepts a demo and leaves chat off by default', () => {
    expect(defineSite(demo).chat).toEqual({ provider: 'none' });
  });
  it('accepts a verified client', () => {
    expect(defineSite(client).kind).toBe('client');
  });
  it('refuses a demo that could be indexed, misroute leads or show a real number', () => {
    expect(errorsOf({ ...demo, indexable: true })).toEqual(['indexable']);
    expect(errorsOf({ ...demo, leads: { destination: 'jellybean' } })).toEqual(['leads.destination']);
    expect(errorsOf({ ...demo, phone: client.phone })).toEqual(['phone.e164']);
  });
  it('refuses a client with unverified facts, a fictional number or nowhere to send leads', () => {
    const { verification: _unused, ...unverified } = client;
    expect(errorsOf(unverified)).toEqual(['verification']);
    expect(errorsOf({ ...client, phone: demo.phone })).toEqual(['phone.e164']);
    const { turnstileSiteKey } = client.leads;
    expect(errorsOf({ ...client, leads: { destination: 'preview', turnstileSiteKey } })).toEqual(['leads.destination']);
    expect(errorsOf({ ...client, leads: { destination: 'mtkcodex', turnstileSiteKey } })).toEqual(['leads.destination']);
    expect(errorsOf({ ...client, leads: { destination: 'email' } })).toEqual(['leads.turnstileSiteKey']);
  });
  it('takes real reviews with a source link on a client site, and refuses any on a demo', () => {
    const review = {
      author: 'Maria G.',
      text: 'Fixed three things in one visit.',
      rating: 5,
      source: 'Google',
      url: 'https://g.page/r/example',
      date: '2026-11-02',
    };
    expect(errorsOf({ ...client, reviews: [review] })).toEqual([]);
    expect(errorsOf({ ...demo, reviews: [review] })).toEqual(['reviews']);
    expect(errorsOf({ ...client, reviews: [{ ...review, rating: 6 }] })).toEqual(['reviews.0.rating']);
    expect(errorsOf({ ...client, reviews: [{ ...review, url: 'http://insecure.example' }] })).toEqual(['reviews.0.url']);
  });
  it('refuses duplicate jobs and links to other sites', () => {
    const job = { id: 'fan', label: 'Fan', minutes: 60 };
    expect(errorsOf({ ...demo, jobs: [job, job] })).toEqual(['jobs']);
    for (const href of ['https://evil.example', '//evil.example', 'javascript:alert(1)'])
      expect(errorsOf({ ...demo, primaryAction: { label: 'Go', href } })).toEqual(['primaryAction.href']);
  });
  it('names the site and the field in the build error', () => {
    expect(() => defineSite({ ...demo, title: '' })).toThrow(/demo-example[\s\S]*title/);
  });
});

describe('quote submission', () => {
  const quote = {
    submissionId: '6f1c1a52-6a0e-4a53-9f0e-0f5f3d1f8a11',
    name: 'Sam Example',
    phone: '(555) 555-0123',
    zip: '78701',
    consentText: 'You may contact me about this request.',
    submittedAt: '2026-12-22T10:00:00.000Z',
  };
  it('accepts one contact method and fills the rest', () => {
    const parsed = quoteSubmissionSchema.parse(quote);
    expect(parsed).toMatchObject({ email: '', jobIds: [], landingPage: '/' });
  });
  it('needs a phone or an email', () => {
    expect(quoteSubmissionSchema.safeParse({ ...quote, phone: '' }).error?.issues[0]?.message).toBe('Enter a phone number or an email');
    expect(quoteSubmissionSchema.safeParse({ ...quote, phone: '', email: 'sam@example.com' }).success).toBe(true);
  });
  it('refuses fields only the server may set', () => {
    expect(quoteSubmissionSchema.safeParse({ ...quote, siteId: 'other-site' }).success).toBe(false);
    expect(quoteSubmissionSchema.safeParse({ ...quote, isDemo: false }).success).toBe(false);
  });
  it.each([
    { zip: '7870' },
    { zip: '00000' },
    { zip: '00500' },
    { zip: '99999' },
    { phone: '12345' },
    { email: 'nope' },
    { landingPage: '//evil.example' },
    { message: 'x'.repeat(2001) },
  ])('refuses %o', (bad) => {
    expect(quoteSubmissionSchema.safeParse({ ...quote, ...bad }).success).toBe(false);
  });
});
