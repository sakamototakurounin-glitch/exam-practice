// 参考 PDF を作るスクリプトの共通部分: HTML を印刷して PDF にする
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

export const FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=block">';

export async function printPdf(out, html) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    // 太さごとの普通のフォント（TrueType）をもらう。可変フォントだと PDF の中で文字が図形になる
    await page.route('**/css2?*', async (r) => r.fulfill({ response: await r.fetch({ headers: { 'user-agent': 'curl/8' } }) }));
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    if (!await page.evaluate(() => document.fonts.check("700 12pt 'Noto Sans JP'", '点'))) throw new Error('フォントを読めない');
    writeFileSync(out, await page.pdf({ preferCSSPageSize: true, printBackground: true }));
  } finally {
    await browser.close();
  }
}
