import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4501';
/** What the visitor sees ticked, in the order shown. */
const ticked = (page: Page) => page.locator('input[name=jobIds]:checked').evaluateAll((boxes) => boxes.map((box) => (box as HTMLInputElement).value));
/** Fills the contact fields with made-up details, sends, and returns the exact payload the preview submitter checked. */
const submitEstimate = async (page: Page) => {
  await page.evaluate(() =>
    document.addEventListener('quote:preview', (event) => ((window as unknown as { sent: unknown }).sent = (event as CustomEvent).detail)),
  );
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Or email').fill('sam@example.com');
  await page.getByLabel('ZIP code').fill('78701');
  await page.locator('#quote-form button[type=submit]').click();
  await expect(page.locator('#quote-form [data-status]')).toContainText('nothing was sent');
  return page.evaluate(() => (window as unknown as { sent: { jobIds: string[] } }).sent);
};
/** The address changes before the list script has run. The total appears once it has, so ticks are only read or changed after that. */
const listReady = (page: Page) => expect(page.locator('[data-total]')).toBeVisible();
const box = (page: Page, name: string) => page.getByRole('checkbox', { name: new RegExp(name) });

for (const storage of ['available', 'blocked'] as const)
  test.describe(`session storage ${storage}`, () => {
    test.beforeEach(async ({ page }) => {
      if (storage === 'blocked')
        await page.addInitScript(() =>
          Object.defineProperty(window, 'sessionStorage', {
            get: () => {
              throw new DOMException('blocked', 'SecurityError');
            },
          }),
        );
    });

    test('shared link, edit, reload: the edited list stays', async ({ page }) => {
      await page.goto(`${origin}/?jobs=faucet,shelf&utm_source=text`);
      await expect.poll(() => ticked(page)).toEqual(['faucet', 'shelf']);
      await box(page, 'Crooked shelf').uncheck();
      await box(page, 'Leaning gate').check();
      await page.reload();
      await expect.poll(() => ticked(page)).toEqual(['faucet', 'gate']);
      expect(new URL(page.url()).searchParams.get('utm_source')).toBe('text');
    });

    test('clear every job, reload: the list stays empty', async ({ page }) => {
      await page.goto(`${origin}/?jobs=faucet,shelf`);
      await box(page, 'Dripping faucet').uncheck();
      await box(page, 'Crooked shelf').uncheck();
      await page.reload();
      expect(await ticked(page)).toEqual([]);
      await expect(page.locator('[data-count]')).toHaveText('Nothing yet');
    });

    test('estimate and back: the same list, and later edits come back too', async ({ page }) => {
      await page.goto(`${origin}/?jobs=faucet,shelf`);
      await box(page, 'Leaning gate').check();
      await page.locator('[data-list-action]').click();
      await expect(page).toHaveURL(/\/estimate\//);
      await listReady(page);
      await expect.poll(() => ticked(page)).toEqual(['faucet', 'shelf', 'gate']);
      await page.goBack();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('What needs fixing?');
      await listReady(page);
      await expect.poll(() => ticked(page)).toEqual(['faucet', 'shelf', 'gate']);
      await page.goForward();
      await box(page, 'Dripping faucet').uncheck();
      await page.goBack();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('What needs fixing?');
      await listReady(page);
      await expect.poll(() => ticked(page)).toEqual(['shelf', 'gate']);
    });

    test('cleared list stays empty through the estimate, Back and an in-page link', async ({ page }) => {
      await page.goto(`${origin}/?jobs=faucet`);
      await box(page, 'Dripping faucet').uncheck();
      await page.locator('[data-list-action]').click();
      await expect(page).toHaveURL(/\/estimate\//);
      await listReady(page);
      expect(await ticked(page)).toEqual([]);
      await page.goBack();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('What needs fixing?');
      await listReady(page);
      await page.evaluate(() => (location.hash = 'visit'));
      await page.reload();
      expect(await ticked(page)).toEqual([]);
    });

    test('the payload has exactly the jobs shown in the estimate', async ({ page }) => {
      await page.goto(`${origin}/?jobs=faucet,shelf`);
      await box(page, 'Crooked shelf').uncheck();
      await page.locator('[data-list-action]').click();
      await expect(page).toHaveURL(/\/estimate\//);
      await listReady(page);
      await box(page, 'TV to mount').check();
      const shown = await ticked(page);
      expect(shown).toEqual(['faucet', 'tv-mount']);
      expect((await submitEstimate(page)).jobIds).toEqual(shown);
      await expect(page.locator('[data-preview]')).toContainText('Dripping faucet, TV to mount');
      await box(page, 'Dripping faucet').uncheck();
      await box(page, 'TV to mount').uncheck();
      expect((await submitEstimate(page)).jobIds).toEqual([]);
    });

    test('both new repairs reach the estimate and the payload, and can be removed there', async ({ page }) => {
      await page.goto(origin);
      await box(page, 'Sliding window repair').check();
      await box(page, 'Garage door repair').check();
      await page.locator('[data-list-action]').click();
      await expect(page).toHaveURL(/jobs=sliding-window,garage-door/);
      await listReady(page);
      await expect.poll(() => ticked(page)).toEqual(['sliding-window', 'garage-door']);
      await expect(page.locator('[data-time]')).toHaveText('Assessment required');
      expect((await submitEstimate(page)).jobIds).toEqual(['sliding-window', 'garage-door']);
      await expect(page.locator('[data-preview-list] dd').first()).toHaveText('Sliding window repair, Garage door repair');
      await box(page, 'Garage door repair').uncheck();
      expect((await submitEstimate(page)).jobIds).toEqual(['sliding-window']);
      await box(page, 'Sliding window repair').uncheck();
      await page.reload();
      expect(await ticked(page)).toEqual([]);
      expect((await submitEstimate(page)).jobIds).toEqual([]);
    });

    test('opening a new shared link starts from that link', async ({ page }) => {
      await page.goto(`${origin}/?jobs=faucet`);
      await box(page, 'Leaning gate').check();
      await page.goto(`${origin}/estimate/?jobs=door`);
      await expect.poll(() => ticked(page)).toEqual(['door']);
    });
  });

test('a service page adds to the list and keeps the rest', async ({ page }) => {
  await page.goto(`${origin}/?jobs=faucet`);
  await page.goto(`${origin}/services/mounting-and-shelves/`);
  await expect(page.locator('[data-other-jobs]')).toHaveText('Also on your list: Dripping faucet');
  await box(page, 'TV to mount').check();
  await expect(page.locator('[data-count]')).toHaveText('2 jobs');
  await page.locator('[data-list-action]').click();
  await expect(page).toHaveURL(/\/estimate\/\?jobs=faucet,tv-mount$/);
  await listReady(page);
  await expect.poll(() => ticked(page)).toEqual(['faucet', 'tv-mount']);
});

test('the estimate link carries the list into a new tab', async ({ page, context }) => {
  await page.goto(origin);
  await box(page, 'Leaning gate').check();
  const href = await page.locator('header a[href^="/estimate/"]').first().getAttribute('href');
  const other = await context.newPage();
  await other.goto(origin + href);
  await expect.poll(() => ticked(other)).toEqual(['gate']);
});

const choices: Record<string, (index: number) => boolean> = {
  'all 18 jobs': () => true,
  'every even job': (index) => index % 2 === 0,
  'every odd job': (index) => index % 2 === 1,
  'one job': (index) => index === 5,
};
for (const [name, wants] of Object.entries(choices))
  test(`${name}: ticks shown, preview text and payload agree`, async ({ page }) => {
    await page.goto(`${origin}/estimate/`);
    const all = await page
      .locator('input[name=jobIds]')
      .evaluateAll((boxes) => boxes.map((b) => ({ id: (b as HTMLInputElement).value, label: b.nextElementSibling!.textContent!.trim() })));
    expect(all).toHaveLength(18);
    const wanted = all.filter((_, index) => wants(index));
    for (const job of wanted) await page.locator(`#job-${job.id}`).check();
    const shown = await ticked(page);
    expect(shown).toEqual(wanted.map((job) => job.id));
    expect((await submitEstimate(page)).jobIds).toEqual(shown);
    await expect(page.locator('[data-preview-list] dd').first()).toHaveText(wanted.map((job) => job.label).join(', '));
  });

// Closed issue OI-1 in docs/implementation/06-punch-list.md.
test.describe('storage blocked and the tab already named by something else', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() =>
      Object.defineProperty(window, 'sessionStorage', {
        get: () => {
          throw new DOMException('blocked', 'SecurityError');
        },
      }),
    );
    await page.goto(`${origin}/faq/`);
    await page.evaluate(() => (window.name = 'set-by-another-program'));
    await page.goto(`${origin}/?jobs=faucet`);
  });
  test.afterEach(async ({ page }) => expect(await page.evaluate(() => window.name)).toBe('set-by-another-program'));
  const toEstimate = async (page: Page) => {
    await page.locator('[data-list-action]').click();
    await expect(page).toHaveURL(/\/estimate\//);
    await listReady(page);
  };
  const back = async (page: Page) => {
    await page.goBack();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('What needs fixing?');
    await listReady(page);
  };

  test('Back keeps later edits, and the estimate payload matches them', async ({ page }) => {
    await toEstimate(page);
    await box(page, 'Leaning gate').check();
    await back(page);
    await expect.poll(() => ticked(page)).toEqual(['faucet', 'gate']);
    await box(page, 'Dripping faucet').uncheck();
    await toEstimate(page);
    const shown = await ticked(page);
    expect(shown).toEqual(['gate']);
    expect((await submitEstimate(page)).jobIds).toEqual(shown);
  });

  test('edits made after Back win on Forward, and the payload matches', async ({ page }) => {
    await toEstimate(page);
    await box(page, 'Leaning gate').check();
    await back(page);
    await box(page, 'Crooked shelf').check();
    await page.goForward();
    await expect(page).toHaveURL(/\/estimate\//);
    await listReady(page);
    await expect.poll(() => ticked(page)).toEqual(['faucet', 'shelf', 'gate']);
    expect((await submitEstimate(page)).jobIds).toEqual(['faucet', 'shelf', 'gate']);
  });

  test('a list cleared on the estimate stays empty after Back and reload', async ({ page }) => {
    await toEstimate(page);
    await box(page, 'Dripping faucet').uncheck();
    await back(page);
    await expect.poll(() => ticked(page)).toEqual([]);
    await page.reload();
    expect(await ticked(page)).toEqual([]);
  });
});

for (const [name, start, pick, unpick, wanted] of [
  ['homepage', '/?jobs=faucet', 'gate', 'faucet', ['gate']],
  ['estimate', '/estimate/?jobs=faucet,shelf', 'gate', 'shelf', ['faucet', 'gate']],
] as const)
  test(`ticks made on the ${name} before a slow page finishes loading are kept`, async ({ page }) => {
    // A script that does not arrive holds the page open after the list is on screen, as a slow connection does.
    let release = () => {};
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/held.js', async (route) => {
      await held;
      await route.fulfill({ contentType: 'text/javascript', body: '' });
    });
    await page.route(origin + start, async (route) => {
      // By number, because "localhost" can reach a different server than the browser uses.
      const response = await route.fetch({ url: `http://127.0.0.1:4501${start}` });
      await route.fulfill({ response, body: (await response.text()).replace('</main>', '<script src="/held.js"></script></main>') });
    });
    await page.goto(origin + start, { waitUntil: 'commit' });
    await page.locator(`#job-${pick}`).check();
    // The link's own ticks are not showing yet, so removing one takes two presses.
    await page.locator(`#job-${unpick}`).check();
    await page.locator(`#job-${unpick}`).press('Space');
    await expect(page.locator('[data-total]')).toBeHidden();
    release();
    await listReady(page);
    await expect.poll(() => ticked(page)).toEqual(wanted);
    expect(new URL(page.url()).searchParams.get('jobs')).toBe(wanted.join(','));
    await page.unrouteAll({ behavior: 'wait' });
    await page.reload();
    await expect.poll(() => ticked(page)).toEqual(wanted);
  });
