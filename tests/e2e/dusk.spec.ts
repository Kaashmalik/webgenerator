import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4502';
const setTime = (page: Page, value: number) => page.locator('#evening-time').fill(String(value));
const firstLight = (page: Page) => page.locator('[data-led]').first();

test('picking any color leaves the time alone', async ({ page }) => {
  await page.goto(origin);
  for (const time of [10, 80]) {
    await setTime(page, time);
    const clock = await page.locator('[data-clock]').textContent();
    for (const name of ['Fourth of July', 'Halloween', 'Christmas', 'Game day', 'Warm white']) {
      await page.getByRole('radio', { name }).check();
      await expect(page.locator('#evening-time')).toHaveValue(String(time));
      await expect(page.locator('[data-clock]')).toHaveText(clock!);
    }
  }
});

test('color changes the lights, and daylight explains why none show', async ({ page }) => {
  await page.goto(origin);
  await page.getByRole('radio', { name: 'Halloween' }).check();
  await expect(firstLight(page)).toHaveCSS('fill', 'rgb(255, 122, 16)');
  await expect(page.locator('[data-scene-name=halloween]')).toBeVisible();
  await expect(page.locator('[data-hint]')).toHaveText('');
  await setTime(page, 5);
  await page.getByRole('radio', { name: 'Christmas' }).check();
  await expect(page.locator('[data-hint]')).toContainText('after sunset');
  await setTime(page, 60);
  await expect(page.locator('[data-hint]')).toHaveText('');
});

test('the slider works by keyboard and says the time', async ({ page }) => {
  await page.goto(origin);
  const slider = page.getByRole('slider', { name: 'Drag to nightfall' });
  await slider.focus();
  await page.keyboard.press('End');
  await expect(slider).toHaveAttribute('aria-valuetext', '10:50 PM');
  await page.keyboard.press('Home');
  await expect(slider).toHaveAttribute('aria-valuetext', '7:40 PM');
  await expect(page.locator('.lights')).toHaveCSS('opacity', '0');
});

test('the hero downloads one modern photo, sized for the screen', async ({ page, browserName }) => {
  const photos: { url: string; bytes: number }[] = [];
  page.on('response', async (response) => {
    if (response.url().includes('white-house-sunset')) photos.push({ url: response.url(), bytes: (await response.body()).length });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin, { waitUntil: 'networkidle' });
  expect(new Set(photos.map((photo) => photo.url)).size).toBe(1);
  // Playwright's WebKit on Windows cannot show AVIF, so it gets the WebP version, as an older browser would.
  expect(photos[0]!.url).toMatch(browserName === 'webkit' ? /\.(avif|webp)$/ : /\.avif$/);
  expect(photos[0]!.bytes).toBeLessThan(150_000);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the house is lit, colors work and the dead slider is hidden', async ({ page }) => {
    await page.goto(origin);
    await expect(page.locator('#evening-time')).toBeHidden();
    await page.getByRole('radio', { name: 'Christmas' }).check();
    await expect(firstLight(page)).toHaveCSS('fill', 'rgb(255, 47, 47)');
  });
});
