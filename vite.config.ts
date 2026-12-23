import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig } from 'vitest/config';
import type { Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/** PDF.js が必要に応じて読む補助ファイル（日本語の文字表・標準フォント・画像の展開）を pdfjs/ で配る */
function pdfjsAssets(): Plugin {
  const root = 'node_modules/pdfjs-dist';
  const files = ['cmaps', 'standard_fonts', 'wasm'].flatMap((dir) =>
    readdirSync(`${root}/${dir}`).filter((f) => !f.includes('quickjs')).map((f) => `${dir}/${f}`));
  return {
    name: 'pdfjs-assets',
    generateBundle() {
      for (const f of files) this.emitFile({ type: 'asset', fileName: `pdfjs/${f}`, source: readFileSync(`${root}/${f}`) });
    },
    configureServer(server) {
      server.middlewares.use('/pdfjs/', (req, res, next) => {
        const f = req.url!.slice(1);
        if (!files.includes(f)) { next(); return; }
        if (f.endsWith('.wasm')) res.setHeader('content-type', 'application/wasm');
        res.end(readFileSync(`${root}/${f}`));
      });
    },
  };
}

// base は相対パス。リポジトリ名やホスティング先が変わってもそのまま動く。
export default defineConfig({
  base: './',
  plugins: [react(), pdfjsAssets()],
  build: { chunkSizeWarningLimit: 1500 },
  test: { include: ['tests/**/*.test.ts'] },
});
