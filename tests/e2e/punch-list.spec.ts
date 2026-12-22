import { expect, test, type Locator, type Page } from '@playwright/test';

const origin = 'http://localhost:4501';

test('checkboxes build one list, and the estimate opens with it', async ({ page }) => {
  await page.goto(origin);
  await expect(page.locator('[data-count]')).toHaveText('Nothing yet');
  await page.getByRole('checkbox', { name: /Dripping faucet/ }).check();
  await page.getByRole('checkbox', { name: /Sticking door/ }).focus();
  await page.keyboard.press('Space');
  await expect(page.locator('[data-count]')).toHaveText('2 jobs');
  await expect(page.locator('[data-time]')).toHaveText('About 1 hr 30 min');
  await expect(page.locator('[data-picked-jobs]')).toHaveText('On your list: Dripping faucet, Sticking door. About 1 hr 30 min.');
  await page.locator('[data-list-action]').click();
  await expect(page.getByRole('checkbox', { name: /Dripping faucet/ })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: /Sticking door/ })).toBeChecked();
});

test('unknown jobs in a link are ignored', async ({ page }) => {
  await page.goto(`${origin}/?jobs=gate,made-up,fan`);
  await expect(page.locator('input[name=jobIds]:checked')).toHaveCount(2);
});

const repairs = {
  gutter: 'Sagging gutter',
  fan: 'Dead ceiling fan',
  faucet: 'Dripping faucet',
  drywall: 'Hole in the drywall',
  shelf: 'Crooked shelf',
  cabinet: 'Loose cabinet door',
  door: 'Sticking door',
  gate: 'Leaning gate',
  'sliding-window': 'Sliding window repair',
  'garage-door': 'Garage door repair',
};
const ticked = (page: Page) => page.locator('input[name=jobIds]:checked').evaluateAll((boxes) => boxes.map((box) => (box as HTMLInputElement).value));

for (const [width, height] of [
  [360, 740],
  [390, 844],
  [768, 1024],
  [1280, 900],
  [1440, 900],
  [1920, 1080],
] as const)
  test.describe(`example photos at ${width}px`, () => {
    test.use({ viewport: { width, height } });
    test('all ten views open by click and by keyboard, and never change the list', async ({ page }) => {
      await page.goto(`${origin}/?jobs=shelf,garage-door`);
      const address = page.url();
      const estimate = await page.locator('[data-list-action]').getAttribute('href');
      const views = page.getByRole('button', { name: /^View example: / });
      await expect(views).toHaveCount(10);
      const frames = new Set<string>();
      for (const [index, [id, label]] of Object.entries(repairs).entries()) {
        const view = page.getByRole('button', { name: `View example: ${label}` });
        if (index % 2) await view.click();
        else {
          await view.focus();
          await page.keyboard.press(index % 4 ? 'Space' : 'Enter');
        }
        await expect(view).toHaveAttribute('aria-pressed', 'true');
        await expect(page.locator('[data-view][aria-pressed=true]')).toHaveCount(1);
        await expect(page.locator('[data-repair]:visible')).toHaveCount(1);
        const photo = page.locator(`[data-repair=${id}] img`);
        const frame = page.locator(`[data-repair=${id}] .punch-print`);
        await expect(frame).toBeInViewport({ ratio: 0.9 });
        // Every photo fills the same frame, so nothing moves on a switch.
        const { width: wide, height: high } = (await frame.boundingBox())!;
        const card = (await page.locator('#repair-photo').boundingBox())!;
        frames.add([wide, high, card.width, card.height].map(Math.round).join());
        await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
        // The pictures are 349 pixels wide. Any wider would be an enlargement.
        expect((await photo.boundingBox())!.width).toBeLessThanOrEqual(349.5);
        expect(await ticked(page)).toEqual(['shelf', 'garage-door']);
      }
      expect([...frames]).toHaveLength(1);
      expect(page.url()).toBe(address);
      expect(await page.locator('[data-list-action]').getAttribute('href')).toBe(estimate);
    });
    test('keyboard focus is visible and never hidden behind the photo or the bar', async ({ page }) => {
      await page.goto(origin);
      await page.locator('#job-gutter').focus();
      for (let i = 0; i < 20; i++) {
        // The page scrolls smoothly to the focused control, so this checks where it comes to rest.
        await expect
          .poll(() =>
            page.evaluate(() => {
              const el = document.activeElement as HTMLElement;
              const { left, top, width, height } = el.getBoundingClientRect();
              const hit = document.elementFromPoint(left + width / 2, top + height / 2);
              const clear = el === hit || el.contains(hit);
              const ring = getComputedStyle(el).outlineStyle !== 'none';
              return clear && ring ? 'visible' : `${el.id || el.getAttribute('aria-label')}: clear ${clear}, ring ${ring}`;
            }),
          )
          .toBe('visible');
        await page.keyboard.press('Tab');
      }
    });
  });

