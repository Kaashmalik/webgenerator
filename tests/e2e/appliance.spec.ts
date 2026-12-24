import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4503';
const desktop = { width: 1600, height: 675 };
const phone = { width: 390, height: 844 };

const pick = (page: Page, name: string) => page.locator('label.pick', { has: page.getByText(name, { exact: true }) }).click();
const choose = (page: Page, name: string) => page.locator('label.fault:visible', { hasText: name }).click();
const ticked = (page: Page) => page.locator('input[name=jobIds]:checked').evaluateAll((all) => all.map((el) => (el as HTMLInputElement).value));
/** The summary on the estimate, one line per symptom: "Fridge: Water on the floor". */
const picked = (page: Page) => page.locator('[data-picked-list] [data-job]');
const lines = (page: Page) => picked(page).evaluateAll((all) => all.map((el) => (el as HTMLElement).dataset.job));
const advice = (page: Page) => page.locator('.advice:visible');
const views = (page: Page) => advice(page).getByRole('tab');
const change = (page: Page) => page.locator('[data-change]');
const list = (page: Page) => page.locator('#job-list');
const quoteLinks = {
  header: (page: Page) => page.locator('header').getByRole('link', { name: 'Get a quote' }),
  sticky: (page: Page) => page.locator('[data-mobile-bar]').getByRole('link', { name: 'Get a quote' }),
  checker: (page: Page) => page.getByRole('link', { name: 'Still having trouble? Get a quote' }),
};

test('nothing is picked for the visitor', async ({ page }) => {
  await page.goto(origin);
  await expect(page.locator('.finder input:checked')).toHaveCount(0);
  await expect(page.locator('.answer:visible, .panel:visible')).toHaveCount(0);
  await expect(page.locator('p:visible', { hasText: 'Your selection will be included' })).toHaveCount(0);
  await pick(page, 'Dryer');
  await expect(page.locator('legend', { hasText: 'What’s happening with your' }).filter({ visible: true })).toHaveCount(1);
  await expect(page.locator('p:visible', { hasText: 'Select all that apply.' })).toHaveCount(1);
  await expect(advice(page).getByText('Select a symptom to see what to check first.')).toBeVisible();
  await expect(page.locator('.fault input:checked')).toHaveCount(0);
  await expect(page.locator('.answer:visible')).toHaveCount(0);
  await expect(quoteLinks.checker(page)).toHaveCount(0);
  await expect(page.locator('p:visible', { hasText: 'Your selection will be included' })).toHaveCount(0);
  await choose(page, 'Takes two cycles');
  await expect(page.getByText('Clean the lint screen, and wash it')).toBeVisible();
  await expect(page.locator('.advice:visible').getByText('Your selection will be included')).toBeVisible();
});

for (const [name, viewport] of [
  ['header', desktop],
  ['checker', desktop],
  ['sticky', phone],
  ['checker', phone],
] as const)
  test(`the ${name} quote button at ${viewport.width}px carries the exact diagnosis`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(origin);
    await pick(page, 'Fridge');
    await choose(page, 'Water on the floor');
    await quoteLinks[name](page).click();
    await expect(page).toHaveURL(`${origin}/estimate/?jobs=refrigerator-leaking`);
    await expect.poll(() => lines(page)).toEqual(['Fridge: Water on the floor']);
    expect(await ticked(page)).toEqual(['refrigerator-leaking']);
  });

test('an appliance alone opens its part of the list and ticks nothing', async ({ page }) => {
  await page.goto(origin);
  await pick(page, 'Dryer');
  await quoteLinks.header(page).click();
  await expect(page).toHaveURL(`${origin}/estimate/?appliance=dryer`);
  expect(await ticked(page)).toEqual([]);
  await expect(page.locator('#job-dryer-slow')).toBeVisible();
  await expect(page.locator('#job-washer-wet')).toBeHidden();
  await expect(change(page)).toBeHidden();
});

