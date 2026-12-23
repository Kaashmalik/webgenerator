import { defineSite, faqSchema, type Job, type Site, type SiteInput } from '@mtk/site-schema';
import { z } from 'zod';

/** Everything that makes one site: its facts, its words and its look. One file per site, in sites/<id>/site.config.ts. */

const text = (max: number) => z.string().trim().min(1).max(max);
const id = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const hex = z.string().regex(/^#[0-9a-f]{6}$/, 'Use a color like #1a2b3c');

/** What the drawing does when this fault is picked. */
export const signs = ['leak', 'noise', 'heat', 'dead', 'spark', 'dirt'] as const;
export const drawings = ['fridge', 'oven', 'dishwasher', 'washer', 'dryer', 'microwave'] as const;

const faultSchema = z.object({
  id,
  label: text(40),
  /** How it reads in a quote request, where the unit is not beside it. */
  job: text(60),
  sign: z.enum(signs),
  /** Safe checks anyone can do. */
  tryFirst: z.array(text(180)).min(1).max(4),
  /** When to stop and leave it alone. */
  stop: text(220),
});
const unitSchema = z.object({
  id,
  name: text(24),
  title: text(60),
  summary: text(160),
  drawing: z.enum(drawings),
  faults: z.array(faultSchema).min(1).max(4),
  /** Where the maker's label is. */
  label: text(140),
  page: z.object({
    heading: text(80),
    lead: text(240),
    included: z.array(text(120)).min(2),
    confirm: z.array(text(120)).min(2),
    notThis: text(260),
    faqs: z.array(faqSchema).min(1),
  }),
});
const step = z.object({ title: text(50), text: text(220) });

export const contentSchema = z.object({
  look: z.object({
    font: z.enum(['gabarito', 'archivo', 'jost']),
    radius: z.enum(['0px', '6px', '14px', '22px']),
    colors: z.object({
      page: hex,
      surface: hex,
      wall: hex,
      ink: hex,
      strong: hex,
      strongHover: hex,
      accent: hex,
      accentHover: hex,
      onAccent: hex,
      tint: hex,
      line: hex,
      error: hex,
    }),
  }),
  home: z.object({
    heading: text(60),
    lead: text(200),
    /** The fault shown before anyone picks. */
    start: id,
    steps: z.object({ title: text(60), items: z.array(step).length(3) }),
    labels: z.object({ title: text(60), lead: text(200) }),
    honest: z.object({ title: text(60), lead: text(200), items: z.array(step).min(2).max(4) }),
    close: z.object({ title: text(60), text: text(200) }),
  }),
  pages: z.object({
    services: z.object({ title: text(60), lead: text(200) }),
    areas: z.object({
      title: text(60),
      lead: text(200),
      zones: z.array(z.object({ name: text(40), when: text(60), text: text(200) })).min(1),
      outside: text(200),
    }),
    questions: z.object({ title: text(60), lead: text(200), groups: z.array(z.object({ title: text(40), items: z.array(faqSchema).min(1) })).min(1) }),
    estimate: z.object({ title: text(60), lead: text(200) }),
  }),
  hours: z.array(text(60)).min(1).max(4),
  units: z.array(unitSchema).min(2).max(6),
});
export type Content = z.infer<typeof contentSchema>;
export type Unit = Content['units'][number];
export type Fault = Unit['faults'][number];
/** Services and jobs come from `units`, so they are written once. */
export type SiteFile = { site: Omit<SiteInput, 'services' | 'jobs' | 'navigation' | 'primaryAction'> } & z.input<typeof contentSchema>;

export const faultId = (unit: Pick<Unit, 'id'>, fault: Pick<Fault, 'id'>): string => `${unit.id}-${fault.id}`;

export function defineSiteFile(input: SiteFile): { site: Site; content: Content } {
  const { site: facts, ...rest } = input;
  const parsed = contentSchema.safeParse(rest);
  if (!parsed.success) throw new Error(`Site config "${facts.id}" is not valid:\n${z.prettifyError(parsed.error)}`);
  const content = parsed.data;
  const jobs: Job[] = content.units.flatMap((unit) => unit.faults.map((fault) => ({ id: faultId(unit, fault), label: fault.job })));
  if (!jobs.some((job) => job.id === content.home.start)) throw new Error(`Site config "${facts.id}": home.start is not one of its faults`);
  const site = defineSite({
    ...facts,
    // A build for a private preview address stays out of search, whatever the config says. Workers have no `process`.
    indexable: facts.indexable && globalThis.process?.env?.['SITE_PREVIEW'] !== '1',
    navigation: [
      { label: 'Repairs', href: '/services/' },
      { label: 'Areas', href: '/service-areas/' },
      { label: 'Questions', href: '/faq/' },
    ],
    primaryAction: { label: 'Get a quote', href: '/estimate/' },
    services: content.units.map(({ id: unit, title, summary }) => ({ id: unit, title, summary, href: `/services/${unit}/` })),
    jobs,
  });
  return { site, content };
}
