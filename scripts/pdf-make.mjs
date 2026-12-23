// 問題データから、読みやすい A4 の PDF（問題・解答）を作り、.md の pdf: 行を書き換える。
// 使い方: npm run pdf:make -- calc2-en01 mp1b-w01 …（同じ授業回の宿題と小テストは1つの PDF にまとまる）
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { chromium } from '@playwright/test';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { createElement as h, Fragment } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

// 本文の大きさ。小さくするとページが減るときだけ、次の大きさにする
const SIZES = [12.5, 12, 11.5];
const CSS = `
@page { size: A4; margin: 15mm 15mm 17mm; @bottom-center { content: counter(page) " / " counter(pages); font: 9pt 'Noto Sans JP'; color: #666; } }
* { box-sizing: border-box; }
body { margin: 0; color: #111; font: ${SIZES[0]}pt/1.75 'Noto Sans JP', sans-serif; }
h1, h2, h3, h4, p { margin: 0; }
h1 { padding-bottom: 5px; border-bottom: 2.5px solid #111; font-size: 1.36em; line-height: 1.4; }
h1 span { float: right; margin-top: 5px; font-size: .65em; font-weight: 500; color: #555; }
h2 { margin-top: 16px; padding: 2px 10px; background: #eee; font-size: 1.04em; }
h3 { font-size: 1.0em; } h3 span { margin-left: 12px; font-size: 0.84em; font-weight: 400; color: #555; }
h1, h2, h3, h4 { break-after: avoid; }
.kind + .kind { break-before: page; }
.preface { margin-top: 10px; }
.problem { margin-top: 16px; }
.problems .problem, .problems .part { break-inside: avoid; }
.problems .long { break-inside: auto; }
.answers .problem + .problem { padding-top: 12px; border-top: 1px solid #ccc; }
.para { white-space: pre-line; text-wrap: pretty; } .para + .para { margin-top: 5px; }
.para > h4 { display: inline; margin-right: 12px; font-size: 0.84em; } .para > h4.n { font-size: 1.0em; }
.parts { display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 40px; margin-top: 6px; }
.part { display: flex; align-items: baseline; gap: 10px; max-width: 100%; } .part > b { flex: none; } .part > div { min-width: 0; }
.part .tex-display .katex-display { text-align: left; }
section > h4 { font-size: .84em; } .entry { margin-top: 7px; } .entry section + section { margin-top: 4px; }
.ref { margin-top: 8px; padding: 6px 12px; border: 1px solid #bbb; border-radius: 6px; font-size: 0.92em; }
figure { margin: 8px 0; text-align: center; break-inside: avoid; } figure img { max-width: 80%; max-height: 90mm; } figcaption { font-size: 0.8em; color: #555; }
.tex-display { display: block; padding: 3px 0; white-space: normal; break-inside: avoid; } .tex-display .katex-display { margin: 0; }
.tex-inline.short { white-space: nowrap; } .tex-inline .base { margin-block: 2px; } .katex { font-size: 1.15em; } .katex .cjk_fallback { font-family: 'Noto Sans JP'; font-size: .87em; }
`;
const ANSWER = [['result', '解答'], ['steps', '途中式'], ['note', '解説']];

