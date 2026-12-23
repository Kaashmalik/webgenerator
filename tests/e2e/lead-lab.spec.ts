import { expect, test, type APIRequestContext, type Page } from '@playwright/test';

// The whole path on this computer with made-up people: lab website, its server route, fake CRM. See tools/lead-lab.mjs.
const port = Number(process.env['LAB_PORT'] ?? 4511);
const site = `http://localhost:${port}`;
const crm = `http://127.0.0.1:${port + 1}`;
type Lead = { siteId: string; isDemo: boolean; jobs: { id: string; label: string }[]; submission: Record<string, unknown> & { jobIds: string[] } };
const leads = async (request: APIRequestContext) => (await (await request.get(`${crm}/lab/leads`)).json()) as Lead[];
const mode = (request: APIRequestContext, is: string) => request.post(`${crm}/lab/mode?is=${is}`);
const status = (page: Page) => page.locator('#quote-form [data-status]');
const send = (page: Page) => page.locator('#quote-form button[type=submit]').click();
const fill = async (page: Page) => {
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByLabel('Or email').fill('sam@example.com');
  await page.getByLabel('ZIP code').fill('78701');
};

test.describe.configure({ mode: 'serial' });
test.beforeEach(async ({ request }) => {
  await request.delete(`${crm}/lab/leads`);
  await mode(request, 'ok');
});

test('one lead arrives with the shown jobs, the first landing and the demo tag', async ({ page, request }) => {
  const outside: string[] = [];
  page.on('request', (r) => !r.url().startsWith(`${site}/`) && !/^(data|blob):/.test(r.url()) && outside.push(r.url()));
  await page.goto(`${site}/services/doors/?utm_source=google&utm_medium=cpc&utm_campaign=doors`);
  await page.getByRole('checkbox', { name: /Sticking door/ }).check();
  await page.goto(`${site}/faq/?utm_source=later`);
  await page.goto(`${site}/estimate/`);
  await page.getByRole('checkbox', { name: /TV to mount/ }).check();
  await expect(page.getByText('MTK Codex receives this request')).toBeVisible();
  const shown = await page.locator('input[name=jobIds]:checked').evaluateAll((all) => all.map((box) => (box as HTMLInputElement).value));
  await fill(page);
  await send(page);
  await expect(status(page)).toHaveText('We have your request and will reply soon.');
  const saved = await leads(request);
  expect(saved).toHaveLength(1);
  expect(saved[0]).toMatchObject({
    siteId: 'demo-punch-list',
    isDemo: true,
    submission: { landingPage: '/services/doors/', utm: { source: 'google', medium: 'cpc', campaign: 'doors' } },
  });
  expect(saved[0]!.submission.jobIds).toEqual(shown);
  expect(saved[0]!.jobs.map((job) => job.id)).toEqual(shown);
  expect(outside).toEqual([]);
});

test('when the CRM is down the visitor is told, nothing is lost, and trying again works', async ({ page, request }) => {
  await mode(request, 'down');
  await page.goto(`${site}/estimate/?jobs=faucet`);
  await fill(page);
  await send(page);
  await expect(status(page)).toContainText('was not sent');
  await expect(page.getByLabel('Your name')).toHaveValue('Sam Example');
  expect(await leads(request)).toHaveLength(0);
  await mode(request, 'ok');
  await send(page);
  await expect(status(page)).toContainText('We have your request');
  expect(await leads(request)).toHaveLength(1);
});

test('a lost answer never makes two leads', async ({ page, request }) => {
  await mode(request, 'lost-once');
  await page.goto(`${site}/estimate/?jobs=faucet`);
  await fill(page);
  await send(page);
  await expect(status(page)).toContainText('We have your request');
  expect(await leads(request)).toHaveLength(1);
});

test('a refused lead is never shown as sent', async ({ page, request }) => {
  await mode(request, 'refuse');
  await page.goto(`${site}/estimate/?jobs=faucet`);
  await fill(page);
  await send(page);
  await expect(status(page)).toContainText('was not sent');
  expect(await leads(request)).toHaveLength(0);
});
