import type { Answer, Block, Problem, PdfPart, ProblemSet, SourcePdf } from '../data/types';

// 問題データ（.md）を ProblemSet に変換する。書き方は README を参照。
const SECTIONS = { '@解答': 'result', '@途中式': 'steps', '@解説': 'note', '@参考': 'reference' } as const;
const FIGURE = /^!\[([^\]]+)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/;
const NUMBER_KEYS = new Set(['session', 'year']);
const KEYS = new Set(['subject', 'category', 'kind', 'unit', 'exam', 'title', 'course', ...NUMBER_KEYS]);

/** 空行で段落に分ける。図の行は図になる。 */
function toBlocks(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => { if (para.length) blocks.push(para.join('\n')); para = []; };
  for (const line of lines) {
    const fig = line.trim().match(FIGURE);
    if (fig) { flush(); blocks.push({ figure: fig[2], alt: fig[1], ...(fig[3] && { caption: fig[3] }) }); }
    else if (line.trim() === '') flush();
    else para.push(line);
  }
  flush();
  return blocks;
}

/** 「5-6」「5@0-16.5」「例題3.1=5@16.5-50」をカンマで並べたもの。@ の後ろは、ページの上から何 % から何 % まで */
export function pdfParts(spec: string): PdfPart[] | undefined {
  const parts: PdfPart[] = [];
  for (const item of spec.split(',')) {
    const m = item.trim().match(/^(?:([^=]+)=)?(\d+)(?:-(\d+)|@([\d.]+)-([\d.]+))?$/);
    if (!m) return undefined;
    const [, label, first, last, top, bottom] = m, from = Number(first), to = Number(last ?? first);
    if (from < 1 || to < from || (top && !(Number(top) < Number(bottom) && Number(bottom) <= 100))) return undefined;
    for (let page = from; page <= to; page++) parts.push({ page, ...(top && { top: Number(top), bottom: Number(bottom) }), ...(label && { label }) });
  }
  return parts;
}

export function parseSet(id: string, src: string): ProblemSet {
  const fail = (line: number, message: string): never => { throw new Error(`${id}.md ${line}行目: ${message}`); };
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const end = lines.indexOf('---', 1);
  if (lines[0] !== '---' || end < 0) fail(1, '先頭の --- で囲んだ設定がない');

  const meta: Record<string, unknown> = {};
  const sources: SourcePdf[] = [];
  let important: string[] = [];
  let source: Answer['source'] = 'pdf';
  lines.slice(1, end).forEach((line, i) => {
    if (!line.trim()) return;
    const [, key = '', value = ''] = line.match(/^(\w+):\s*(.+)$/) ?? fail(i + 2, '「項目: 値」の形ではない');
    if (key === 'pdf') {
      const [label, file, spec] = value.split('|').map((s) => s.trim());
      const parts = spec ? pdfParts(spec) ?? fail(i + 2, `ページの書き方が違います: ${spec}`) : undefined;
      sources.push({ label, file, ...(parts && { page: parts[0].page, parts }) });
    } else if (key === 'answers') source = value === 'pdf' || value === 'supplement' ? value : fail(i + 2, 'answers は pdf か supplement');
    else if (key === 'important') important = value.trim().split(/\s+/);
    else if (key === 'sample') meta.sample = value === 'true';
    else if (KEYS.has(key)) meta[key] = NUMBER_KEYS.has(key) ? Number(value) : value;
    else fail(i + 2, `知らない項目 ${key}`);
  });

  const problems: Problem[] = [];
  const stack: Problem[] = [];
  let preface: Block[] = [];
  let buffer: string[] = [];
  let referenceTitle = '';
  let section: 'body' | 'result' | 'steps' | 'note' | 'reference' = 'body';
  const flush = () => {
    const blocks = toBlocks(buffer);
    buffer = [];
    const p = stack.at(-1);
    if (!p) { preface = blocks; return; }
    if (section === 'body') p.body = blocks;
    else if (section === 'reference') p.reference = { title: referenceTitle, body: blocks };
    else p.answer = { ...(p.answer ?? { source }), [section]: blocks };
  };

  lines.forEach((line, i) => {
    if (i <= end) return;
    const head = line.match(/^(#{1,3})\s+(.*?)(?:\s*\{#([a-z0-9-]+)\})?$/);
    if (head) {
      flush();
      const depth = head[1].length;
      if (depth > stack.length + 1) fail(i + 1, '見出しの段が飛んでいる');
      stack.length = depth - 1;
      const parent = stack.at(-1);
      const siblings = parent ? (parent.parts ??= []) : problems;
      const [label, topic, info] = head[2].split('|').map((s) => s.trim());
      const p: Problem = { id: head[3] ?? `${parent ? `${parent.id}-` : 'q'}${siblings.length + 1}`, label, ...(topic && { topic }), ...(info && { info }), body: [] };
      siblings.push(p);
      stack.push(p);
      section = 'body';
    } else if (line.startsWith('@')) {
      const [mark, ...title] = line.trim().split(' ');
      const next = SECTIONS[mark as keyof typeof SECTIONS] ?? fail(i + 1, `知らない印 ${line}`);
      if ((next === 'reference') !== title.length > 0) fail(i + 1, '見出しを付けるのは @参考 だけ（必須）');
      if (!stack.length) fail(i + 1, '問題の見出しより前に解答がある');
      flush();
      section = next;
      if (next === 'reference') referenceTitle = title.join(' ');
    } else buffer.push(line);
  });
  flush();

  for (const x of important) if (!problems.some((p) => p.id === x)) fail(1, `important の ${x} という大問はない`);
  if (meta.category === 'exercise') for (const p of problems) p.stars = important.includes(p.id) ? 2 : 1;
  else if (important.length) fail(1, 'important は演習だけに付ける');

  return { ...meta, id, ...(sources.length && { sources }), ...(preface.length && { preface }), problems } as unknown as ProblemSet;
}
