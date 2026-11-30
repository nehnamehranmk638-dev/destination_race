import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './test',
  testMatch: 'playwright.spec.js',
  use: {
    baseURL: 'http://localhost:8080',
    channel: 'chrome',
    headless: true,
    viewport: { width: 1280, height: 960 },
    screenshot: 'on'
  }
});
