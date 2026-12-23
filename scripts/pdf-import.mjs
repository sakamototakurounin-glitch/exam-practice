// PDF を公開フォルダへ複製し、問題を書き起こすための材料（文字・ページ画像・問題データのひな形）を work/ に作る。
// 使い方: npm run pdf:import -- <PDF> <科目ID> <セットID>     必要: poppler-utils
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';

const [pdf, subject, id] = process.argv.slice(2);
const subjects = ['classical-mechanics', 'linear-algebra', 'calculus', 'mathematical-physics'];
if (!pdf || !subjects.includes(subject) || !/^[a-z0-9-]+$/.test(id ?? '')) {
  console.error(`使い方: npm run pdf:import -- <PDF> <${subjects.join('|')}> <セットID（半角英小文字・数字・ハイフン）>`);
  process.exit(1);
}
const file = `${subject}/${id}.pdf`;
const dest = `public/pdfs/${file}`;
if (existsSync(dest)) { console.error(`${dest} は既にあります。別のセットIDにするか、先に確認してください。`); process.exit(1); }
const work = `work/${id}`;
mkdirSync(work, { recursive: true });
execFileSync('pdftotext', ['-layout', pdf, `${work}/text.txt`]);
execFileSync('pdftoppm', ['-r', '200', '-png', pdf, `${work}/page`]);
copyFileSync(pdf, dest);
writeFileSync(`${work}/${id}.md`, `---
subject: ${subject}
category: past
year: 0
exam: 
title: 
pdf: 問題 | ${file} | 1
answers: pdf
---

# 大問1 | 分野

@解答

@途中式

@解説

`);
console.log(`PDF: ${dest}\n材料: ${work}/（text.txt・page-*.png・${id}.md）\nひな形を埋めたら src/data/sets/${subject}/${id}.md に置き、npm test を実行してください。`);
