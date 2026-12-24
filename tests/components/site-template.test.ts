import { afterEach, describe, expect, it, vi } from 'vitest';
import { contentSchema, defineSiteFile, type SiteFile } from '../../apps/site-template/src/config.ts';
import file from '../../sites/demo-appliance/site.config.ts';

const input = file as SiteFile;
describe('a site from one config file', () => {
  afterEach(() => vi.unstubAllEnvs());
  it('turns every fault into a job and every appliance into a service', () => {
    const { site, content } = defineSiteFile(input);
    expect(site.services).toHaveLength(content.units.length);
    expect(site.jobs).toHaveLength(content.units.flatMap((unit) => unit.faults).length);
    expect(site.jobs.map((job) => job.id)).toContain('washer-shaking');
  });
  it('stops the build, naming the place, when the config is wrong', () => {
    expect(() => defineSiteFile({ ...input, home: { ...input.home, heading: '' } })).toThrow(/home\.heading/);
    expect(() => defineSiteFile({ ...input, look: { ...input.look, colors: { ...input.look.colors, ink: 'red;}' } } })).toThrow(/look\.colors\.ink/);
  });
  it('keeps a preview build of a client site out of search', () => {
    const client = {
      ...input,
      site: {
        ...input.site,
        id: 'client-a',
        kind: 'client',
        origin: 'https://client.example',
        phone: { display: '(512) 867-5309', e164: '+15128675309' },
        indexable: true,
        verification: { verifiedBy: 'QA', verifiedOn: '2026-12-22', permissionForPhotos: true },
        leads: { destination: 'email', turnstileSiteKey: '1x00000000000000000000AA' },
      },
    } as SiteFile;
    expect(defineSiteFile(client).site.indexable).toBe(true);
    vi.stubEnv('SITE_PREVIEW', '1');
    expect(defineSiteFile(client).site.indexable).toBe(false);
  });
  /** Every text pair the template puts together. 4.5 is the WCAG AA limit for body text. */
  it('has readable colors', () => {
    const { colors } = contentSchema.shape.look.parse(input.look);
    const light = (hex: string) => {
      const [r, g, b] = [1, 3, 5]
        .map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255)
        .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as [number, number, number];
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ratio = (a: string, b: string) => {
      const [hi, lo] = [light(a), light(b)].sort((x, y) => y - x) as [number, number];
      return (hi + 0.05) / (lo + 0.05);
    };
    for (const [text, back] of [
      [colors.ink, colors.page],
      [colors.ink, colors.wall],
      [colors.ink, colors.tint],
      [colors.onAccent, colors.accent],
      [colors.onAccent, colors.accentHover],
      ['#ffffff', colors.strong],
      ['#ffffff', colors.strongHover],
      [colors.error, colors.page],
      [colors.focus ?? colors.ink, colors.wall],
    ] as const)
      expect(ratio(text, back), `${text} on ${back}`).toBeGreaterThanOrEqual(4.5);
  });
});
