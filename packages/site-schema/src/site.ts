import { z } from 'zod';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase words joined by hyphens');
const text = (max: number) => z.string().trim().min(1).max(max);
/** An in-page anchor or a path on this site. Full addresses are refused, so a config cannot link away by accident. */
const localHref = z.string().regex(/^(?:#[a-z][\w-]*|\/(?!\/)[\w\-/]*(?:#[a-z][\w-]*)?)$/, 'Use "#section" or "/path/"');

export const phoneSchema = z.object({
  display: text(24),
  /** E.164, for example +15555550118. */
  e164: z.string().regex(/^\+[1-9]\d{7,14}$/, 'Use the +1XXXXXXXXXX form'),
});

export const jobSchema = z.object({
  id: slug,
  label: text(60),
  /** Typical minutes on site. Leave it out when the job must be seen first; the site then says "Assessment required". */
  minutes: z.number().int().min(15).max(480).optional(),
});

export const serviceSchema = z.object({
  id: slug,
  title: text(60),
  summary: text(160),
  href: localHref,
});

export const faqSchema = z.object({ question: text(140), answer: text(600) });
export const linkSchema = z.object({ label: text(40), href: localHref });

/** Where quote requests go. `preview` sends nothing. Every other one goes through the site's own server route. */
export const leadDestinationSchema = z.enum(['preview', 'mtkcodex', 'jellybean', 'client-crm', 'email']);

/** Live chat is optional. A site with `none` loads no chat code. */
export const chatSchema = z.discriminatedUnion('provider', [
  z.object({ provider: z.literal('none') }),
  z.object({ provider: z.literal('crisp'), websiteId: z.uuid() }),
]);

/** Proof that a person checked a real client's facts. Never present on a demo. */
export const verificationSchema = z.object({
  verifiedBy: text(80),
  verifiedOn: z.iso.date(),
  permissionForPhotos: z.literal(true),
});

/**
 * A review a real customer left on a public platform, copied word for word with a link to it.
 * Never on a demo. No rating markup is built from these: search engines ignore self-published business ratings.
 */
export const reviewSchema = z.object({
  /** First name and last initial, as the platform shows it. */
  author: text(40),
  text: text(500),
  rating: z.number().int().min(1).max(5),
  /** Where it was left, for example "Google". */
  source: text(30),
  url: z.url({ protocol: /^https$/ }),
  date: z.iso.date(),
});

const uniqueIds = (items: { id: string }[]) => new Set(items.map((item) => item.id)).size === items.length;

export const siteSchema = z
  .object({
    id: slug,
    kind: z.enum(['demo', 'client']),
    brand: text(60),
    trade: z.enum(['handyman', 'outdoor-lighting', 'appliance-repair', 'garage-doors', 'plumbing', 'hvac', 'electrical', 'cleaning', 'moving', 'other']),
    /** The final address, used for canonical links. */
    origin: z.url({ protocol: /^https$/ }).refine((url) => new URL(url).origin === url, 'Use only https://host'),
    title: text(60),
    description: z.string().trim().min(50).max(160),
    phone: phoneSchema,
    navigation: z.array(linkSchema).min(1).max(6),
    primaryAction: linkSchema,
    services: z.array(serviceSchema).min(1).refine(uniqueIds, 'Service ids must be unique'),
    jobs: z.array(jobSchema).refine(uniqueIds, 'Job ids must be unique').default([]),
    faqs: z.array(faqSchema).default([]),
    indexable: z.boolean(),
    leads: z.object({
      destination: leadDestinationSchema,
      /** Cloudflare Turnstile's public key for this site. The secret one stays in the host's settings. */
      turnstileSiteKey: z
        .string()
        .regex(/^[\w.-]{10,80}$/)
        .optional(),
    }),
    chat: chatSchema.default({ provider: 'none' }),
    verification: verificationSchema.optional(),
    reviews: z.array(reviewSchema).max(12).default([]),
  })
  .superRefine((site, ctx) => {
    const fail = (path: string[], message: string) => ctx.addIssue({ code: 'custom', path, message });
    if (site.kind === 'demo') {
      if (site.indexable) fail(['indexable'], 'Demo sites must never be indexable');
      if (!['preview', 'mtkcodex'].includes(site.leads.destination)) fail(['leads', 'destination'], 'Demo leads may only go to preview or mtkcodex');
      if (!/^\+1\d{3}55501\d{2}$/.test(site.phone.e164)) fail(['phone', 'e164'], 'Demos must use a fictional 555-01XX number');
      if (site.verification) fail(['verification'], 'A demo is fictional and cannot be verified');
      if (site.reviews.length) fail(['reviews'], 'A demo business has no customers, so it can have no reviews');
      return;
    }
    if (!site.verification) fail(['verification'], 'A client site needs verified facts and photo permission');
    if (site.leads.destination === 'preview') fail(['leads', 'destination'], 'A client site needs a real lead destination');
    // The MTK Codex endpoint takes demo requests only, so a client's customers would be turned away there.
    if (site.leads.destination === 'mtkcodex') fail(['leads', 'destination'], 'Client leads go to the client: use email, client-crm or jellybean');
    if (!site.leads.turnstileSiteKey) fail(['leads', 'turnstileSiteKey'], 'A form that sends needs a bot check');
    if (/^\+1\d{3}55501\d{2}$/.test(site.phone.e164)) fail(['phone', 'e164'], 'This is a fictional number');
  });

export type Site = z.infer<typeof siteSchema>;
export type SiteInput = z.input<typeof siteSchema>;
export type Job = z.infer<typeof jobSchema>;
export type Service = z.infer<typeof serviceSchema>;
export type Faq = z.infer<typeof faqSchema>;
export type Review = z.infer<typeof reviewSchema>;
export type LinkItem = z.infer<typeof linkSchema>;

/** Validates a site config. The build stops with a readable message when it is wrong. */
export function defineSite(input: SiteInput): Site {
  const result = siteSchema.safeParse(input);
  if (!result.success) throw new Error(`Site config "${input.id}" is not valid:\n${z.prettifyError(result.error)}`);
  return result.data;
}
