import { expect, test, type Page } from '@playwright/test';

const origin = 'http://localhost:4501';
const team = ['daniel-mercer', 'maya-torres', 'owen-blake', 'priya-nair', 'marcus-reed', 'elena-rossi'];
const areas = ['frisco', 'plano', 'mckinney', 'garland', 'mansfield', 'fort-worth'];
const listed = (page: Page) => page.locator('input[name=jobIds]:checked').evaluateAll((all) => all.map((el) => (el as HTMLInputElement).value));

test('team: the filter works by keyboard and finds everyone who does a kind of job', async ({ page }) => {
  await page.goto(`${origin}/team/`);
  const shown = page.locator('[data-filtered] > li:visible');
  await expect(shown).toHaveCount(6);
  await expect(page.getByRole('status')).toHaveText('6 people');
  await page.getByRole('radio', { name: 'All', exact: true }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: 'Drywall and painting' })).toBeChecked();
  await expect(shown.locator('h3')).toHaveText(['Maya Torres', 'Elena Rossi']);
});

test('every profile shows both photos and links to its services', async ({ page }) => {
  for (const id of team) {
    await page.goto(`${origin}/team/${id}/`);
    await expect(page.getByText('Tally Home Repair is a made-up business').first()).toBeVisible();
    const photos = page.locator('main img');
    for (const photo of [photos.first(), photos.nth(1)]) {
      await photo.scrollIntoViewIfNeeded();
      await expect.poll(() => photo.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    }
    expect(await page.locator('main a[href^="/services/"]').count(), id).toBeGreaterThan(2);
    await expect(page.locator('main')).not.toContainText(/years of experience|licensed and insured|background check/i);
  }
});

test('a service page names its expert, and the profile hands a job to the quote', async ({ page }) => {
  await page.goto(`${origin}/services/fence-repair/`);
  await page.getByRole('link', { name: 'See how Marcus works' }).click();
  await expect(page).toHaveURL(`${origin}/team/marcus-reed/`);
  await page.locator('#job-gate').check();
  await page.locator('[data-list-action]').click();
  await expect(page).toHaveURL(/\/estimate\//);
  await expect(page.locator('#job-gate')).toBeChecked();
});

test('reading team, area, job and blog pages adds nothing to the list', async ({ page }) => {
  const paths = [
    ...team.map((id) => `team/${id}`),
    ...areas.map((id) => `service-areas/${id}`),
    ...['fence-repair', 'deck-boards', 'toilets', 'beds-and-wardrobes', 'locks-and-handles'].map((id) => `services/${id}`),
    'blog/stop-a-running-toilet',
  ];
  for (const path of paths) {
    await page.goto(`${origin}/${path}/`);
    expect(await listed(page), path).toEqual([]);
  }
  await page.goto(`${origin}/estimate/`);
  await expect(page.locator('[data-total]')).toBeVisible();
  expect(await listed(page)).toEqual([]);
});

test('a job with no tick box can be described and previewed on its own', async ({ page }) => {
  await page.goto(`${origin}/services/toilets/`);
  await expect(page.locator('main')).toContainText('Texas treats toilet and faucet repairs done for pay as plumbing');
  await page.locator('[data-write-in]').getByRole('link').click();
  await expect(page).toHaveURL(/\/estimate\//);
  await page.evaluate(() =>
    document.addEventListener('quote:preview', (event) => ((window as unknown as { sent: unknown }).sent = (event as CustomEvent).detail)),
  );
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Or email').fill('sam@example.com');
  await page.getByLabel('ZIP code').fill('78701');
  await page.getByLabel('Anything else?').fill('Toilet runs all night');
  await page.locator('#quote-form button[type=submit]').click();
  await expect(page.locator('#quote-form [data-status]')).toContainText('nothing was sent');
  const sent = await page.evaluate(() => (window as unknown as { sent: { jobIds: string[]; message: string } }).sent);
  expect(sent.jobIds).toEqual([]);
  expect(sent.message).toBe('Toilet runs all night');
});

test('each city page is its own, says visits are confirmed first and carries a job to the quote', async ({ page }) => {
  const texts: string[] = [];
  for (const id of areas) {
    await page.goto(`${origin}/service-areas/${id}/`);
    await expect(page.locator('[data-coverage-note]')).toContainText('We confirm the visit before you book');
    const own = await page.locator('main h1, main section:not(.bg-accent) h2 ~ p, main li h3 + p').allTextContents();
    for (const text of own.filter((item) => item.length > 40)) {
      expect(texts, `${id} repeats: ${text}`).not.toContain(text);
      texts.push(text);
    }
  }
  await page.locator('#job-sliding-window').check();
  await page.locator('[data-list-action]').click();
  await expect(page.locator('#job-sliding-window')).toBeChecked();
});

test('blog: search, topics, author, services and the quote button', async ({ page }) => {
  await page.goto(`${origin}/blog/`);
  const shown = page.locator('[data-filtered] > li:visible');
  await expect(shown).toHaveCount(12);
  await page.locator('[data-filter] label', { hasText: 'Texas weather' }).click();
  await expect(shown).toHaveCount(4);
  await page.getByRole('searchbox').fill('freeze');
  await expect(shown).toHaveCount(1);
  await page.locator('[data-filter] label', { hasText: 'All' }).click();
  await page.getByRole('searchbox').fill('');
  const posts = await shown.locator('h3 a').evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
  for (const post of posts) {
    await page.goto(post);
    await expect(page.locator('[data-byline]')).toContainText('December 23, 2026');
    expect(await page.locator('main a[href^="/services/"]').count(), post).toBeGreaterThan(0);
    await expect(page.locator('main a[href="/estimate/"]').last()).toBeVisible();
  }
});

for (const [post, photo] of [
  ['stop-a-running-toilet', 'blog-toilet-tank'],
  ['fix-a-loose-handrail', 'blog-handrail'],
  ['find-a-wall-stud', 'blog-stud-finder'],
  ['why-doors-stick-in-clay-soil', 'blog-sticking-door'],
])
  test(`${post} shows its own photo`, async ({ page }) => {
    await page.goto(`${origin}/blog/${post}/`);
    const image = page.locator('article img').first();
    await expect.poll(() => image.evaluate((el: HTMLImageElement) => (el.complete && el.naturalWidth ? el.currentSrc : ''))).toContain(photo);
  });

test('the feed lists every post', async ({ request }) => {
  const feed = await (await request.get(`${origin}/blog/rss.xml`)).text();
  expect(feed.match(/<item>/g)).toHaveLength(12);
});
