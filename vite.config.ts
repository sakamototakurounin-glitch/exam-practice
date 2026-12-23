import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// base は相対パス。リポジトリ名やホスティング先が変わってもそのまま動く。
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1500 },
  test: { include: ['tests/**/*.test.ts'] },
});
