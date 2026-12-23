// PDF のページから図を切り出す。位置と大きさはページに対する割合（%、左上が原点）。線画（ベクトル）の図も取り出せる。
// 使い方: npm run pdf:figure -- <科目ID>/<セットID>.pdf <ページ> <左%> <上%> <幅%> <高さ%> <図の名前>
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [file, ...rest] = process.argv.slice(2);
const [page, left, top, width, height] = rest.slice(0, 5).map(Number);
const name = rest[5];
const bad = [page, left, top, width, height].some((n) => !Number.isFinite(n) || n < 0) || page < 1 || !width || !height || left + width > 100 || top + height > 100;
if (!file?.endsWith('.pdf') || bad || !/^[a-z0-9-]+$/.test(name ?? '')) {
  console.error('使い方: npm run pdf:figure -- <科目ID>/<セットID>.pdf <ページ> <左%> <上%> <幅%> <高さ%> <図の名前>');
  process.exit(1);
}
const DPI = 220;
const pdf = `public/pdfs/${file}`;
const info = execFileSync('pdfinfo', ['-f', String(page), '-l', String(page), pdf], { encoding: 'utf8' });
let [, w, h] = info.match(/size:\s+([\d.]+) x ([\d.]+)/).map(Number);
if (Number(info.match(/rot:\s+(\d+)/)?.[1] ?? 0) % 180 === 90) [w, h] = [h, w];
const px = (pt, percent) => String(Math.round((pt / 72) * DPI * (percent / 100)));
const out = `${file.replace(/\.pdf$/, '')}-${name}`;
mkdirSync(dirname(`public/figures/${out}`), { recursive: true });
execFileSync('pdftoppm', ['-r', String(DPI), '-f', String(page), '-l', String(page), '-x', px(w, left), '-y', px(h, top), '-W', px(w, width), '-H', px(h, height), '-singlefile', '-png', pdf, `public/figures/${out}`]);
console.log(`![図の説明](${out}.png)`);