const both = '/estimate/?jobs=refrigerator-warm,refrigerator-leaking';
for (const [name, viewport] of [
  ['header', desktop],
  ['checker', desktop],
  ['sticky', phone],
  ['checker', phone],
] as const)
  test(`two symptoms travel by the ${name} button at ${viewport.width}px, and one can be removed`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(origin);
    await pick(page, 'Fridge');
    // The order of ticking does not matter.
    await choose(page, 'Water on the floor');
    await choose(page, 'Too warm inside');
    await quoteLinks[name](page).click();
    await expect(page).toHaveURL(origin + both);
    await expect.poll(() => lines(page)).toEqual(['Fridge: Too warm inside', 'Fridge: Water on the floor']);
    // Together, under one appliance name.
    await expect(page.locator('[data-picked-list] [data-group]')).toHaveCount(1);
    await expect(page.locator('[data-picked-list] [data-group]').getByText('Fridge', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Remove Too warm inside' }).click();
    await expect.poll(() => lines(page)).toEqual(['Fridge: Water on the floor']);
    await expect(page).toHaveURL(`${origin}/estimate/?jobs=refrigerator-leaking`);
    await expect(page.getByRole('button', { name: 'Remove Water on the floor' })).toBeFocused();
    await page.evaluate(() =>
      document.addEventListener('quote:preview', (event) => ((window as unknown as { quote: unknown }).quote = (event as CustomEvent).detail)),
    );
    await page.getByLabel('Your name').fill('Sam Example');
    await page.getByLabel('Or email').fill('sam@example.com');
    await page.getByLabel('ZIP code').fill('78701');
    await page.locator('#quote-form button[type=submit]').click();
    await expect(page.locator('[data-preview-list] dd').first()).toHaveText('Fridge: Water on the floor');
    expect(await page.evaluate(() => (window as unknown as { quote: { jobIds: string[] } }).quote.jobIds)).toEqual(['refrigerator-leaking']);
    // A preview that no longer matches the list goes away. With nothing left, the list opens to pick again.
    await page.getByRole('button', { name: 'Remove Water on the floor' }).click();
    await expect(page.locator('[data-preview]')).toBeHidden();
    await expect(page.getByText('Nothing picked yet.')).toBeVisible();
    await expect(list(page)).toBeVisible();
    await expect(page.locator('#job-list [data-unit=refrigerator] summary')).toBeFocused();
    expect(await ticked(page)).toEqual([]);
  });

test('the symptom heading names the appliance, and the empty panel stays low', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('about:blank');
    await page.goto(origin);
    for (const [unit, name] of appliances) {
      await pick(page, name);
      await expect(page.locator(`#panel-${unit} legend`)).toHaveText(`What’s happening with your ${name.toLowerCase()}?`);
      const { height } = (await advice(page).boundingBox())!;
      const symptoms = (await page.locator('fieldset:visible', { hasText: 'Select all that apply.' }).boundingBox())!;
      expect(height, `${name} at ${width}px`).toBeLessThanOrEqual(width === 1440 ? 160 : 96);
      expect(height).toBeLessThan(symptoms.height);
    }
  }
});

test('every set of checks says which symptom it is for, with the checks straight after', async ({ page }) => {
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Too warm inside');
  const shown = page.locator('.answer:visible');
  await expect(shown.getByRole('heading')).toHaveText('Free checks for “Too warm inside”');
  await expect(shown.locator('h3 + ol')).toBeVisible();
  await choose(page, 'Water on the floor');
  await expect(shown.getByRole('heading')).toHaveText('Free checks for “Water on the floor”');
  await page.getByRole('tab', { name: 'Too warm inside' }).click();
  await expect(shown.getByRole('heading')).toHaveText('Free checks for “Too warm inside”');
});

test('on a phone, each new symptom shows its first check above the bar', async ({ page }) => {
  await page.setViewportSize(phone);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [, name] of appliances) {
    await page.goto('about:blank');
    await page.goto(origin);
    await pick(page, name);
    const symptoms = page.locator('label.fault:visible');
    for (const index of [0, 1]) {
      await symptoms.nth(index).click();
      const bar = (await page.locator('[data-mobile-bar]').boundingBox())!.y;
      await expect
        .poll(
          async () => {
            const box = (await page.locator('.answer:visible li').first().boundingBox())!;
            return box.y + box.height;
          },
          `${name}, symptom ${index + 1}`,
        )
        .toBeLessThanOrEqual(bar);
      await expect(symptoms.first()).toBeInViewport({ ratio: 0.98 });
    }
  }
});

