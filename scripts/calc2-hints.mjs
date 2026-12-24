// 「微分積分学2 後期試験の問題のヒント」の PDF を作る: node scripts/calc2-hints.mjs
import { FONT, printPdf } from './print-pdf.mjs';

// 配布されたプリントの文のとおり
const HINTS = [
  '級数の収束判定',
  '級数の収束半径',
  '多変数関数の連続性の判定',
  '偏微分計算',
  '極値問題',
  '条件付き極値問題',
  '重積分計算（長方形，単純閉領域）',
  '変数変換，広義積分',
  '重積分の応用問題（順序交換）',
];
await printPdf('public/pdfs/calculus/calc2-hints.pdf', `<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>微分積分学2 後期試験の問題のヒント</title>
${FONT}<style>
@page { size: A4; margin: 18mm 16mm; }
body { margin: 0; color: #111; font: 18pt/1.5 'Noto Sans JP', sans-serif; }
h1 { margin: 0 0 10mm; padding-bottom: 6px; border-bottom: 2.5px solid #111; font-size: 21pt; line-height: 1.4; }
p { display: flex; align-items: center; gap: 7mm; margin: 0 0 8.5mm; }
b { flex: none; width: 13mm; border: 1.5px solid #111; text-align: center; font-weight: 500; }
</style></head><body><h1>微分積分学2 後期試験の問題のヒント</h1>${HINTS.map((t, i) => `<p><b>${i + 1}</b>${t}</p>`).join('')}</body></html>`);
