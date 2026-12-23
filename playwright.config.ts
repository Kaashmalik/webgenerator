import { availableParallelism } from 'node:os';
import { defineConfig } from '@playwright/test';

const ci = Boolean(process.env['CI']);
/** PW_BROWSER=chrome (default here), msedge, firefox or webkit. The last two must be installed first. */
const browser = process.env['PW_BROWSER'] ?? (ci ? 'chromium' : 'chrome');
// Every test server listens on 127.0.0.1. Firefox would sometimes try "localhost" as ::1 first and report a refused connection.
const engines = {
  firefox: { browserName: 'firefox', launchOptions: { firefoxUserPrefs: { 'network.dns.disableIPv6': true } } },
  webkit: { browserName: 'webkit' },
  chromium: {},
} as const;
const engine = browser in engines ? engines[browser as keyof typeof engines] : { channel: browser };
const server = (app: string, port: number) => ({
  command: `corepack pnpm --filter ${app} exec astro preview --host 127.0.0.1 --port ${port}`,
  url: `http://127.0.0.1:${port}/`,
  reuseExistingServer: !ci,
  timeout: 30_000,
});

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  // Each worker is a whole browser. With more than half the cores in use, tests fail from waiting, not from bugs.
  workers: ci ? 2 : Math.max(1, Math.min(browser === 'firefox' ? 3 : 6, Math.floor(availableParallelism() / 2))),
  forbidOnly: ci,
  timeout: 45_000,
  reporter: [['list']],
  use: { ...engine, trace: 'retain-on-failure' },
  webServer: [
    server('demo-punch-list', 4501),
    server('demo-dusk', 4502),
    { command: 'node tools/site.mjs preview demo-appliance --port 4503', url: 'http://127.0.0.1:4503/', reuseExistingServer: !ci, timeout: 30_000 },
    { command: 'node tools/lead-lab.mjs', url: `http://127.0.0.1:${process.env['LAB_PORT'] ?? 4511}/`, reuseExistingServer: !ci, timeout: 30_000 },
  ],
});