test('choosing which checks to read never changes the symptoms', async ({ page }) => {
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Too warm inside');
  await expect(views(page)).toHaveCount(0);
  await choose(page, 'Water on the floor');
  await expect(views(page)).toHaveText(['Too warm inside', 'Water on the floor']);
  // The one just ticked is shown.
  await expect(page.getByRole('tab', { name: 'Water on the floor' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('.answer:visible')).toHaveCount(1);
  await expect(page.locator('#answer-refrigerator-leaking')).toBeVisible();
  await page.getByRole('tab', { name: 'Too warm inside' }).click();
  await expect(page.locator('#answer-refrigerator-warm')).toBeVisible();
  await expect(page.locator('#answer-refrigerator-leaking')).toBeHidden();
  await expect(page.locator('.fault input:checked')).toHaveCount(2);
  await expect(quoteLinks.header(page)).toHaveAttribute('href', both);
  // Unticking the one on show moves to the one that is left.
  await choose(page, 'Too warm inside');
  await expect(views(page)).toHaveCount(0);
  await expect(page.locator('#answer-refrigerator-leaking')).toBeVisible();
  await choose(page, 'Water on the floor');
  await expect(advice(page).getByText('Select a symptom to see what to check first.')).toBeVisible();
  await expect(quoteLinks.checker(page)).toHaveCount(0);
  await expect(quoteLinks.header(page)).toHaveAttribute('href', '/estimate/?appliance=refrigerator');
});

test('symptoms and their checks work by keyboard', async ({ page, browserName }) => {
  // Focus scrolls smoothly otherwise, and the position is measured below.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize(desktop);
  await page.goto(origin);
  await page.locator('#unit-refrigerator').focus();
  await page.keyboard.press('Space');
  await page.locator('#fault-refrigerator-leaking').focus();
  await page.locator('#fault-refrigerator-warm').focus();
  const top = await page.evaluate(() => scrollY);
  await page.keyboard.press('Space');
  await page.locator('#fault-refrigerator-leaking').focus();
  await page.keyboard.press('Space');
  await expect(page.locator('.fault input:checked')).toHaveCount(2);
  await expect(page.locator('#fault-refrigerator-leaking')).toBeFocused();
  await page.waitForTimeout(400);
  expect(await page.evaluate(() => scrollY)).toBe(top);
  const label = page.locator('label.fault', { has: page.locator('#fault-refrigerator-leaking') });
  const { outline, border } = await label.evaluate((el) => ({ outline: getComputedStyle(el).outlineColor, border: getComputedStyle(el).borderColor }));
  expect(outline).not.toBe(border);
  // Tab passes the last symptom, then lands on the checks being read. Safari's Tab key skips buttons by default.
  if (browserName === 'webkit') await page.getByRole('tab', { name: 'Water on the floor' }).focus();
  else {
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
  }
  await expect(page.getByRole('tab', { name: 'Water on the floor' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { name: 'Too warm inside' })).toBeFocused();
  await expect(page.locator('#answer-refrigerator-warm')).toBeVisible();
  await expect(page.locator('.fault input:checked')).toHaveCount(2);
});

test('Back returns to every symptom and the checks being read', async ({ page }) => {
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Too warm inside');
  await choose(page, 'Water on the floor');
  await page.getByRole('tab', { name: 'Too warm inside' }).click();
  await quoteLinks.header(page).click();
  await expect(picked(page)).toHaveCount(2);
  await page.goBack();
  await expect(page.locator('.fault input:checked')).toHaveCount(2);
  await expect(page.locator('#answer-refrigerator-warm')).toBeVisible();
  await expect(quoteLinks.header(page)).toHaveAttribute('href', both);
  await page.reload();
  await expect(page.locator('.fault input:checked')).toHaveCount(2);
  await expect(quoteLinks.header(page)).toHaveAttribute('href', both);
});

test('a fresh tab starts empty, whatever another tab has', async ({ page, context }) => {
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Too warm inside');
  const fresh = await context.newPage();
  await fresh.goto(origin);
  await expect(fresh.locator('.finder input:checked')).toHaveCount(0);
  await expect(quoteLinks.header(fresh)).toHaveAttribute('href', '/estimate/');
});

test('switching appliances clears the old symptom', async ({ page }) => {
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Water on the floor');
  await pick(page, 'Dryer');
  await expect(page.locator('.fault input:checked')).toHaveCount(0);
  await expect(quoteLinks.header(page)).toHaveAttribute('href', '/estimate/?appliance=dryer');
  await pick(page, 'Fridge');
  await expect(page.locator('.fault input:checked')).toHaveCount(0);
  await quoteLinks.header(page).click();
  await expect(page).toHaveURL(`${origin}/estimate/?appliance=refrigerator`);
  expect(await ticked(page)).toEqual([]);
});

test('Back returns to the same choice, and its buttons still carry it', async ({ page }) => {
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Water on the floor');
  await quoteLinks.checker(page).click();
  await expect(picked(page)).toHaveCount(1);
  await page.goBack();
  await expect(page.locator('#unit-refrigerator')).toBeChecked();
  await expect(page.locator('#fault-refrigerator-leaking')).toBeChecked();
  await expect(quoteLinks.header(page)).toHaveAttribute('href', '/estimate/?jobs=refrigerator-leaking');
});

for (const viewport of [desktop, phone])
  test(`a click brings the symptoms into view at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto(origin);
    await pick(page, 'Fridge');
    const last = page.locator('label.fault:visible').last();
    await expect(last).toBeInViewport({ ratio: 1 });
    await expect(page.locator('legend:visible', { hasText: 'What’s happening with your' })).toBeInViewport({ ratio: 1 });
    // What was picked stays in sight, above what it changed.
    await expect(page.locator('label.pick[data-unit=refrigerator] .tag')).toBeInViewport({ ratio: 0.98 });
    // The bar at the bottom of a phone must not cover it.
    if (viewport === phone)
      await expect
        .poll(async () => (await last.boundingBox())!.y + (await last.boundingBox())!.height)
        .toBeLessThanOrEqual((await page.locator('[data-mobile-bar]').boundingBox())!.y);
  });

for (const target of ['label', 'box'])
  test(`the first tap on a symptom's ${target} shows where the advice starts, and keeps the symptoms in sight`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 664 });
    await page.goto(origin);
    await pick(page, 'Fridge');
    if (target === 'box') await page.locator('#fault-refrigerator-warm').click();
    else await choose(page, 'Too warm inside');
    await expect(page.locator('#answer-refrigerator-warm').getByRole('heading')).toBeInViewport({ ratio: 1 });
    await expect(page.locator('#answer-refrigerator-warm li').first()).toBeInViewport({ ratio: 1 });
    await expect(page.locator('label.fault:visible').first()).toBeInViewport({ ratio: 0.98 });
  });

test('the scroll is instant for visitors who ask for less motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize(phone);
  await page.goto(origin);
  // Read in the same task as the click, so a smooth scroll would not have moved yet.
  const moved = await page.evaluate(() => {
    const before = scrollY;
    document.querySelector<HTMLElement>('label.pick[data-unit=refrigerator] .tag')!.click();
    return scrollY - before;
  });
  expect(moved).toBeGreaterThan(0);
});

test('arrow keys move the choice, never the focus or the page', async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.goto(origin);
  await page.locator('#unit-washer').focus();
  await page.keyboard.press('Space');
  await expect(page.locator('#panel-washer')).toBeVisible();
  const top = await page.evaluate(() => scrollY);
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#unit-dryer')).toBeChecked();
  await expect(page.locator('#unit-dryer')).toBeFocused();
  await expect(page.locator('#panel-dryer')).toBeVisible();
  await expect(page.locator('#panel-washer')).toBeHidden();
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => scrollY)).toBe(top);
});

