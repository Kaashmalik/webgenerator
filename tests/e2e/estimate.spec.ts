import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const url = 'http://localhost:4501/estimate/?jobs=faucet,door&utm_source=text&utm_campaign=spring';
const submit = (page: Page) => page.locator('#quote-form button[type=submit]').click();
const summary = (page: Page) => page.locator('[data-error-summary]');
const fill = async (page: Page) => {
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Phone', { exact: true }).fill('(555) 555-0123');
  await page.getByLabel('ZIP code').fill('78701');
};

test('field errors: announced summary, links to fields, clears when fixed', async ({ page }) => {
  await page.goto(url);
  await page.getByLabel('ZIP code').fill('787');
  await page.getByLabel('Or email').fill('sam');
  await submit(page);
  await expect(page.getByRole('alert')).toContainText('Your request is not ready yet');
  await expect(summary(page).getByRole('link')).toHaveText(['Enter your name', 'Enter an email like name@example.com', 'Enter a 5-digit ZIP code']);
  await expect(page.getByLabel('Your name')).toBeFocused();
  await expect(page.getByLabel('ZIP code')).toHaveAccessibleDescription('Enter a 5-digit ZIP code');
  await summary(page).getByRole('link', { name: 'Enter a 5-digit ZIP code' }).click();
  await expect(page.getByLabel('ZIP code')).toBeFocused();
  const axe = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
  expect(axe.violations.map((v) => v.id)).toEqual([]);
  await fill(page);
  await page.getByLabel('Or email').fill('');
  await submit(page);
  await expect(summary(page)).toBeEmpty();
  await expect(page.locator('[aria-invalid]')).toHaveCount(0);
  await expect(page.locator('[data-status]')).toContainText('nothing was sent');
});

test('a problem no field can show is announced, focused and never looks like success', async ({ page }) => {
  await page.goto(url);
  // Stands in for a site published without its consent text.
  await page.locator('#quote-form').evaluate((form: HTMLFormElement) => (form.dataset.consent = ''));
  await fill(page);
  await submit(page);
  await expect(page.getByRole('alert')).toContainText('This form has a problem on our side. Reload the page and try again, or call 555-0118.');
  await expect(summary(page)).toBeFocused();
  await expect(page.locator('[data-status]')).toBeEmpty();
  await expect(page.locator('[data-preview]')).toBeHidden();
  await expect(page.locator('[aria-invalid]')).toHaveCount(0);
});

test('field and form problems are listed together', async ({ page }) => {
  await page.goto(url);
  await page.locator('#quote-form').evaluate((form: HTMLFormElement) => (form.dataset.consent = ''));
  await submit(page);
  await expect(summary(page).getByRole('listitem')).toHaveCount(4);
  await expect(page.getByLabel('Your name')).toBeFocused();
});

test('the preview payload is complete, and stays in the browser', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (request) => (request.method() !== 'GET' || /Sam|78701|0123/.test(request.url())) && sent.push(request.url()));
  await page.goto(url);
  await page.evaluate(() => {
    const store = window as unknown as { all: unknown[] };
    store.all = [];
    document.addEventListener('quote:preview', (event) => store.all.push((event as CustomEvent).detail));
  });
  await fill(page);
  await page.getByLabel('Anything else? (optional)').fill('Side gate is locked. <b>Ring first</b>');
  await submit(page);
  await expect(page.locator('[data-preview]')).toBeVisible();
  await submit(page);
  await expect.poll(() => page.evaluate(() => (window as unknown as { all: unknown[] }).all.length)).toBe(2);
  const [first, second] = await page.evaluate(() => (window as unknown as { all: Record<string, unknown>[] }).all);
  expect(first).toEqual({
    submissionId: expect.stringMatching(/^[0-9a-f-]{36}$/),
    name: 'Sam Example',
    phone: '(555) 555-0123',
    email: '',
    zip: '78701',
    jobIds: ['faucet', 'door'],
    message: 'Side gate is locked. <b>Ring first</b>',
    landingPage: '/estimate/',
    utm: { source: 'text', medium: '', campaign: 'spring' },
    consentText: 'Tally Home Repair may contact me about this request.',
    submittedAt: expect.stringMatching(/^\d{4}-\d\d-\d\dT/),
  });
  expect(second!['submissionId']).not.toBe(first!['submissionId']);
  await expect(page.locator('[data-preview]')).toContainText('Side gate is locked. <b>Ring first</b>');
  expect(sent).toEqual([]);
});

test('Get a quote on the estimate page keeps what was typed', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(url);
  await fill(page);
  await page.locator('[data-mobile-bar] a', { hasText: 'Get a quote' }).click();
  await expect(page.getByLabel('Your name')).toHaveValue('Sam Example');
  await expect(page.getByRole('checkbox', { name: /Dripping faucet/ })).toBeChecked();
});

test('a later page still reports where the visit started', async ({ page }) => {
  await page.goto('http://localhost:4501/services/?utm_source=flyer');
  await page.goto('http://localhost:4501/estimate/?utm_source=later');
  await page.evaluate(() =>
    document.addEventListener('quote:preview', (event) => ((window as unknown as { sent: unknown }).sent = (event as CustomEvent).detail)),
  );
  await fill(page);
  await submit(page);
  await expect(page.locator('[data-preview]')).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { sent: unknown }).sent)).toMatchObject({ landingPage: '/services/', utm: { source: 'flyer' } });
});

test('the form works on a plain http address, where browsers leave out crypto.randomUUID', async ({ page }) => {
  await page.addInitScript(() => Object.defineProperty(crypto, 'randomUUID', { value: undefined }));
  await page.goto(url);
  await fill(page);
  await submit(page);
  await expect(page.locator('[data-status]')).toContainText('nothing was sent');
});

test('real sales enquiries are pointed to MTK Codex, on both demos', async ({ page }) => {
  for (const demo of [url, 'http://localhost:4502/']) {
    await page.goto(demo);
    await expect(page.locator('footer [data-sales-link]')).toHaveAttribute('href', 'https://www.mtkcodex.tech/contact');
  }
  await page.goto(url);
  await fill(page);
  await submit(page);
  await expect(page.locator('[data-preview] [data-sales-link]')).toBeVisible();
});
