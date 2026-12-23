import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4501';
const pairs: Record<string, string[]> = {
  'drywall-and-painting': ['drywall'],
  doors: ['interior-door', 'sliding-window'],
  'mounting-and-shelves': ['shelf'],
  'furniture-assembly': [],
  'gutters-and-outside': ['gutter', 'gate', 'pressure-washing'],
  'general-repairs': ['faucet', 'ceiling-fan', 'cabinet-hinge'],
  gutters: ['gutter'],
  'garage-doors': ['garage-door'],
  'pressure-washing': ['pressure-washing'],
  'drywall-repair': ['drywall'],
  'interior-painting': [],
  'interior-doors': ['interior-door'],
  'sliding-doors-and-windows': ['sliding-window'],
  'tv-mounting': [],
  'shelves-and-pictures': ['shelf'],
  faucets: ['faucet'],
  'ceiling-fans': ['ceiling-fan'],
  'cabinets-and-drawers': ['cabinet-hinge'],
  gates: ['gate'],
  'caulking-and-weatherstripping': [],
  'grab-bars-and-rails': [],
  'beds-and-wardrobes': [],
  'desks-and-shelving-units': [],
  'ceilings-and-cracks': [],
  'locks-and-handles': [],
  'curtain-rods-and-blinds': [],
  'fence-repair': [],
  'deck-boards': [],
  toilets: [],
};

for (const width of [390, 1440])
  test(`each service page shows its own before and after pairs at ${width}px`, async ({ page }) => {
    // Opens many pages, so slower browsers get three times as long.
    test.slow();
    await page.setViewportSize({ width, height: 900 });
    for (const [id, names] of Object.entries(pairs)) {
      await page.goto(`${origin}/services/${id}/`);
      const found = page.locator('main .pair');
      await expect(found, id).toHaveCount(names.length);
      for (const [index, name] of names.entries()) {
        const pair = found.nth(index);
        for (const side of ['Before', 'After']) {
          await pair.getByRole('radio', { name: side }).check();
          const photo = pair.locator(`img.pair-${side.toLowerCase()}`);
          await photo.scrollIntoViewIfNeeded();
          await expect(photo).toBeVisible();
          await expect
            .poll(() => photo.evaluate((el: HTMLImageElement) => (el.complete && el.naturalWidth ? el.currentSrc : '')))
            .toContain(`gallery-${name}-${side.toLowerCase()}`);
        }
      }
    }
  });

const listOf = (page: Page) => page.locator('input[name=jobIds]:checked').evaluateAll((all) => all.map((el) => (el as HTMLInputElement).value));

test('browsing the service pages selects nothing; a mixed list from three pages reaches the estimate preview', async ({ page }) => {
  await page.goto(`${origin}/services/`);
  await page.getByRole('link', { name: 'Garage doors', exact: true }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A garage door needs a look first');
  await page.getByRole('link', { name: 'Doors and windows' }).first().click();
  await expect(page.locator('main').getByRole('link', { name: 'Garage doors', exact: true })).toBeVisible();
  await page.goto(`${origin}/estimate/`);
  await expect(page.locator('[data-total]')).toBeVisible();
  expect(await listOf(page)).toEqual([]);

  for (const [path, job] of [
    ['gutters', 'gutter-cleaning'],
    ['garage-doors', 'garage-door'],
    ['pressure-washing', 'pressure-wash'],
  ]) {
    await page.goto(`${origin}/services/${path}/`);
    await page.locator(`#job-${job}`).check();
  }
  await expect(page.locator('[data-count]')).toHaveText('3 jobs');
  await expect(page.locator('[data-time]')).toContainText('plus 1 to assess');
  await page.locator('[data-list-action]').click();
  await expect(page).toHaveURL(/\/estimate\//);
  await expect(page.locator('[data-total]')).toBeVisible();
  const wanted = ['garage-door', 'gutter-cleaning', 'pressure-wash'];
  expect(await listOf(page)).toEqual(wanted);
  await page.evaluate(() =>
    document.addEventListener('quote:preview', (event) => ((window as unknown as { sent: unknown }).sent = (event as CustomEvent).detail)),
  );
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Or email').fill('sam@example.com');
  await page.getByLabel('ZIP code').fill('78701');
  await page.locator('#quote-form button[type=submit]').click();
  await expect(page.locator('#quote-form [data-status]')).toContainText('nothing was sent');
  expect(await page.evaluate(() => (window as unknown as { sent: { jobIds: string[] } }).sent.jobIds)).toEqual(wanted);
});
