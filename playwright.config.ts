import { defineConfig, devices } from '@playwright/test';

// Cargar variables de entorno desde .env
import 'dotenv/config';

const isDebug = !!process.env.DEBUG;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],
  use: {
    baseURL: 'https://pokeapi.co',
    trace: isDebug ? 'on' : 'on-first-retry',
    video: isDebug ? 'on' : 'retain-on-failure',
    screenshot: isDebug ? 'on' : 'only-on-failure',
  },
  projects: [
    { name: 'api', testMatch: /.*api.*\.spec\.ts/ },
    { name: 'web', testMatch: /.*web.*\.spec\.ts/, use: { ...devices['Desktop Chrome'] } },
  ],
  timeout: 60000,
  expect: { timeout: 10000 },
});