const appliances = [
  ['refrigerator', 'Fridge', 'leaking', 'Water on the floor'],
  ['oven', 'Oven', 'uneven', 'Burns one side'],
  ['dishwasher', 'Dishwasher', 'dirty', 'Dishes come out dirty'],
  ['washer', 'Washer', 'wet', 'Clothes stay soaking'],
  ['dryer', 'Dryer', 'squeal', 'Squeals or thumps'],
  ['microwave', 'Microwave', 'cold', 'Runs but doesn’t heat'],
] as const;

for (const [width, columns] of [
  [390, 2],
  [768, 3],
  [1440, 6],
] as const) {
  test(`the picker is ${columns} equal photo cards across at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin);
    const cards = page.locator('label.pick');
    await expect(cards).toHaveCount(6);
    for (const img of await cards.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    const boxes = await cards.evaluateAll((all) =>
      all.map((el) => {
        const card = el.getBoundingClientRect();
        const img = el.querySelector('img')!;
        const photo = img.getBoundingClientRect();
        const name = el.querySelector('.tag')!.getBoundingClientRect();
        const reserved = Number(img.getAttribute('width')) / Number(img.getAttribute('height'));
        return {
          size: `${Math.round(card.width)}x${Math.round(card.height)}`,
          x: Math.round(card.x),
          ratio: photo.width / photo.height,
          below: name.top >= photo.bottom - 1,
          reserved,
          file: img.naturalWidth,
          shown: photo.width,
        };
      }),
    );
    expect(new Set(boxes.map((box) => box.size)).size, boxes.map((box) => box.size).join()).toBe(1);
    expect(new Set(boxes.map((box) => box.x)).size).toBe(columns);
    for (const box of boxes) {
      expect(box.ratio).toBeCloseTo(16 / 9, 1);
      expect(box.reserved).toBeCloseTo(16 / 9, 1);
      expect(box.below).toBe(true);
      // Thumbnails, not the full photo.
      expect(box.file).toBeLessThanOrEqual(480);
      expect(box.file).toBeGreaterThanOrEqual(Math.floor(box.shown));
    }
    await expect(page.locator('.finder .floor')).toHaveCount(0);
  });

  test(`each card hands its own diagnosis to the estimate at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [unit, name, fault, label] of appliances) {
      await page.goto(origin);
      await pick(page, name);
      await expect(page.locator(`#unit-${unit}`)).toBeChecked();
      await expect(page.locator('.pick .tick:visible')).toHaveCount(1);
      await expect(page.locator(`label.pick[data-unit=${unit}] .tick`)).toBeVisible();
      await expect(page.locator(`#panel-${unit} img:visible`)).toHaveCount(width >= 1024 ? 1 : 0);
      await expect(page.locator('.fault input:checked')).toHaveCount(0);
      await choose(page, label);
      const hrefs = await page
        .locator('header a:visible, [data-mobile-bar] a:visible, .advice a:visible')
        .evaluateAll((all) => all.map((el) => el.getAttribute('href')).filter((href) => href?.startsWith('/estimate/')));
      expect(hrefs.length).toBeGreaterThanOrEqual(2);
      expect(new Set(hrefs)).toEqual(new Set([`/estimate/?jobs=${unit}-${fault}`]));
      await quoteLinks.checker(page).click();
      await expect.poll(() => lines(page)).toEqual([`${name}: ${label}`]);
      expect(await ticked(page)).toEqual([`${unit}-${fault}`]);
    }
  });

  test(`the cards work by keyboard at ${width}px, with focus unlike selection`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin);
    await page.locator('#unit-refrigerator').focus();
    await page.keyboard.press('Space');
    for (const [index, [unit]] of appliances.entries()) {
      if (index) await page.keyboard.press('ArrowRight');
      await expect(page.locator(`#unit-${unit}`)).toBeChecked();
      await expect(page.locator(`#unit-${unit}`)).toBeFocused();
      await expect(page.locator(`#panel-${unit}`)).toBeVisible();
      await expect(page.locator('.fault input:checked')).toHaveCount(0);
    }
    const card = page.locator('label.pick[data-unit=microwave]');
    const look = () =>
      card.evaluate((el) => (({ outlineStyle, outlineColor, borderColor }) => ({ outlineStyle, outlineColor, borderColor }))(getComputedStyle(el)));
    const focused = await look();
    expect(focused.outlineStyle).toBe('solid');
    expect(focused.outlineColor).not.toBe(focused.borderColor);
    await page.locator('#main').focus();
    const rest = await look();
    expect(rest.outlineStyle).toBe('none');
    expect(rest.borderColor).toBe(focused.borderColor);
  });
}

