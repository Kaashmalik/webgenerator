import { expect, test } from '@playwright/test';

const origin = 'http://localhost:4501';
const address = `${origin}/lists/before-winter/`;
const jobs = [
  ['gutter-cleaning', 'Gutters to clean', '1 hr 30 min'],
  ['gutter', 'Sagging gutter', '1 hr'],
  ['door', 'Sticking door', '45 min'],
  ['sliding-door', 'Sliding door off its track', '1 hr'],
  ['sliding-window', 'Sliding window repair', 'Assessment required'],
  ['garage-door', 'Garage door repair', 'Assessment required'],
  ['gate', 'Leaning gate', '1 hr'],
  ['fan', 'Dead ceiling fan', '1 hr'],
] as const;

for (const width of [360, 390, 1024, 1440])
  test.describe(`at ${width}px`, () => {
    test.use({ viewport: { width, height: 900 } });

    test('the logo is live text, fits the header and leads home from the top and the foot', async ({ page }) => {
      for (const place of ['header', 'footer']) {
        await page.goto(address);
        const logo = page.locator(place).getByRole('link', { name: 'Tally Home Repair, home' });
        await logo.scrollIntoViewIfNeeded();
        const [name, trade] = [logo.getByText('Tally', { exact: true }), logo.getByText('Home Repair', { exact: true })];
        const [above, below] = [await name.boundingBox(), await trade.boundingBox()];
        // The phone header keeps the short logo, so the menu button has room. The link still says the full name.
        if (place === 'header' && width < 640) {
          expect(below).toBeNull();
          expect(above!.x + above!.width).toBeLessThan(width);
          await logo.click();
          await expect(page).toHaveURL(`${origin}/`);
          continue;
        }
        expect(above!.y + above!.height).toBeLessThanOrEqual(below!.y + 1);
        expect(below!.x + below!.width).toBeLessThan(width);
        expect(await trade.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))).toBeGreaterThanOrEqual(14);
        await logo.click();
        await expect(page).toHaveURL(`${origin}/`);
      }
    });

    test('before winter: every job keeps its time, and the choice reaches the estimate', async ({ page }) => {
      await page.goto(address);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Close the gaps before the cold finds them');
      const boxes = page.locator('input[name=jobIds]');
      expect(await boxes.evaluateAll((all) => all.map((el) => (el as HTMLInputElement).value))).toEqual(jobs.map(([id]) => id));
      for (const [id, label, time] of jobs) await expect(page.locator(`label[for=job-${id}]`)).toHaveText(new RegExp(`${label}\\s*${time}`));
      for (const name of ['Gutters', 'Doors and windows', 'Other repairs']) await expect(page.getByRole('list', { name, exact: true })).toBeVisible();

      const [title, list, photo] = [
        (await page.locator('h1').boundingBox())!,
        (await page.locator('[data-job-list]').boundingBox())!,
        (await page.getByRole('img', { name: /house in autumn/ }).boundingBox())!,
      ];
      if (width < 1024) {
        expect(title.y).toBeLessThan(list.y);
        expect(list.y + list.height).toBeLessThan(photo.y);
      } else expect(photo.x + photo.width).toBeLessThan(list.x);

      await page.locator('#job-gutter-cleaning').check();
      await page.locator('#job-door').check();
      await page.locator('#job-garage-door').check();
      await expect(page.locator('[data-count]')).toHaveText(/^3 /);
      await expect(page.locator('[data-time]')).toContainText('2 hr 15 min');
      const [total, quote] = [(await page.locator('[data-total]').boundingBox())!, (await page.locator('[data-list-action]').boundingBox())!];
      expect(quote.y - (total.y + total.height)).toBeLessThan(24);
      await page.locator('[data-list-action]').click();
      await expect(page).toHaveURL(/\/estimate\/\?jobs=/);
      for (const id of ['gutter-cleaning', 'door', 'garage-door']) await expect(page.locator(`#job-${id}`)).toBeChecked();
      await expect(page.locator('input[name=jobIds]:checked')).toHaveCount(3);
    });
  });

test('the furnace question has its answer, and no menu item is empty', async ({ page }) => {
  await page.goto(address);
  await page.getByText('Do you service furnaces?').click();
  await expect(page.getByText('Heating equipment goes to a licensed HVAC company.')).toBeVisible();
  const empty = await page
    .locator('nav a, nav summary')
    .evaluateAll((all) => all.filter((el) => !el.textContent!.trim() && !el.getAttribute('aria-label')).map((el) => el.outerHTML));
  expect(empty).toEqual([]);
});

test('the favicon loads and is a drawing', async ({ page, request }) => {
  await page.goto(origin);
  const href = await page.locator('link[rel=icon]').getAttribute('href');
  const icon = await request.get(new URL(href!, origin).href);
  expect(icon.ok()).toBe(true);
  expect(icon.headers()['content-type']).toContain('image/svg+xml');
});
