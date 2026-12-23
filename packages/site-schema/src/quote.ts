import { z } from 'zod';
import type { Site } from './site.ts';

const optionalText = (max: number) => z.string().trim().max(max).default('');
const label = z
  .string()
  .max(80)
  .regex(/^[A-Za-z0-9 ._-]*$/)
  .default('');

/** What the browser may send. Unknown keys are refused, so it can never choose the site or the demo flag. */
export const quoteSubmissionSchema = z
  .strictObject({
    /** Made once per form fill. A retry repeats it, so the receiver can ignore copies. */
    submissionId: z.uuid(),
    name: z.string().trim().min(1, 'Enter your name').max(100),
    phone: z
      .string()
      .trim()
      .max(30)
      .refine((v) => v === '' || v.replace(/\D/g, '').length >= 10, 'Enter a phone number with area code')
      .default(''),
    email: z.union([z.literal(''), z.email('Enter an email like name@example.com').max(200)]).default(''),
    zip: z
      .string()
      .trim()
      .regex(/^\d{5}(?:-\d{4})?$/, 'Enter a 5-digit ZIP code')
      // US codes run from 00501 (New York) to 99950 (Alaska). Whether a real code is covered is for the business to answer.
      .refine((zip) => zip.slice(0, 5) >= '00501' && zip.slice(0, 5) <= '99950', 'Check the ZIP code. This one does not exist'),
    jobIds: z
      .array(z.string().regex(/^[a-z0-9-]{1,60}$/))
      .max(30)
      .default([]),
    message: optionalText(2000),
    landingPage: z
      .string()
      .max(200)
      .regex(/^\/(?!\/)[\w\-/.]*$/)
      .default('/'),
    utm: z.strictObject({ source: label, medium: label, campaign: label }).default({ source: '', medium: '', campaign: '' }),
    consentText: z.string().trim().min(1).max(500),
    submittedAt: z.iso.datetime(),
  })
  .refine((q) => q.phone !== '' || q.email !== '', { path: ['phone'], message: 'Enter a phone number or an email' });

export type QuoteSubmission = z.infer<typeof quoteSubmissionSchema>;

/** What a site's own server forwards to a CRM. The three added fields come from server settings. */
export const leadEnvelopeSchema = z.object({
  version: z.literal(1),
  siteId: z.string().min(1),
  isDemo: z.boolean(),
  kind: z.enum(['quote', 'chat']),
  jobs: z.array(z.object({ id: z.string(), label: z.string(), minutes: z.number().optional() })),
  submission: quoteSubmissionSchema,
});
export type LeadEnvelope = z.infer<typeof leadEnvelopeSchema>;

/** The sentence shown beside the form and stored with the request. A demo that really sends must name who receives it. */
export function consentTextFor(site: Pick<Site, 'brand' | 'kind' | 'leads'>): string {
  return site.kind === 'demo' && site.leads.destination !== 'preview'
    ? `This is a demo. MTK Codex receives this request and may contact me about it, not ${site.brand}.`
    : `${site.brand} may contact me about this request.`;
}
