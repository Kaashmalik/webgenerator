import { expect, test, type Page } from '@playwright/test';
import type { QuoteSubmission } from '@mtk/site-schema';

const origin = 'http://localhost:4501';
const picked = (page: Page) => page.locator('input[name=jobIds]:checked').evaluateAll((all) => all.map((box) => (box as HTMLInputElement).value));

test('a job is found by what is wrong with it', async ({ page }) => {
  await page.goto(`${origin}/services/`);
  const shown = page.locator('[data-filtered] > li:visible');
  const box = page.getByRole('searchbox');
  await expect(shown).toHaveCount(31);
  for (const [words, title] of [
    ['drip', 'Faucet repair'],
    ['won’t close', 'Interior door repair'],
    ["won't close", 'Interior door repair'],
    ['wobbly', 'Stairs and railings'],
    ['running', 'Toilet repairs'],
  ] as const) {
    await box.fill(words);
    await expect(shown.getByRole('link', { name: title, exact: true }), words).toBeVisible();
  }
  await box.fill('submarine');
  await expect(shown).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Describe it in your own words' })).toBeVisible();
});

test('a job without a tick box reaches the estimate preview with the picked jobs', async ({ page }) => {
  await page.goto(`${origin}/services/stairs-and-railings/`);
  expect(await picked(page)).toEqual([]);
  await page.locator('#job-grab-bar').check();
  await page.getByRole('link', { name: 'Describe it in the quote form' }).click();
  await expect(page).toHaveURL(/about=stairs-and-railings/);
  // The page's script puts the ticks back a moment after the page opens.
  await expect.poll(() => picked(page)).toEqual(['grab-bar']);
  const note = page.locator('#quote-form [name=message]');
  await expect(note).toHaveValue('Stairs and railings: ');
  await expect(page.locator('[data-mention] h4:visible')).toHaveText(['Grab bar to fit', 'Stairs and railings']);
  await note.fill('Stairs and railings: the post at the bottom moves');
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Phone', { exact: true }).fill('555-555-0123');
  await page.getByLabel('ZIP code').fill('75034');
  const sent = page.evaluate(
    () => new Promise<QuoteSubmission>((done) => document.addEventListener('quote:preview', (event) => done((event as CustomEvent).detail), { once: true })),
  );
  await page.locator('#quote-form button[type=submit]').click();
  const quote = await sent;
  expect(quote.jobIds).toEqual(['grab-bar']);
  expect(quote.message).toBe('Stairs and railings: the post at the bottom moves');
  await expect(page.locator('[data-preview]')).toContainText('Grab bar to fit');
});

test('the helpful notes follow the list', async ({ page }) => {
  await page.goto(`${origin}/estimate/`);
  const notes = page.locator('[data-mention]');
  await expect(notes).toBeHidden();
  await page.locator('#job-faucet').check();
  await expect(notes.locator('h4:visible')).toHaveText(['Dripping faucet']);
  await page.locator('#job-faucet').uncheck();
  await expect(notes).toBeHidden();
  await expect(page.locator('#quote-form [name=message]')).toHaveValue('');
});

test('an unknown job in the address changes nothing', async ({ page }) => {
  await page.goto(`${origin}/estimate/?about=${encodeURIComponent('"><b>x')}`);
  await expect(page.locator('#quote-form [name=message]')).toHaveValue('');
  await expect(page.locator('[data-mention]')).toBeHidden();
});

test('browsing the new pages leaves the list as it was', async ({ page }) => {
  await page.goto(`${origin}/services/`);
  const jobs = await page.locator('[data-filtered] a').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
  await page.goto(`${origin}/`);
  await page.locator('#job-faucet').check();
  for (const path of [
    ...jobs,
    ...['for/', 'for/landlords/', 'for/older-homeowners/', 'for/small-businesses/', 'contact/', 'faq/'].map((p) => `${origin}/${p}`),
  ])
    await page.goto(path);
  await page.goto(`${origin}/estimate/`);
  await expect.poll(() => picked(page)).toEqual(['faucet']);
});

test('each customer page carries its jobs to the estimate', async ({ page }) => {
  for (const id of ['landlords', 'older-homeowners', 'small-businesses']) {
    await page.goto(`${origin}/for/${id}/`);
    await expect(page.locator('input[name=jobIds]:checked')).toHaveCount(id === 'landlords' ? 0 : 1);
    if (id === 'landlords') await page.locator('#job-door').check();
    await page.locator('[data-list-action]').click();
    await expect(page.locator('#job-door')).toBeChecked();
  }
});

/** The next Tuesday at least a week away, as the date field writes it. */
const tuesday = () => {
  const day = new Date();
  day.setDate(day.getDate() + 7 + ((2 - day.getDay() + 7) % 7));
  const pad = (part: number) => String(part).padStart(2, '0');
  return {
    value: `${day.getFullYear()}-${pad(day.getMonth() + 1)}-${pad(day.getDate())}`,
    words: day.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
    sunday: (() => {
      const next = new Date(day);
      next.setDate(day.getDate() + 5);
      return `${next.getFullYear()}-${pad(next.getMonth() + 1)}-${pad(next.getDate())}`;
    })(),
  };
};

