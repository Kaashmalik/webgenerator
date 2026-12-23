import { expect, test } from '@playwright/test';

const origin = 'http://localhost:4501';

for (const [width, height] of [
  [360, 740],
  [390, 844],
  [768, 1024],
  [1440, 900],
] as const)
  test(`service areas at ${width}px: the visit first, then six cities, and the button leads to the list`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => {
      const shifts = ((window as unknown as { shifts: number[] }).shifts = []) as number[];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) shifts.push((entry as unknown as { value: number }).value);
      }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(`${origin}/service-areas/`);

    const button = page.getByRole('link', { name: 'Build My Repair List' });
    const photo = page.locator('main img');
    await expect(photo).toHaveCount(1);
    await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    expect(await photo.getAttribute('alt')).toContain('Technician carrying a tool bag');
    const [title, action, picture] = await Promise.all([page.locator('h1').boundingBox(), button.boundingBox(), photo.boundingBox()]);
    if (width >= 1024) expect(picture!.x).toBeGreaterThan(title!.x + title!.width);
    else expect(picture!.y).toBeGreaterThan(action!.y + action!.height);

    const coverage = page.getByRole('heading', { name: 'Pick your city' });
    // "Compact" means the cities start within about one and a quarter screens.
    expect((await coverage.boundingBox())!.y).toBeLessThan(height * 1.25);
    await expect(page.locator('[data-areas] h3')).toHaveText(['Frisco', 'Plano', 'McKinney', 'Garland', 'Mansfield', 'Fort Worth']);
    await expect(page.locator('[data-coverage-note]')).toContainText('We confirm the visit before you book');
    // No travel times: nothing about them is confirmed.
    await expect(page.locator('main')).not.toContainText(/\d+ minutes/);
    await expect(page.locator('main svg')).toHaveCount(0);

    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
    expect(await page.evaluate(() => (window as unknown as { shifts: number[] }).shifts.reduce((a, b) => a + b, 0))).toBeLessThan(0.01);

    // By keyboard: the button shows focus, and the next Tab after the jump is the first job.
    await button.focus();
    // Like Safari's default setting, WebKit's Tab key skips links. There the link keeps the focus it was given.
    if (browserName !== 'webkit') {
      await page.keyboard.press('Shift+Tab');
      await page.keyboard.press('Tab');
    }
    await expect(button).toBeFocused();
    expect(await button.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(`${origin}/#punch-list`);
    await expect(page.locator('#punch-list')).toBeFocused();
    await expect(page.locator('#punch-list legend')).toBeInViewport();
    await page.keyboard.press('Tab');
    const first = page.locator('#punch-list input[type=checkbox]').first();
    await expect(first).toBeFocused();
    await page.keyboard.press('Space');
    await expect(first).toBeChecked();
    await expect(page.locator('[data-count]')).toContainText('1');
  });
