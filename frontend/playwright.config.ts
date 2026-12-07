import { defineConfig, devices } from '@playwright/test';

// 前端端口来自仓库根目录 .env（FRONTEND_PORT），默认 8666
const frontendPort = process.env.FRONTEND_PORT || process.env.VITE_DEV_PORT || '8666';
const frontendUrl = process.env.E2E_BASE_URL || `http://localhost:${frontendPort}`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1,
  reporter: process.env.CI ? 'github' : 'list',
  timeout: 30000,
  expect: { timeout: 10000 },

  use: {
    baseURL: frontendUrl,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],

  webServer: process.env.CI
    ? {
        command: 'npm run dev',
        url: frontendUrl,
        reuseExistingServer: !process.env.CI,
        timeout: 60000,
      }
    : undefined,
});