test('every appliance on the site is a photo, not a drawing', async ({ page }) => {
  for (const path of ['', 'services/', 'services/washer/', 'estimate/']) {
    await page.goto(`${origin}/${path}`);
    await expect(page.locator('svg.unit'), path).toHaveCount(0);
  }
  await page.goto(origin);
  const guide = page.locator('section', { hasText: 'Find the model number' }).locator('li img');
  await expect(guide).toHaveCount(6);
  const boxes = await guide.evaluateAll((all) => all.map((el) => ({ width: el.clientWidth, height: el.clientHeight, src: (el as HTMLImageElement).src })));
  expect(new Set(boxes.map((box) => `${box.width}x${box.height}`)).size).toBe(1);
  expect(boxes[0]!.width / boxes[0]!.height).toBeCloseTo(16 / 9, 1);
  // Big enough to see the label, and the photo that shows it.
  expect(boxes[0]!.width).toBeGreaterThan(280);
  for (const box of boxes) expect(box.src).toMatch(/appliance-\w+-label/);
  for (const img of await guide.all()) {
    await img.scrollIntoViewIfNeeded();
    await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test('each repair page shows where its own label is', async ({ page }) => {
  for (const [id, drawing] of [
    ['refrigerator', 'fridge'],
    ['oven', 'oven'],
    ['dishwasher', 'dishwasher'],
    ['washer', 'washer'],
    ['dryer', 'dryer'],
    ['microwave', 'microwave'],
  ]) {
    await page.goto(`${origin}/services/${id}/`);
    const photo = page.locator(`main img[src*="appliance-${drawing}-label"]`);
    await photo.scrollIntoViewIfNeeded();
    await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
});

test('the cards sit close under the intro, with their own label', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin);
    const label = page.locator('legend', { hasText: 'Choose your appliance' });
    await expect(label).toBeVisible();
    const lead = (await page.locator('h1 + p').boundingBox())!;
    const card = (await page.locator('label.pick').first().boundingBox())!;
    expect(card.y - (lead.y + lead.height), `${width}px`).toBeLessThanOrEqual(80);
  }
});

test('the advice is a bordered panel: beside the symptoms on a desktop, right under them on a phone', async ({ page }) => {
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin);
    await pick(page, 'Washer');
    await choose(page, 'Clothes stay soaking');
    await expect(page.locator('.fault input:checked')).toHaveCount(1);
    const last = (await page.locator('label.fault:visible').last().boundingBox())!;
    const panel = (await advice(page).boundingBox())!;
    expect(await advice(page).evaluate((el) => getComputedStyle(el).borderTopStyle)).toBe('solid');
    if (width === 1440) expect(panel.x).toBeGreaterThan(last.x + last.width);
    else expect(panel.y - (last.y + last.height), `${width}px`).toBeLessThanOrEqual(32);
    const link = (await quoteLinks.checker(page).boundingBox())!;
    const answer = (await page.locator('.answer:visible').boundingBox())!;
    expect(link.y).toBeGreaterThanOrEqual(answer.y + answer.height);
    // The same tab would keep the choice on a reload.
    await page.goto('about:blank');
  }
});

