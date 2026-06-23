import { defineConfig } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  timeout: 60000,

  expect: {
    timeout: 10000
  },

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['html'],
    ['list']
  ],

  use: {

    baseURL: process.env.BASE_URL || 'https://reqres.in',

    extraHTTPHeaders: {
      'Content-Type': 'application/json'
    },

    trace: 'on-first-retry'
  }
});