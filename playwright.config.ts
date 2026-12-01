import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env.config';

/**
 * See https://playwright.dev/docs/test-configuration.
 * Settings the teacher used in class (testDir, fullyParallel, timeout, workers,
 * headless, trace, three browser projects) are kept; the rest adds reporting.
 */
export default defineConfig({
  testDir: './tests',

  /* Run tests in files in parallel */
  fullyParallel: true,
  timeout: ENV.testTimeout,
  workers: ENV.workers,

  /* Fail the build on CI if test.only was left in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry failed tests (lecture: Retries). */
  retries: ENV.retries,

  expect: { timeout: ENV.expectTimeout },

  /* Reporters (lecture: Reporters). The JSON file feeds utils/update-excel.js */
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
  ],

  /* Screenshots, videos and traces of failures go to reports/test-output */
  outputDir: 'reports/test-output',

  use: {
    baseURL: ENV.baseURL,
    headless: true,
    actionTimeout: ENV.actionTimeout,
    navigationTimeout: ENV.navigationTimeout,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