test('the symptoms start right below the cards', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin);
    await pick(page, 'Washer');
    const cards = (await page.locator('label.pick').last().boundingBox())!;
    const heading = (await page.locator('legend:visible', { hasText: 'What’s happening with your' }).boundingBox())!;
    expect(heading.y - (cards.y + cards.height), `${width}px`).toBeLessThanOrEqual(48);
  }
});

test('a diagnosis folds the list away, and Change opens it', async ({ page }) => {
  await page.goto(`${origin}/estimate/?jobs=dryer-cold&utm_source=text`);
  await expect.poll(() => lines(page)).toEqual(['Dryer: Turns but stays cold']);
  await expect(list(page)).toBeHidden();
  const summary = (await picked(page).boundingBox())!;
  expect(summary.y).toBeLessThan((await page.getByLabel('Your name').boundingBox())!.y);
  await change(page).focus();
  await page.keyboard.press('Enter');
  await expect(change(page)).toHaveAttribute('aria-expanded', 'true');
  await expect(change(page)).toBeFocused();
  await expect(page.locator('#job-dryer-cold')).toBeVisible();
  await page.locator('label[for=job-dryer-slow]').click();
  await page.locator('label[for=job-dryer-cold]').click();
  await expect.poll(() => lines(page)).toEqual(['Dryer: Takes two cycles']);
  await expect(page).toHaveURL(`${origin}/estimate/?utm_source=text&jobs=dryer-slow`);
  await change(page).click();
  await expect(list(page)).toBeHidden();
  await page.reload();
  await expect.poll(() => lines(page)).toEqual(['Dryer: Takes two cycles']);
});

test('a direct visit offers the appliances and picks none', async ({ page }) => {
  await page.goto(`${origin}/estimate/`);
  await expect(page.locator('#job-list summary')).toHaveText(['Fridge', 'Oven', 'Dishwasher', 'Washer', 'Dryer', 'Microwave']);
  expect(await ticked(page)).toEqual([]);
  await expect(change(page)).toBeHidden();
  await page.locator('#job-list summary', { hasText: 'Oven' }).click();
  await page.locator('label[for=job-oven-uneven]').click();
  await expect.poll(() => lines(page)).toEqual(['Oven: Burns one side']);
  // Still open, because there may be more than one fault to tick.
  await expect(page.locator('#job-oven-cold')).toBeVisible();
});

