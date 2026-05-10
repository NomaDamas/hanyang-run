import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './',
  testMatch: '**/*.spec.ts',
  timeout: 30_000,
  use: {
    baseURL: 'http://localhost:3000',
    screenshot: 'on',
  },
  webServer: undefined, // 이미 실행 중인 서버 사용
});
