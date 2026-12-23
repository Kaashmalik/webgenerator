import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4502';
const light = (page: Page, name: string) => page.getByRole('checkbox', { name });
const fill = async (page: Page) => {
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Phone', { exact: true }).fill('(555) 555-0123');
  await page.getByLabel('ZIP code').fill('78701');
};
/** Sends the preview and returns the light ids it holds. */
const previewJobs = async (page: Page) => {
  await page.evaluate(() => {
    const store = window as unknown as { last?: { jobIds: string[] } };
    document.addEventListener('quote:preview', (event) => (store.last = (event as CustomEvent).detail));
  });
  await fill(page);
  await page.locator('#quote-form button[type=submit]').click();
  await expect(page.locator('[data-preview]')).toBeVisible();
  return page.evaluate(() => (window as unknown as { last: { jobIds: string[] } }).last.jobIds);
};

for (const [id, label] of [
  ['roofline', 'Lights along the roofline'],
  ['care', 'Repair or cleaning of old lights'],
] as const)
  test(`the ${id} page carries its light into the estimate`, async ({ page }) => {
    await page.goto(`${origin}/services/${id}/`);
    await page.getByRole('link', { name: 'Get a quote for this' }).click();
    await expect(page.locator('[data-address-list] input:checked')).toHaveCount(1);
    await expect(light(page, label)).toBeChecked();
    expect(await previewJobs(page)).toEqual([id]);
  });

test('edited lights survive reload and Back, and match the preview', async ({ page }) => {
  await page.goto(`${origin}/estimate/?utm_source=text&jobs=trees`);
  await light(page, 'Trees or garden beds').uncheck();
  await light(page, 'A path, steps or driveway').check();
  await light(page, 'A patio, deck or pergola').check();
  expect(page.url()).toContain('utm_source=text');
  await page.reload();
  await expect(light(page, 'Trees or garden beds')).not.toBeChecked();
  await page.goto(`${origin}/faq/`);
  await page.goBack();
  await expect(light(page, 'A path, steps or driveway')).toBeChecked();
  expect(await previewJobs(page)).toEqual(['path', 'patio']);
  await expect(page.locator('[data-preview]')).toContainText('A path, steps or driveway');
  await light(page, 'A path, steps or driveway').uncheck();
  await light(page, 'A patio, deck or pergola').uncheck();
  await page.reload();
  await expect(page.locator('[data-address-list] input:checked')).toHaveCount(0);
});

test('unknown lights in a link are ignored', async ({ page }) => {
  await page.goto(`${origin}/estimate/?jobs=roofline,nope,%3Cb%3E`);
  await expect(page.locator('[data-address-list] input:checked')).toHaveCount(1);
});

test('lights can be chosen by keyboard', async ({ page }) => {
  await page.goto(`${origin}/estimate/`);
  await light(page, 'Lights along the roofline').focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('Tab');
  await expect(light(page, 'A path, steps or driveway')).toBeFocused();
  await page.keyboard.press('Space');
  await expect(page).toHaveURL(/jobs=roofline,path/);
});

for (const js of [true, false])
  test.describe(js ? 'gallery' : 'gallery without JavaScript', () => {
    test.use({ javaScriptEnabled: js });
    test('one color changes all six houses, and day switches the lights off', async ({ page }) => {
      await page.goto(`${origin}/projects/`);
      const houses = page.locator('[data-concept]');
      await expect(houses).toHaveCount(6);
      await page.getByRole('radio', { name: 'Halloween' }).check();
      for (let i = 0; i < 6; i++) await expect(houses.nth(i).locator('[data-led]').first()).toHaveCSS('fill', 'rgb(255, 122, 16)');
      await expect(page.locator('.concept-lights').first()).toHaveCSS('opacity', '1');
      await page.getByRole('radio', { name: 'Night' }).focus();
      await page.keyboard.press('ArrowRight');
      await expect(page.getByRole('radio', { name: 'Day', exact: true })).toBeChecked();
      await expect(page.locator('.concept-lights').first()).toHaveCSS('opacity', '0');
      await expect(page.getByRole('radio', { name: 'Halloween' })).toBeChecked();
    });
  });

test('photos have no captions, and the demo bar and Terms page say what the site is', async ({ page }) => {
  for (const path of ['', 'services/', 'services/roofline/', 'services/patio/', 'projects/', 'service-areas/', 'faq/']) {
    await page.goto(`${origin}/${path}`);
    await expect(page.locator('main')).not.toContainText(/Unsplash|made with AI|sample p|not our|real site/i);
    await expect(page.getByText('Dusk is a made-up business').first()).toBeVisible();
  }
  await page.goto(`${origin}/terms/`);
  await expect(page.getByText('Two pictures, the roofline and holiday houses, were made with AI.')).toBeVisible();
});

test('every new page keeps 44px targets on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of ['services/', 'services/path/', 'projects/', 'faq/', 'estimate/']) {
    await page.goto(`${origin}/${path}`);
    const small = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('main a, main button, main input, main textarea, main summary')]
        .filter((el) => el.checkVisibility())
        .map((el) => {
          const target = el.closest('label') ?? (el.matches('li a') && el.classList.contains('no-underline') ? el.closest('li')! : el);
          const { width, height } = target.getBoundingClientRect();
          return { name: el.textContent?.trim() || el.id, width, height };
        })
        .filter(({ width, height }) => width < 43.5 || height < 43.5),
    );
    expect(small, path).toEqual([]);
  }
});

test('every picture on the services and gallery pages loads', async ({ page }) => {
  for (const path of ['services/', 'projects/', 'services/roofline/', 'services/holidays/']) {
    await page.goto(`${origin}/${path}`);
    const pictures = page.locator('main img');
    expect(await pictures.count(), path).toBeGreaterThan(0);
    for (const picture of await pictures.all()) {
      await picture.scrollIntoViewIfNeeded();
      await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth), { message: path }).toBeGreaterThan(0);
    }
  }
});

test('every light has a page with its scope, checks and quote steps, linked to the gallery and areas', async ({ page }) => {
  for (const id of ['roofline', 'path', 'trees', 'patio', 'holidays', 'care']) {
    await page.goto(`${origin}/services/`);
    await page.locator(`main a[href="/services/${id}/"]`).click();
    for (const name of ['What we do', 'What we confirm before the visit', 'What we leave to others', 'How to request a quote'])
      await expect(page.getByRole('heading', { name })).toBeVisible();
    await expect(page.locator('main a[href="/projects/"]')).toBeVisible();
    await expect(page.locator('main a[href="/service-areas/"]')).toBeVisible();
  }
  // Reading pages chooses nothing.
  await page.goto(`${origin}/estimate/`);
  await expect(page.locator('[data-address-list] input:checked')).toHaveCount(0);
});