test('a preferred day and photos reach the preview, and the photos stay in the browser', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (request) => request.method() !== 'GET' && sent.push(request.url()));
  await page.goto(`${origin}/estimate/?jobs=faucet`);
  const { value, words, sunday } = tuesday();
  const day = page.getByLabel('Best day for you (optional)');
  await day.fill(sunday);
  await expect(day).toHaveAccessibleDescription(/We are closed on Sundays\. Pick another day/);
  await day.fill(value);
  await expect(day).not.toHaveAttribute('aria-invalid');
  await page.getByLabel('Morning').check();
  const picture = { mimeType: 'image/png', buffer: await page.screenshot() };
  const files = Array.from({ length: 7 }, (_, index) => ({ ...picture, name: `photo-${index + 1}.png` }));
  const photos = page.getByLabel('Your photos').getByRole('listitem');
  await page.getByLabel('Photos of the jobs (optional)').setInputFiles(files);
  await expect(photos).toHaveCount(6);
  await expect(page.locator('#job-photos-status')).toHaveText('6 of 6 photos added. Only 6 fit, so the rest were left out.');
  await page.getByRole('button', { name: 'Remove photo-2.png' }).click();
  await expect(photos).toHaveCount(5);
  await page.getByLabel('Photos of the jobs (optional)').setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('text') });
  await expect(page.locator('#job-photos-status')).toHaveText('5 of 6 photos added. Only pictures can be added.');
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Phone', { exact: true }).fill('555-555-0123');
  await page.getByLabel('ZIP code').fill('75034');
  await page.locator('#quote-form [name=message]').fill('Ring the bell');
  const quote = page.evaluate(
    () => new Promise<QuoteSubmission>((done) => document.addEventListener('quote:preview', (event) => done((event as CustomEvent).detail), { once: true })),
  );
  await page.locator('#quote-form button[type=submit]').click();
  expect((await quote).message).toBe(`Best day: ${words}, morning\nRing the bell`);
  await expect(page.locator('[data-preview-list]')).toContainText('5 photos');
  expect(sent).toEqual([]);
});

test('a closed day or a ZIP code that does not exist stops the request, and says why', async ({ page }) => {
  await page.goto(`${origin}/estimate/?jobs=faucet`);
  const { value, sunday } = tuesday();
  const [day, zip] = [page.getByLabel('Best day for you (optional)'), page.getByLabel('ZIP code')];
  const [send, preview, summary] = [page.locator('#quote-form button[type=submit]'), page.locator('[data-preview]'), page.locator('[data-error-summary]')];
  await page.getByLabel('Your name').fill('Test Person');
  await page.getByLabel('Phone', { exact: true }).fill('555-555-0123');
  await zip.fill('00000');
  await day.fill(sunday);
  await send.click();
  await expect(summary.getByRole('link')).toHaveText(['Check the ZIP code. This one does not exist', 'We are closed on Sundays. Pick another day']);
  await expect(zip).toBeFocused();
  await expect(preview).toBeHidden();
  // One problem left: the date alone still stops it, and its link leads to the field.
  await zip.fill('75034');
  await send.click();
  await expect(summary.getByRole('link')).toHaveText(['We are closed on Sundays. Pick another day']);
  await expect(day).toBeFocused();
  await expect(preview).toBeHidden();
  await expect(page.getByText('Your request looks complete')).toHaveCount(0);
  await day.fill('2020-01-06');
  await expect(day).toHaveAccessibleDescription(/Pick a day from tomorrow/);
  await day.fill(value);
  await send.click();
  await expect(preview).toBeVisible();
  await expect(page.locator('[data-preview-list]')).toContainText('Best day: Tuesday');
});

test('a list can be shared and printed once something is on it', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'share', { value: undefined });
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async (text: string) => void ((window as unknown as { copied: string }).copied = text) },
    });
  });
  await page.goto(`${origin}/estimate/`);
  const share = page.getByRole('button', { name: 'Share this list' });
  await expect(share).toBeHidden();
  await page.locator('#job-faucet').check();
  await page.locator('#job-gate').check();
  await share.click();
  await expect(page.getByText('Link copied. It opens this list.')).toBeVisible();
  expect(await page.evaluate(() => (window as unknown as { copied: string }).copied)).toBe(`${origin}/estimate/?jobs=faucet,gate`);
  // On paper: the ticked jobs and their time, nothing else.
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('[data-job-list] li:visible')).toHaveCount(2);
  await expect(page.locator('[data-time]')).toBeVisible();
  for (const hidden of ['h1', '#quote-form [name=name]', 'footer', '[data-keep-list]']) await expect(page.locator(hidden).first()).toBeHidden();
});

test('the time of a list stays on one line at phone width', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto(`${origin}/services/general-repairs/`);
  for (const id of ['faucet', 'fan', 'cabinet']) await page.locator(`#job-${id}`).check();
  const time = page.locator('[data-job-list] [data-time]');
  await expect(time).toHaveText('About 2 hr 15 min');
  const [height, line] = await time.evaluate((el) => [el.getBoundingClientRect().height, parseFloat(getComputedStyle(el).lineHeight)]);
  expect(height).toBeLessThan(line! * 1.5);
});