test('the photo sits above the list on phones and beside it on wide screens', async ({ page }) => {
  await page.goto(origin);
  const boxes = async () => [(await page.locator('#repair-photo').boundingBox())!, (await page.locator('[data-job-list]').boundingBox())!] as const;
  await page.setViewportSize({ width: 390, height: 844 });
  const [above, below] = await boxes();
  expect(above.y + above.height).toBeLessThan(below.y);
  await page.setViewportSize({ width: 1440, height: 900 });
  const [photo, list] = await boxes();
  expect(photo.x + photo.width).toBeLessThan(list.x);
  expect(photo.y).toBeLessThan(list.y + list.height);
  // The total and the quote button are on the first screen.
  await expect(page.locator('[data-list-action]')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-total]')).toBeInViewport({ ratio: 1 });
});

test('phones show one bottom bar at a time: the list has its own, then the site bar returns', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin);
  const siteBar = page.locator('[data-mobile-bar]');
  const quote = page.locator('[data-list-action]');
  await expect(siteBar).toBeHidden();
  await expect(quote).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-total]')).toBeInViewport({ ratio: 1 });
  await expect(page.locator('[data-job-list]').getByRole('link', { name: /^Call / })).toBeVisible();
  // Down in small steps: one bar is always there, and the site bar never covers the list's buttons.
  for (let y = 0; y < 1200; y += 40) {
    await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y);
    await page.waitForTimeout(60);
    const covered = await page.evaluate(() => {
      const bar = document.querySelector<HTMLElement>('[data-mobile-bar]')!;
      const button = document.querySelector('[data-list-action]')!.getBoundingClientRect();
      return !bar.inert && button.bottom > bar.getBoundingClientRect().top && button.top < innerHeight;
    });
    expect(covered, `at ${y}px`).toBe(false);
  }
  await expect(siteBar).toBeVisible();
  // A phone held sideways is too short for sticky parts, so it keeps the site bar.
  await page.setViewportSize({ width: 844, height: 390 });
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  await expect(siteBar).toBeVisible();
  await expect(page.locator('#repair-photo')).toHaveCSS('position', 'static');
});

test('a mixed list survives previews, the estimate, reload and Back', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(origin);
  for (const id of ['faucet', 'sliding-window', 'garage-door']) await page.locator(`#job-${id}`).check();
  await page.getByRole('button', { name: 'View example: Leaning gate' }).click();
  await page.locator('[data-list-action]').click();
  await expect(page).toHaveURL(/\/estimate\//);
  for (const step of ['open', 'reload'] as const) {
    if (step === 'reload') await page.reload();
    expect(await ticked(page)).toEqual(['faucet', 'sliding-window', 'garage-door']);
    await expect(page.locator('[data-time]')).toHaveText('About 45 min, plus 2 to assess');
  }
  await page.goBack();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What needs fixing?');
  expect(await ticked(page)).toEqual(['faucet', 'sliding-window', 'garage-door']);
  await page.reload();
  expect(await ticked(page)).toEqual(['faucet', 'sliding-window', 'garage-door']);
});

test('jobs without a known time say so and stay out of the total', async ({ page }) => {
  await page.goto(origin);
  await page.locator('#job-sliding-window').check();
  await expect(page.locator('[data-time]')).toHaveText('Assessment required');
  await page.locator('#job-garage-door').check();
  await page.locator('#job-faucet').check();
  await expect(page.locator('[data-count]')).toHaveText('3 jobs');
  await expect(page.locator('[data-time]')).toHaveText('About 45 min, plus 2 to assess');
  await expect(page.locator('li').filter({ has: page.locator('#job-garage-door') })).toContainText('Assessment required');
});

