import { expect, test } from '@playwright/test';

const origin = 'http://localhost:4501';

test('the services menu opens by keyboard, lists every service and room, and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto(origin);
  const toggle = page.locator('[data-menu-panel] summary');
  const panel = page.locator('[data-menu-panel] > div');
  await expect(panel).toBeHidden();
  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(panel).toBeVisible();
  await expect(panel.locator('a[href^="/services/"]')).toHaveCount(37);
  await expect(panel.locator('a[href^="/rooms/"]')).toHaveCount(6);
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await panel.getByRole('link', { name: 'Kitchen' }).click();
  await expect(page).toHaveURL(`${origin}/rooms/kitchen/`);
});

test('every room in the house opens a page whose jobs reach the quote', async ({ page }) => {
  await page.goto(origin);
  const house = page.getByRole('navigation', { name: 'Browse by room' });
  const rooms = await house.getByRole('link').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
  expect(rooms).toHaveLength(6);
  for (const room of rooms) {
    await page.goto(room);
    await expect(page.getByRole('heading', { name: 'What you see, and what it means' })).toBeVisible();
    // Reading a room never adds to the list.
    await expect(page.locator('input[name=jobIds]:checked')).toHaveCount(0);
  }
  await page.goto(`${origin}/rooms/bathroom/`);
  await page.locator('#job-grab-bar').check();
  await page.locator('[data-list-action]').click();
  await expect(page.locator('#job-grab-bar')).toBeChecked();
});

test('guides can be searched and filtered, and say when nothing fits', async ({ page }) => {
  await page.goto(`${origin}/guides/`);
  const shown = page.locator('[data-filtered] > li:visible');
  await expect(shown).toHaveCount(14);
  await page.locator('[data-filter] label', { hasText: 'Outside' }).click();
  await expect(page.getByRole('radio', { name: 'Outside' })).toBeChecked();
  await expect(shown).toHaveCount(2);
  await page.getByRole('searchbox').fill('downspout');
  await expect(shown).toHaveCount(1);
  await expect(page.getByRole('status')).toHaveText('1 guide');
  await page.getByRole('searchbox').fill('submarine');
  await expect(shown).toHaveCount(0);
  await expect(page.getByRole('status')).toContainText('No guide on that yet');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('all guides show, without a search box that cannot work', async ({ page }) => {
    await page.goto(`${origin}/guides/`);
    await expect(page.locator('[data-filtered] > li')).toHaveCount(14);
    await expect(page.getByRole('searchbox')).toBeHidden();
  });
});
