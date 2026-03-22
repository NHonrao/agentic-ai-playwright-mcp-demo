import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env file for local development
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * Playwright configuration for the Agentic AI MCP Demo.
 * Target application: SauceDemo (https://www.saucedemo.com) — a public demo e-commerce site.
 * See https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: false,

  /* Fail the build on CI if you accidentally left test.only in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Limit parallel workers on CI */
  workers: process.env.CI ? 1 : undefined,

  /* HTML reporter — run `npm run report` to open */
  reporter: [['html'], ['list']],

  use: {
    /* Base URL for the demo e-commerce application */
    baseURL: process.env.BASE_URL ?? 'https://www.saucedemo.com',

    /* Run headed so you can watch the Agentic AI drive the browser */
    headless: false,

    /* Collect trace on first retry for debugging */
    trace: 'on-first-retry',

    /* Screenshot on failure */
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