const ids = process.argv.slice(2);
if (!ids.length) throw new Error('セットの ID（.md のファイル名）を並べてください');
const vite = await createServer({ server: { port: 4199 }, logLevel: 'error' });
await vite.listen();
const browser = await chromium.launch();
try {
  const load = (path) => vite.ssrLoadModule(path);
  const [{ Blocks, Text }, { allSets }, { lessonOf, lessonTitle, subOf }] = await Promise.all([load('/src/components/RichText.tsx'), load('/src/data/index.ts'), load('/src/lib/problems.ts')]);

  const Head = ({ p }) => h('h3', null, h(Text, { src: p.label }), p.topic && h('span', null, h(Text, { src: p.topic })), p.info && h('span', null, p.info));
  const Body = ({ p }) => h(Fragment, null,
    h(Blocks, { blocks: p.body }),
    p.reference && h('div', { className: 'ref' }, h('b', null, h(Text, { src: p.reference.title })), h(Blocks, { blocks: p.reference.body })),
    p.parts && h('div', { className: 'parts' }, p.parts.map((c) => h('div', { key: c.id, className: 'part' }, h('b', null, c.label), h('div', null, h(Body, { p: c }))))));
  const entries = (p, label = '') => [...(p.answer ? [{ label, answer: p.answer }] : []), ...(p.parts ?? []).flatMap((c) => entries(c, `${label} ${c.label}`.trim()))];
  const Answers = ({ p }) => entries(p).map(({ label, answer }, i) => h('div', { key: i, className: 'entry' },
    ANSWER.filter(([k]) => answer[k]?.length).map(([k, title], j) => h('section', { key: k },
      h(Blocks, { blocks: answer[k], lead: h(Fragment, null, j === 0 && label && h('h4', { className: 'n' }, label), h('h4', null, title)) })))));

  const lessons = new Map(ids.map((id) => {
    const set = allSets.find((s) => s.id === id);
    if (!set) throw new Error(`${id} がない`);
    const lesson = lessonOf(set, allSets);
    return [lesson[0].id, lesson];
  }));
  const make = async ([first, lesson], label) => {
    const answers = label === '解答', { subject, course } = lesson[0], merged = lesson.length > 1;
    const title = lessonTitle(lesson);
    const file = `${subject}/${merged ? first.replace(/-[a-z]+(\d+)$/, '-$1') : first}-${answers ? 'answers' : 'problems'}.pdf`;
    const html = renderToStaticMarkup(h(Fragment, null,
      h('h1', null, h('span', null, `${course}　${label}`), title),
      lesson.map((s) => h('div', { key: s.id, className: `kind ${answers ? 'answers' : 'problems'}` },
        merged && h('h2', null, subOf(s)),
        !answers && s.preface && h('div', { className: 'preface' }, h(Blocks, { blocks: s.preface })),
        s.problems.map((p) => h('div', { key: p.id, className: 'problem' }, h(Head, { p }), answers ? h(Answers, { p }) : h(Body, { p })))))));
    const page = await browser.newPage({ viewport: { width: 680, height: 960 } }); // A4 から左右の余白を除いた幅
    // 太さごとの普通のフォント（TrueType）をもらう。可変フォントだと PDF の中で文字が図形になる
    await page.route('**/css2?*', async (r) => r.fulfill({ response: await r.fetch({ headers: { 'user-agent': 'curl/8' } }) }));
    // フォントを読めるよう、開発サーバーと同じ場所のページとして開く
    await page.route('**/pdf-make.html', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: `<!doctype html><html lang="ja"><head><title>${course} ${title} ${label}</title>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=block">
      <link rel="stylesheet" href="node_modules/katex/dist/katex.min.css"><style>${CSS}</style></head><body>${html}</body></html>` }));
    await page.goto('http://localhost:4199/pdf-make.html', { waitUntil: 'networkidle' });
    const count = async (data) => (await getDocument({ data: new Uint8Array(data), verbosity: 0 }).promise).numPages;
    let pdf, total = Infinity, used;
    const layout = async (size) => {
      const problems = await page.evaluate(async (size) => {
        await document.fonts.ready;
        document.body.style.fontSize = `${size}pt`;
        // 1ページに収まらない大問は途中で改ページしてよい。見出しと中身が分かれないよう、短いまとまりの中では改ページしない
        for (const e of document.querySelectorAll('.problems .problem')) e.classList.toggle('long', e.offsetHeight > 900);
        for (const e of document.querySelectorAll('.answers section')) e.style.breakInside = e.offsetHeight < 330 ? 'avoid' : '';
        // はみ出す数式は縮める
        for (const e of document.querySelectorAll('.tex-display')) {
          e.style.fontSize = '';
          const w = [...e.querySelector('.katex-html').children].reduce((n, b) => n + b.getBoundingClientRect().width, 0);
          if (w > e.clientWidth) e.style.fontSize = `${e.clientWidth / w - 0.005}em`;
        }
        const wide = [...document.querySelectorAll('.para, .tex-display')].filter((e) => e.scrollWidth > e.clientWidth + 2).map((e) => e.textContent.slice(0, 40));
        const broken = [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src);
        return [...wide.map((x) => `はみ出し: ${x}`), ...broken.map((x) => `図がない: ${x}`), ...[...document.fonts].filter((f) => f.status === 'error').map((f) => `フォントを読めない: ${f.family}`), ...(document.fonts.check("12pt 'Noto Sans JP'", '問') ? [] : ['本文のフォントを読めない'])];
      }, size);
      if (problems.length) throw new Error(`${file}\n${problems.join('\n')}`);
      return page.pdf({ preferCSSPageSize: true, printBackground: true });
    };
    for (const size of SIZES) {
      const data = await layout(size), n = await count(data);
      if (n < total) [pdf, total, used] = [data, n, size];
    }
    await layout(used);
    writeFileSync(`public/pdfs/${file}`, pdf);

    // まとめた回は、宿題・小テストがそれぞれ何ページあるかを、1つずつ組んで数える（種別ごとに改ページしている）
    const counts = [];
    for (let i = 0; i < lesson.length; i++) {
      await page.evaluate((i) => {
        document.querySelector('h1').hidden = i > 0;
        document.querySelectorAll('.kind').forEach((e, k) => { e.hidden = k !== i; });
      }, i);
      counts.push(await count(await page.pdf({ preferCSSPageSize: true })));
    }
    await page.close();
    if (counts.reduce((a, b) => a + b) !== total) throw new Error(`${file}: ページ数が合わない（${counts} / ${total}）`);
    lesson.forEach((s, i) => {
      const from = counts.slice(0, i).reduce((a, b) => a + b, 1), to = from + counts[i] - 1;
      const path = `src/data/sets/${subject}/${s.id}.md`, old = readFileSync(path, 'utf8');
      const next = old.replace(new RegExp(`^pdf: ${label} \\|.*$`, 'm'), `pdf: ${label} | ${file} | ${from === to ? from : `${from}-${to}`}`);
      if (!next.includes(`| ${file} |`)) throw new Error(`${basename(path)} に「pdf: ${label}」の行がない`);
      writeFileSync(path, next);
    });
    console.log(file, total, 'ページ', used, 'pt');
  };
  const jobs = [...lessons].flatMap((l) => [[l, '問題'], [l, '解答']]);
  await Promise.all([1, 2, 3, 4].map(async () => { for (let j = jobs.shift(); j; j = jobs.shift()) await make(...j); }));
} finally {
  await browser.close();
  await vite.close();
}
