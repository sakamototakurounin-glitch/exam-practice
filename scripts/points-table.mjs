// 物理数学の「小テストの点別 期末の必要点」の PDF を作る: node scripts/points-table.mjs
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';

const OUT = 'public/pdfs/mathematical-physics/mp1b-points-table.pdf';
const GRADES = [['S', 90], ['A', 80], ['B', 70], ['C', 60]];
// x + (100 - x)y/200 + 5 >= 評定の点 を x について解き、小数は切り上げる
const need = (goal, y) => Math.ceil((200 * (goal - 5) - 100 * y) / (200 - y));

const row = (y) => `<tr${y % 10 ? '' : ' class="ten"'}><th>${y}</th>${GRADES.map(([, goal]) => `<td>${need(goal, y)}</td>`).join('')}</tr>`;
const table = (from, to) => `<table><thead><tr><th>小テスト</th>${GRADES.map(([g]) => `<th>${g}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: to - from + 1 }, (_, i) => row(from + i)).join('')}</tbody></table>`;
const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>小テストの点別 期末の必要点</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=block"><style>
@page { size: A4; margin: 13mm 13mm 11mm; }
* { box-sizing: border-box; }
body { margin: 0; color: #111; font: 11.5pt/1.6 'Noto Sans JP', sans-serif; }
h1 { margin: 0 0 8px; padding-bottom: 5px; border-bottom: 2.5px solid #111; font-size: 17pt; line-height: 1.4; }
h1 span { float: right; margin-top: 5px; font-size: 11pt; font-weight: 500; color: #555; }
p { margin: 0; }
.tables { display: flex; align-items: flex-start; gap: 5mm; margin-top: 10px; }
table { flex: 1; border-collapse: collapse; table-layout: fixed; font-size: 12pt; line-height: 1; text-align: center; font-variant-numeric: tabular-nums; }
th, td { height: 6.45mm; padding: 0; border: 1px solid #bbb; }
th:first-child { width: 30%; background: #eee; }
thead th { background: #111 !important; color: #fff; border-color: #111; } thead th:first-child { font-size: 9.5pt; }
.ten td { background: #f4f4f4; font-weight: 700; } .ten th { background: #ddd; }
</style></head><body>
<h1><span>物理数学1B　参考</span>小テストの点別 期末の必要点</h1>
<p>期末 x 点、小テスト y 点のとき、<b>評価点 ＝ x ＋ (100 − x) × y ÷ 200 ＋ 5</b></p>
<p>評定は ${GRADES.map(([g, n]) => `${g}：${n}点`).join('、')}以上。表は必要な期末の点（小数は切り上げ）。</p>
<div class="tables">${table(0, 33)}${table(34, 67)}${table(68, 100)}</div>
</body></html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  // 太さごとの普通のフォント（TrueType）をもらう。可変フォントだと PDF の中で文字が図形になる
  await page.route('**/css2?*', async (r) => r.fulfill({ response: await r.fetch({ headers: { 'user-agent': 'curl/8' } }) }));
  await page.setContent(html, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (!await page.evaluate(() => document.fonts.check("700 12pt 'Noto Sans JP'", '点'))) throw new Error('フォントを読めない');
  writeFileSync(OUT, await page.pdf({ preferCSSPageSize: true, printBackground: true }));
} finally {
  await browser.close();
}
