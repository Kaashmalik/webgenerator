import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import type { Site } from '../../packages/site-schema/src/index.ts';
import Button from '../../packages/ui/src/Button.astro';
import DemoNotice from '../../packages/ui/src/DemoNotice.astro';
import Faq from '../../packages/ui/src/Faq.astro';
import QuoteForm from '../../packages/ui/src/QuoteForm.astro';
import Seo from '../../packages/ui/src/Seo.astro';
import SiteHeader from '../../packages/ui/src/SiteHeader.astro';
import { site as dusk } from '../../apps/demo-dusk/src/site.ts';
import { site as punchList } from '../../apps/demo-punch-list/src/site.ts';

let container: AstroContainer;
beforeAll(async () => {
  container = await AstroContainer.create();
});
type Component = Parameters<AstroContainer['renderToString']>[0];
const render = (component: unknown, props: Record<string, unknown>, slot = '') =>
  container.renderToString(component as Component, { props, slots: { default: slot } });

describe('shared components', () => {
  it('renders a link or a button from one component', async () => {
    expect(await render(Button, { href: '/#quote' }, 'Go')).toMatch(/<a [^>]*href="\/#quote"/);
    expect(await render(Button, { type: 'submit' }, 'Go')).toMatch(/<button [^>]*type="submit"/);
  });
  it('offers every navigation link and the phone inside a native phone menu', async () => {
    const html = await render(SiteHeader, { site: punchList }, 'Logo');
    const menu = html.slice(html.indexOf('<details'), html.indexOf('</details>'));
    for (const { href } of punchList.navigation) expect(menu).toContain(`href="${href}"`);
    expect(menu).toContain('href="tel:+15555550118"');
  });
  it('links every form field to its label and error', async () => {
    const html = await render(QuoteForm, { site: dusk });
    for (const name of ['name', 'phone', 'email', 'zip', 'message']) {
      expect(html).toContain(`for="quote-form-${name}"`);
      expect(html).toMatch(new RegExp(`id="quote-form-${name}"[^>]*aria-describedby="quote-form-${name}-error"`));
    }
  });
  it('says plainly that the preview form sends nothing, and starts disabled for visitors without script', async () => {
    const html = await render(QuoteForm, { site: dusk });
    expect(html).toContain('not sent');
    expect(html).toMatch(/<button[^>]*disabled/);
    expect(html).toContain('This form needs JavaScript');
  });
  it('has an announced place for problems, outside any single field', async () => {
    const html = await render(QuoteForm, { site: punchList });
    expect(html).toMatch(/<div[^>]*role="alert"[^>]*data-error-summary/);
    expect(html).toContain('or call 555-0118');
  });
  it('escapes text from the config', async () => {
    const html = await render(Faq, { items: [{ question: '<img src=x onerror=1>', answer: 'ok' }] });
    expect(html).not.toContain('<img src=x');
  });
  it('labels a demo as a demo', async () => {
    expect(await render(DemoNotice, { brand: 'Dusk' })).toContain('Dusk is a made-up business');
  });
  it('gives demos noindex and no business data, and gives a verified client both', async () => {
    const demo = await render(Seo, { site: dusk });
    expect(demo).toContain('noindex, nofollow');
    expect(demo).not.toContain('ld+json');
    const client = {
      ...dusk,
      kind: 'client',
      indexable: true,
      verification: { verifiedBy: 'QA', verifiedOn: '2026-12-22', permissionForPhotos: true },
    } as Site;
    const html = await render(Seo, { site: client });
    expect(html).toContain('index, follow');
    expect(html).toContain('ld+json');
  });
});