for (const search of ['?jobs=nope', '?jobs=', '?appliance=toaster', '?appliance=dryer&jobs=washer-wet'])
  test(`the link ${search} picks nothing and shows the list`, async ({ page }) => {
    await page.goto(`${origin}/estimate/${search}`);
    await expect(list(page)).toBeVisible();
    await expect(picked(page)).toHaveCount(0);
    expect(await ticked(page)).toEqual([]);
  });

test('the summary and the preview say the same, and nothing is sent', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (request) => request.method() !== 'GET' && sent.push(request.url()));
  await page.goto(`${origin}/estimate/?jobs=oven-uneven,refrigerator-leaking,nope`);
  await page.evaluate(() =>
    document.addEventListener('quote:preview', (event) => ((window as unknown as { quote: unknown }).quote = (event as CustomEvent).detail)),
  );
  await expect.poll(() => lines(page)).toEqual(['Fridge: Water on the floor', 'Oven: Burns one side']);
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Or email').fill('sam@example.com');
  await page.getByLabel('ZIP code').fill('78701');
  await page.locator('#quote-form button[type=submit]').click();
  await expect(page.locator('[data-preview-list] dd').first()).toHaveText((await lines(page)).join(', '));
  expect(await page.evaluate(() => (window as unknown as { quote: { jobIds: string[] } }).quote.jobIds)).toEqual(['refrigerator-leaking', 'oven-uneven']);
  expect(sent).toEqual([]);
});

test('every appliance has its photo on the repairs page and its own page', async ({ page }) => {
  await page.setViewportSize(desktop);
  await page.goto(`${origin}/services/`);
  await expect(page.locator('main li img')).toHaveCount(6);
  const heights = await page.locator('main li img').evaluateAll((all) => all.map((el) => Math.round(el.getBoundingClientRect().height)));
  expect(new Set(heights).size, heights.join()).toBe(1);
  for (const id of ['refrigerator', 'oven', 'dishwasher', 'washer', 'dryer', 'microwave']) {
    await page.goto(`${origin}/services/${id}/`);
    const photo = page.locator('main img').first();
    await expect(photo).toBeVisible();
    await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    const { width, height } = (await photo.boundingBox())!;
    expect(width).toBeGreaterThan(420);
    expect(width).toBeLessThanOrEqual(480);
    expect(width / height).toBeCloseTo(16 / 9, 1);
  }
});

test('the symptom panel shows a photo on a desktop and never downloads it on a phone', async ({ page }) => {
  const photos: string[] = [];
  page.on('request', (request) => request.resourceType() === 'image' && /appliance-(?!\w+-(?:card|label))/.test(request.url()) && photos.push(request.url()));
  await page.setViewportSize(phone);
  await page.goto(origin);
  await pick(page, 'Fridge');
  await choose(page, 'Too warm inside');
  await expect(page.locator('.panel img:visible')).toHaveCount(0);
  await page.waitForTimeout(500);
  expect(photos).toEqual([]);
  await page.setViewportSize(desktop);
  await expect(page.locator('.panel img:visible')).toHaveCount(1);
});

test('the appliance cards load with the page, without waiting to be scrolled to', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 300 });
  await page.goto(origin);
  const cards = page.locator('.pick img');
  await expect(cards).toHaveCount(6);
  expect(await cards.evaluateAll((all) => all.map((el) => (el as HTMLImageElement).loading))).toEqual(Array(6).fill('eager'));
  expect(await cards.evaluateAll((all) => all.every((el) => (el as HTMLImageElement).naturalWidth > 0))).toBe(true);
});

for (const way of ['mouse', 'keyboard'] as const)
  test(`reaching a card by ${way} gets its own large photos ready before it is picked`, async ({ page }) => {
    await page.setViewportSize(desktop);
    await page.goto(origin);
    const ready = (unit: string) =>
      page.locator(`#panel-${unit} img`).evaluateAll((all) => all.map((el) => (el as HTMLImageElement).complete && (el as HTMLImageElement).naturalWidth > 0));
    if (way === 'mouse') await page.locator('.pick[data-unit=refrigerator]').hover();
    else await page.locator('#unit-refrigerator').focus();
    await expect.poll(() => ready('refrigerator')).toEqual([true, true]);
    await expect(page.locator('.panel:visible')).toHaveCount(0);
    expect(await ready('oven')).toEqual([false, false]);
  });

