import { expect, test } from '@playwright/test';

const origin = 'http://localhost:4503';

test('picking an appliance and a fault shows its own checks and carries it to the quote', async ({ page }) => {
  await page.goto(origin);
  await expect(page.getByText('spread the load evenly')).toBeVisible();
  await page.locator('label.pick', { hasText: 'Dryer' }).click();
  await expect(
    page.getByRole('heading', { name: 'What is the dryer doing?' }).or(page.locator('legend', { hasText: 'What is the dryer doing?' })),
  ).toBeVisible();
  await expect(page.getByText('spread the load evenly')).toBeHidden();
  await page.locator('label.fault', { hasText: 'Takes two cycles' }).click();
  await expect(page.getByText('Clean the lint screen, and wash it')).toBeVisible();
  await page.getByRole('link', { name: 'Still broken? Get a quote' }).click();
  await expect(page).toHaveURL(`${origin}/estimate/?jobs=dryer-slow`);
  await expect(page.locator('[data-address-list] input:checked')).toHaveCount(1);
  await expect(page.locator('#job-dryer-slow')).toBeChecked();
  await page.locator('label[for=job-oven-cold]').click();
  await page.reload();
  await expect(page.locator('[data-address-list] input:checked')).toHaveCount(2);
});

test('the fault finder works by keyboard', async ({ page }) => {
  await page.goto(origin);
  await page.locator('#unit-washer').focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#unit-dryer')).toBeChecked();
  await expect(page.locator('#panel-dryer')).toBeVisible();
  await expect(page.locator('#panel-washer')).toBeHidden();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the fault finder still answers', async ({ page }) => {
    await page.goto(origin);
    await page.locator('label.pick', { hasText: 'Microwave' }).click();
    await expect(page.getByText('take out foil, metal trims')).toBeVisible();
  });
});
