/**
 * End-to-end tests (docs/08). Runs against the production build served by `astro preview`,
 * so CSP, minified scripts and hashed assets are tested exactly as they ship.
 */
import { defineConfig, devices } from '@playwright/test';

const PORT = 4323;

// Playwright's Firefox build cannot start on macOS 27 ("Could not find profile folder"), so it
// runs in CI (Linux) and locally only on request: PW_FIREFOX=1 npm test. See docs/08 §2.
const runFirefox = !!process.env.CI || !!process.env.PW_FIREFOX || process.platform !== 'darwin';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1280, height: 800 } },
      testIgnore: /mobile-.*\.spec\.ts/,
    },
    ...(runFirefox
      ? [
          {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'], viewport: { width: 1280, height: 800 } },
            testIgnore: /mobile-.*\.spec\.ts/,
          },
        ]
      : []),
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], viewport: { width: 1280, height: 800 } },
      testIgnore: /mobile-.*\.spec\.ts/,
    },
    { name: 'mobile', use: { ...devices['iPhone 13'] }, testMatch: /mobile-.*\.spec\.ts/ },
  ],
  webServer: {
    // build:preview allows TODO: placeholders; tests assert structure, not content.
    command: `npm run build:preview && npx astro preview --port ${PORT} --ignore-lock`,
    url: `http://localhost:${PORT}/en/`,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