for (const width of [390, 1280])
  test(`the open checker and the open estimate pass axe at ${width}px`, async ({ page }) => {
    const check = async () => {
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    };
    await page.setViewportSize({ width, height: 844 });
    await page.goto(origin);
    await pick(page, 'Fridge');
    await choose(page, 'Too warm inside');
    await check();
    await choose(page, 'Water on the floor');
    await check();
    await page.goto(`${origin}/estimate/?jobs=refrigerator-warm,refrigerator-leaking`);
    await check();
    await page.goto(`${origin}/estimate/?jobs=dryer-cold`);
    await change(page).click();
    await check();
  });

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the fault finder still answers', async ({ page }) => {
    await page.goto(origin);
    await pick(page, 'Microwave');
    await choose(page, 'Sparks inside');
    await expect(page.getByText('take out foil, metal trims')).toBeVisible();
    await choose(page, 'Runs but doesn’t heat');
    await expect(page.locator('.answer:visible')).toHaveCount(2);
    await expect(quoteLinks.checker(page)).toHaveAttribute('href', '/estimate/?appliance=microwave');
  });
});

test('the brand is Mendwell on every page', async ({ page }) => {
  for (const path of ['/', '/services/', '/services/washer/', '/service-areas/', '/faq/', '/estimate/', '/privacy/', '/terms/']) {
    await page.goto(origin + path);
    const home = page.getByRole('link', { name: 'Mendwell Appliance Repair home', exact: true });
    await expect(home.locator('svg.mark')).toBeVisible();
    await expect(home.getByText('Mendwell', { exact: true })).toBeVisible();
    await expect(home.getByText('Appliance Repair')).toBeVisible();
    await expect(page.locator('footer svg.mark')).toBeVisible();
    expect(await page.content()).not.toMatch(/goodhum|humming/i);
  }
  await page.goto(origin);
  await expect(page).toHaveTitle(/^Mendwell/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What’s wrong with your appliance?');
  await expect(page.getByRole('heading', { name: 'Good appliances are worth fixing' })).toBeVisible();
});

for (const width of [390, 768, 1440])
  test(`the header is level, compact and in line with the page at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const at = await page.evaluate(() => {
      /** Where the letters of a text stand: an empty inline block sits on the baseline. */
      const baseline = (el: Element) => {
        const probe = document.createElement('span');
        probe.style.cssText = 'display:inline-block;width:0;height:0';
        // Beside the letters, inside one box: a menu link would center the probe on its own.
        const line = document.createElement('span');
        line.append(...el.childNodes, probe);
        el.append(line);
        const { bottom } = probe.getBoundingClientRect();
        line.replaceWith(...[...line.childNodes].filter((node) => node !== probe));
        return bottom;
      };
      const seen = (selector: string) => [...document.querySelectorAll(selector)].filter((el) => el.checkVisibility());
      const box = (el: Element) => el.getBoundingClientRect();
      const header = document.querySelector('header')!;
      const lockup = header.querySelector('.lockup')!;
      const text = lockup.querySelector('.words')!;
      const right = Math.max(...seen('header > div a, header summary').map((el) => box(el).right));
      return {
        name: baseline(lockup.querySelector('.name')!),
        others: seen('header nav a, header > div a, header summary > span').map(baseline),
        height: box(header).height,
        ringGap: box(lockup.parentElement!).bottom - box(lockup.querySelector('.mark')!).bottom,
        left: box(lockup.querySelector('.mark')!).left,
        right,
        pageLeft: box(document.querySelector('h1')!).left,
        cardsRight: Math.max(...seen('label.pick').map((el) => box(el).right)),
        markMiddle: box(lockup.querySelector('.mark')!).top + box(lockup.querySelector('.mark')!).height / 2,
        textMiddle: box(text).top + box(text).height / 2,
        lefts: [...text.children].map((el) => box(el).left),
      };
    });
    expect(at.others.length).toBeGreaterThan(0);
    for (const other of at.others) expect(Math.abs(other - at.name)).toBeLessThanOrEqual(1);
    expect(at.height).toBeLessThanOrEqual(80);
    // The focus ring goes round the link, so the logo must not stick out of it.
    expect(at.ringGap).toBeGreaterThanOrEqual(0);
    expect(Math.abs(at.left - at.pageLeft)).toBeLessThanOrEqual(1);
    expect(Math.abs(at.right - at.cardsRight)).toBeLessThanOrEqual(1);
    expect(Math.abs(at.markMiddle - at.textMiddle)).toBeLessThanOrEqual(1);
    expect(new Set(at.lefts).size).toBe(1);
  });
