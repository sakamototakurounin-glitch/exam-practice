import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:4174', trace: 'off' },
  webServer: { command: 'VITE_SAMPLES=1 npx vite build --outDir work/e2e-dist && npx vite preview --outDir work/e2e-dist --port 4174 --strictPort', url: 'http://localhost:4174', reuseExistingServer: false },
  projects: [
    { name: 'phone', use: { viewport: { width: 390, height: 844 }, hasTouch: true } },
    { name: 'ipad', use: { viewport: { width: 820, height: 1180 }, hasTouch: true } },
    { name: 'pc', use: { viewport: { width: 1280, height: 800 } } },
  ],
});