test('every service in the hub has a page that leads to the estimate', async ({ page }) => {
  await page.goto(`${origin}/services/`);
  const links = await page.locator('main li a').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
  expect(links).toHaveLength(9);
  for (const link of links) {
    await page.goto(link);
    for (const name of ['What the technician can handle', 'What we confirm before the visit', 'What we leave to others', 'How to request an estimate'])
      await expect(page.getByRole('heading', { name })).toBeVisible();
    await expect(page.locator('main a[href="/projects/"]')).toBeVisible();
    await expect(page.locator('main a[href="/service-areas/"]')).toBeVisible();
    await expect(page.getByRole('group', { name: 'Add to your punch list' })).toBeVisible();
    await expect(page.locator('[data-list-action]')).toHaveAttribute('href', '/estimate/');
    await expect(page.locator('header [aria-current]').first()).toHaveText('Services');
  }
});

const services = {
  'drywall-and-painting': { card: 'exterior-wall-ladder', page: ['exterior-wall-ladder'] },
  doors: { card: 'repair-sliding-window', page: ['gallery-interior-door-after', 'repair-sliding-window', 'repair-garage-door'] },
  'mounting-and-shelves': { card: 'gallery-shelf-after', page: ['gallery-shelf-after'] },
  'furniture-assembly': { card: 'armchair-and-side-table', page: ['armchair-and-side-table'] },
  'gutters-and-outside': { card: 'gallery-gutter-after', page: ['gallery-gutter-after'] },
  'general-repairs': { card: 'under-sink-trap-repair', page: ['under-sink-trap-repair'] },
};
for (const [width, height] of [
  [390, 844],
  [768, 1024],
  [1440, 900],
] as const)
  test(`service photos at ${width}px: six equal cards, the right photo on every page, nothing moves`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript(() => {
      const shifts = ((window as unknown as { shifts: number[] }).shifts = []) as number[];
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) shifts.push((entry as unknown as { value: number }).value);
      }).observe({ type: 'layout-shift', buffered: true });
    });
    const photoIs = async (img: Locator, name: string) => {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
      expect(await img.evaluate((el: HTMLImageElement) => el.currentSrc)).toContain(name);
      expect(await img.getAttribute('alt')).toBeTruthy();
    };
    const still = async () =>
      expect(await page.evaluate(() => (window as unknown as { shifts: number[] }).shifts.reduce((a, b) => a + b, 0))).toBeLessThan(0.01);
    await page.goto(`${origin}/services/`);
    const cards = page.locator('main ul').first().locator('li');
    await expect(cards).toHaveCount(6);
    for (const [index, [id, { card }]] of Object.entries(services).entries()) {
      const { width: wide, height: high } = (await cards.nth(index).boundingBox())!;
      expect(wide / high).toBeCloseTo(4 / 3, 1);
      await expect(cards.nth(index).getByRole('link')).toHaveAttribute('href', `/services/${id}/`);
      await photoIs(cards.nth(index).locator('img'), card);
    }
    await still();
    for (const [index, { page: names }] of Object.values(services).entries()) {
      await page.goto(`${origin}/services/`);
      await cards.nth(index).getByRole('link').click();
      await expect(page).toHaveURL(new RegExp(`/services/${Object.keys(services)[index]}/`));
      // Before and after pairs have their own test.
      const photos = page.locator('main img:not(.pair img)');
      await expect(photos).toHaveCount(names.length);
      for (const [n, name] of names.entries()) {
        await photoIs(photos.nth(n), name);
        // The two home page tiles are 349 pixels wide; here they must not be enlarged.
        if (name.startsWith('repair-')) expect((await photos.nth(n).boundingBox())!.width).toBeLessThanOrEqual(349.5);
      }
      await still();
    }
  });

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('jobs can be picked, every small photo shows and the dead buttons are off', async ({ page }) => {
    await page.goto(origin);
    await page.locator('#job-drywall').check();
    await expect(page.locator('#job-drywall')).toBeChecked();
    await expect(page.locator('[data-view] img')).toHaveCount(10);
    await expect(page.locator('[data-view]:disabled')).toHaveCount(10);
    await expect(page.locator('[data-repair]:visible')).toHaveCount(1);
  });
  test('gallery buttons still switch each photo', async ({ page }) => {
    await page.goto(`${origin}/projects/`);
    const gate = page.locator('.pair').first();
    await gate.getByText('After', { exact: true }).click();
    await expect(gate.locator('.pair-after')).toBeVisible();
    await expect(gate.locator('.pair-before')).toBeHidden();
  });
});

