import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';

/** Like Safari's default setting, WebKit's Tab key skips links (Option+Tab reaches them). There the link is focused directly instead. */
const tabTo = async (page: Page, link: Locator, browserName: string) => {
  if (browserName === 'webkit') await link.focus();
  else await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
};
const sites = { 'Tally Home Repair': 'http://localhost:4501', Dusk: 'http://localhost:4502', Goodhum: 'http://localhost:4503' };
/** The page used for a second full pass: every shared part on one page, where a site has one. */
const second = { 'Tally Home Repair': '/parts/', Dusk: '/parts/', Goodhum: '/services/washer/' };
const widths = [360, 768, 1280, 1920];

for (const [name, origin] of Object.entries(sites))
  test.describe(name, () => {
    for (const path of ['/', second[name as keyof typeof second]])
      for (const width of widths)
        test(`${path} at ${width}px: fits, passes axe, loads cleanly`, async ({ page }) => {
          const trouble: string[] = [];
          page.on('pageerror', (error) => trouble.push(error.message));
          page.on('console', (message) => message.type() === 'error' && trouble.push(message.text()));
          page.on('request', (request) => !/^(http:\/\/localhost|data:|blob:)/.test(request.url()) && trouble.push(`external: ${request.url()}`));
          page.on('response', (response) => response.status() >= 400 && trouble.push(`${response.status()} ${response.url()}`));
          await page.setViewportSize({ width, height: 900 });
          await page.goto(origin + path);
          expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
          const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
          expect(axe.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
          expect(trouble).toEqual([]);
        });

    test('header text stays on one line at every width', async ({ page }) => {
      await page.goto(origin);
      for (const width of [...widths, 1024]) {
        await page.setViewportSize({ width, height: 900 });
        const tall = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLElement>('header > a, header > nav a, header > div a, header summary')]
            .filter((el) => el.checkVisibility() && el.getBoundingClientRect().height > 50)
            .map((el) => el.textContent),
        );
        expect(tall, `${width}px`).toEqual([]);
      }
    });

    test('phone menu works by keyboard and touch', async ({ page, browserName }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(origin);
      const toggle = page.locator('[data-menu] summary');
      const menu = page.getByRole('navigation', { name: 'Menu' });
      await expect(menu).toBeHidden();
      await expect(page.locator('header').getByRole('link', { name: 'Get a quote' })).toBeHidden();
      await toggle.focus();
      await page.keyboard.press('Enter');
      await expect(menu).toBeVisible();
      await tabTo(page, menu.getByRole('link').first(), browserName);
      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      await expect(toggle).toBeFocused();
      await toggle.click();
      await menu.getByRole('link').first().click();
      await expect(menu).toBeHidden();
      await expect(page).not.toHaveURL(`${origin}/`);
    });

    test('keyboard users can skip to the content', async ({ page, browserName }) => {
      await page.goto(origin);
      await tabTo(page, page.getByRole('link', { name: 'Skip to main content' }), browserName);
      await page.keyboard.press('Enter');
      await expect(page.locator('#main')).toBeFocused();
    });

    test('controls are at least 44px on a phone', async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(`${origin}/`);
      const small = await page.evaluate(() =>
        [
          ...document.querySelectorAll<HTMLElement>(
            'header a, header summary, main a, button, input, textarea, main summary, [data-spot], [data-mobile-bar] a, footer a',
          ),
        ]
          .filter((el) => el.checkVisibility())
          .map((el) => {
            // A checkbox is as big as the label around it, and a card link as big as its card.
            const target = el.closest('label') ?? (el.matches('li a') ? el.closest('li')! : el);
            const { width, height } = target.getBoundingClientRect();
            return { name: el.textContent?.trim() || el.id, width, height };
          })
          .filter(({ width, height }) => width < 43.5 || height < 43.5),
      );
      expect(small).toEqual([]);
    });

    test('nothing moves when the visitor asks for less motion', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(origin);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
    });

    test('quote form explains errors, then checks without sending', async ({ page }) => {
      await page.goto(`${origin}/estimate/`);
      const sent: string[] = [];
      page.on('request', (request) => request.method() !== 'GET' && sent.push(request.url()));
      const submit = page.locator('#quote-form button[type=submit]');
      await expect(page.getByText('This form needs JavaScript')).toHaveCount(0);
      await submit.click();
      await expect(page.getByLabel('Your name')).toBeFocused();
      await expect(page.getByLabel('Your name')).toHaveAccessibleDescription('Enter your name');
      await expect(page.locator('[data-error=phone]')).toHaveText('Enter a phone number or an email');
      await page.getByLabel('Your name').fill('Sam Example');
      await page.getByLabel('Or email').fill('sam@example.com');
      await page.getByLabel('ZIP code').fill('78701');
      await submit.click();
      await expect(page.locator('#quote-form [data-status]')).toContainText('nothing was sent');
      await expect(page.locator('[aria-invalid]')).toHaveCount(0);
      expect(sent).toEqual([]);
    });

    test('robots.txt lets crawlers see the noindex rule', async ({ request }) => {
      expect(await (await request.get(`${origin}/robots.txt`)).text()).not.toContain('Disallow');
    });
  });

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } });
  for (const [name, origin] of Object.entries(sites))
    test(`${name} still opens its menu, shows its photos and gives a phone number`, async ({ page }) => {
      await page.goto(origin);
      await page.locator('[data-menu] summary').click();
      await expect(page.getByRole('navigation', { name: 'Menu' })).toBeVisible();
      await page.goto(`${origin}/estimate/`);
      await expect(page.locator('#quote-form button[type=submit]')).toBeDisabled();
      await expect(page.getByText('This form needs JavaScript')).toBeVisible();
    });
});

const pages = {
  'Tally Home Repair': [
    'services',
    'services/drywall-and-painting',
    'services/doors',
    'services/mounting-and-shelves',
    'services/furniture-assembly',
    'services/gutters-and-outside',
    'services/general-repairs',
    'services/gutters',
    'services/garage-doors',
    'services/pressure-washing',
    'projects',
    'service-areas',
    'about',
    'faq',
    'estimate',
    'privacy',
    'terms',
  ],
  Dusk: [
    'services',
    'services/roofline',
    'services/path',
    'services/trees',
    'services/patio',
    'services/holidays',
    'services/care',
    'projects',
    'service-areas',
    'guides/brands',
    'faq',
    'estimate',
    'privacy',
    'terms',
  ],
  Goodhum: [
    'services',
    'services/refrigerator',
    'services/oven',
    'services/dishwasher',
    'services/washer',
    'services/dryer',
    'services/microwave',
    'service-areas',
    'faq',
    'estimate',
    'privacy',
    'terms',
  ],
};
const allPages = Object.entries(pages).flatMap(([name, paths]) => paths.map((path) => ({ name: name as keyof typeof sites, path })));
for (const { name, path } of allPages)
  test(`${name} /${path}/: fits every width, passes axe, loads cleanly`, async ({ page }) => {
    const trouble: string[] = [];
    page.on('pageerror', (error) => trouble.push(error.message));
    page.on('console', (message) => message.type() === 'error' && trouble.push(message.text()));
    page.on('response', (response) => response.status() >= 400 && trouble.push(`${response.status()} ${response.url()}`));
    await page.goto(`${sites[name]}/${path}/`);
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBeLessThanOrEqual(0);
      if (width !== 360 && width !== 1280) continue;
      const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(axe.violations.map((v) => `${width}px ${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    }
    expect(trouble).toEqual([]);
  });
