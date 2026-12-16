import { defineConfig, devices } from '@playwright/test';

// Visual regression harness: builds and serves the production output (not
// the dev server) so screenshots reflect what actually ships.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  reporter: [['html', { open: 'never' }]],
  use: {
    baseURL: 'http://localhost:4329',
    trace: 'on-first-retry',
  },
  webServer: {
    // --ignore-lock: `astro preview` normally allows one instance and records
    // it in a lock file. A run that wasn't shut down cleanly leaves a stale
    // lock, and the next preview would then exit instead of serving.
    command: 'npm run build && npx astro preview --ignore-lock --port 4329',
    // Placeholder code so the tested build includes analytics. count.js
    // ignores localhost, so nothing is sent unless a test opts in.
    env: { PUBLIC_GOATCOUNTER_CODE: 'e2e-test' },
    url: 'http://localhost:4329',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