const gallery = ['gate', 'gutter', 'drywall', 'interior-door', 'shelf', 'cabinet-hinge', 'faucet', 'ceiling-fan', 'pressure-washing'];
for (const [width, height] of [
  [390, 844],
  [768, 1024],
  [1440, 900],
] as const)
  test(`gallery at ${width}px: nine cards switch by click and keyboard, and nothing moves`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto(`${origin}/projects/`);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Repair Results, Before & After');
    const cards = page.locator('main li').filter({ has: page.locator('.pair') });
    await expect(cards).toHaveCount(gallery.length);
    const alts = new Set<string>();
    for (const [index, name] of gallery.entries()) {
      const card = cards.nth(index);
      await card.scrollIntoViewIfNeeded();
      const shape = async () => {
        const [frame, whole] = [(await card.locator('.pair-frame').boundingBox())!, (await card.boundingBox())!];
        return [frame.width, frame.height, whole.height].map(Math.round);
      };
      /** One photo shows, it is the right file, it has loaded and it is not enlarged. */
      const shows = async (side: 'before' | 'after') => {
        const photo = card.getByRole('img');
        await expect(photo).toHaveCount(1);
        await expect(photo).toHaveClass(new RegExp(`pair-${side}`));
        await expect.poll(() => photo.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth)).toBeGreaterThan(0);
        expect(await photo.evaluate((img: HTMLImageElement) => img.currentSrc)).toContain(`gallery-${name}-${side}`);
        alts.add((await photo.getAttribute('alt'))!);
      };
      const [before, after] = [card.getByRole('radio', { name: 'Before' }), card.getByRole('radio', { name: 'After' })];
      const color = (side: string) => card.locator('.pair-switch label', { hasText: side }).evaluate((label) => getComputedStyle(label).backgroundColor);
      const start = await shape();
      expect(start[0]).toBe(start[1]);
      await expect(before).toBeChecked();
      await shows('before');
      await before.focus();
      await page.keyboard.press('ArrowRight');
      await expect(after).toBeFocused();
      await expect(card.locator('.pair-switch label', { hasText: 'After' })).toHaveCSS('outline-style', 'solid');
      await shows('after');
      expect(await color('After')).not.toBe(await color('Before'));
      expect(await shape()).toEqual(start);
      await card.getByText('Before', { exact: true }).first().click();
      await shows('before');
      await card.locator('.pair-switch').getByText('After').click();
      await shows('after');
      expect(await shape()).toEqual(start);
      await expect(card.locator('dt', { hasText: 'Time' })).toHaveCount(name === 'pressure-washing' ? 0 : 1);
    }
    // Each card kept its own choice, and all 18 descriptions differ.
    await expect(page.getByRole('radio', { name: 'After', checked: true })).toHaveCount(gallery.length);
    expect(alts.size).toBe(18);
  });

test('photos have no captions, and the demo bar and Terms page say what the site is', async ({ page }) => {
  for (const path of ['', 'services/', 'services/general-repairs/', 'services/doors/', 'projects/', 'about/', 'service-areas/', 'faq/']) {
    await page.goto(`${origin}/${path}`);
    await expect(page.locator('main')).not.toContainText(/Unsplash|made with AI|sample p|not our|real site/i);
    await expect(page.getByText('Tally Home Repair is a made-up business').first()).toBeVisible();
  }
  await page.goto(`${origin}/terms/`);
  await expect(page.getByText(/before and after photos in the project gallery were made with AI/)).toBeVisible();
});
