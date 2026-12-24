import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import katex from 'katex';
import { describe, expect, it } from 'vitest';
import { formulas } from '../src/data';
import { subjects } from '../src/data/subjects';
import { EXERCISE_KINDS, type Block, type Problem } from '../src/data/types';
import { keepTogether, parseNote, type NoteBlock } from '../src/lib/note';
import { parseSet } from '../src/lib/parse';
import { splitFormula, TEX_MACROS, tokenize } from '../src/lib/richtext';

const files = (dir: string) => readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((f) => f.endsWith('.md')).map((f) => `${dir}/${f}`);
const paths = [...files('src/data/sets'), ...files('src/data/samples')];
const sets = paths.map((path) => ({ path, set: parseSet(basename(path, '.md'), readFileSync(path, 'utf8')) }));
const checkTex = (tex: string) => katex.renderToString(tex, { throwOnError: true, strict: 'ignore', macros: TEX_MACROS });

function checkText(src: string, where: string) {
  expect(typeof src === 'string' && src.trim() !== '', `${where}: 空の文章`).toBe(true);
  for (const t of tokenize(src)) {
    if (t.type === 'inline' || t.type === 'display') expect(() => checkTex(t.value), `${where}: ${t.value}`).not.toThrow();
    if (t.type === 'bold') checkText(t.value, where);
    // 数式や印の閉じ忘れは、ただの文字として残るので検出できる
    if (t.type === 'text') expect(t.value, `${where}: $ または [[ の閉じ忘れ`).not.toMatch(/\$|\[\[|\]\]|\\[a-zA-Z]|!\[/);
  }
}
function checkBlocks(blocks: Block[] | undefined, where: string) {
  for (const b of blocks ?? []) {
    if (typeof b === 'string') { checkText(b, where); continue; }
    expect(existsSync(`public/figures/${b.figure}`), `${where}: 図がない ${b.figure}`).toBe(true);
    expect(b.alt, `${where}: 図の説明がない`).toBeTruthy();
  }
}

describe('問題データ', () => {
  it('セットIDが重複していない', () => {
    const ids = sets.map((s) => s.set.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(sets)('$path', ({ path, set }) => {
    expect(set.id).toMatch(/^[a-z0-9-]+$/);
    expect(subjects.map((s) => s.id)).toContain(set.subject);
    if (path.startsWith('src/data/sets/')) {
      expect(basename(dirname(path)), '科目フォルダ').toBe(set.subject);
      expect(set.sample, 'サンプルは samples/ に置く').toBeFalsy();
    } else expect(set.sample).toBe(true);
    expect(set.title).toBeTruthy();
    expect(['past', 'exercise']).toContain(set.category);
    if (set.category === 'past') {
      if (set.year !== undefined) expect(set.year).toBeGreaterThan(1900);
      expect(set.exam).toBeTruthy();
    } else {
      expect(EXERCISE_KINDS).toContain(set.kind);
      expect(set.course ?? set.sample, 'course（資料名）').toBeTruthy();
    }
    for (const s of set.sources ?? []) {
      expect(existsSync(`public/pdfs/${s.file}`), `PDFがない ${s.file}`).toBe(true);
      expect(s.page === undefined || s.page >= 1, `ページ番号 ${s.label}`).toBe(true);
    }
    checkBlocks(set.preface, '前文');

    const seen = new Set<string>();
    const visit = (p: Problem) => {
      expect(p.id).toMatch(/^[a-z0-9-]+$/);
      expect(seen.has(p.id), `IDの重複 ${p.id}`).toBe(false);
      seen.add(p.id);
      expect(p.label).toBeTruthy();
      expect(Array.isArray(p.body)).toBe(true);
      expect(p.body.length + (p.parts?.length ?? 0), `${p.id}: 問題文がない`).toBeGreaterThan(0);
      checkBlocks(p.body, p.id);
      if (p.reference) {
        expect(p.reference.body.length, `${p.id}: 参考が空`).toBeGreaterThan(0);
        checkText(p.reference.title, `${p.id} の参考`);
        checkBlocks(p.reference.body, `${p.id} の参考`);
      }
      if (p.answer) {
        const { source, result, steps, note } = p.answer;
        expect(['pdf', 'supplement']).toContain(source);
        expect((result?.length ?? 0) + (steps?.length ?? 0) + (note?.length ?? 0), `${p.id}: 解答が空`).toBeGreaterThan(0);
        [result, steps, note].forEach((b) => checkBlocks(b, `${p.id} の解答`));
      }
      p.parts?.forEach(visit);
    };
    expect(set.problems.length).toBeGreaterThan(0);
    set.problems.forEach(visit);
  });
});

describe('公式データ', () => {
  it.each(subjects)('$name', ({ id }) => {
    expect(formulas[id].length).toBeGreaterThan(0);
    for (const u of formulas[id]) {
      const names = u.formulas.map((f) => f.name);
      expect(new Set(names).size).toBe(names.length);
      for (const f of u.formulas) {
        for (const t of splitFormula(f.tex)) expect(() => checkTex(t), `${f.name}: ${t}`).not.toThrow();
        expect(f.vars.length, f.name).toBeGreaterThan(0);
        expect(new Set(f.vars.map((v) => v[0])).size, f.name).toBe(f.vars.length);
        for (const [symbol, meaning] of f.vars) { expect(() => checkTex(symbol), f.name).not.toThrow(); checkText(meaning, f.name); }
        checkText(f.condition, f.name);
      }
    }
  });
});

it('問題のPDFに解答が、解答のPDFに問題が混ざらない', () => {
  const used = sets.filter(({ path }) => !path.includes('samples')).flatMap(({ set: s }) => (s.sources ?? []).flatMap(({ file, label, parts }) => {
    expect(parts, `${s.id} ${label}: 表示するページがない`).toBeTruthy();
    return parts!.map(({ page, top = 0, bottom = 100 }) => ({ where: `${s.id} ${label} ${page}ページ`, label, file, page, top, bottom }));
  }));
  for (const q of used.filter((u) => u.label === '問題')) for (const a of used.filter((u) => u.label === '解答')) {
    const mixed = q.file === a.file && q.page === a.page && q.top < a.bottom && a.top < q.bottom;
    expect(mixed, `${q.where} と ${a.where} が重なる`).toBe(false);
  }
});

it('PDFはページの切り抜きを使わず、実際にあるページだけを指す', async () => {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const pages = new Map<string, number>();
  for (const { path, set } of sets) if (!path.includes('samples')) for (const { file, parts } of set.sources ?? []) {
    if (!pages.has(file)) pages.set(file, (await getDocument({ data: new Uint8Array(readFileSync(`public/pdfs/${file}`)), verbosity: 0 }).promise).numPages);
    for (const p of parts ?? []) {
      expect(p.top, `${set.id}: 切り抜き`).toBeUndefined();
      expect(p.page, `${set.id}: ${file}`).toBeLessThanOrEqual(pages.get(file)!);
    }
  }
});

it('期末の必要点の表は、評価点の式と合い、1点でも低いと評定に届かない', async () => {
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const pdf = await getDocument({ data: new Uint8Array(readFileSync('public/pdfs/mathematical-physics/mp1b-points-table.pdf')), verbosity: 0 }).promise;
  expect(pdf.numPages).toBe(1);
  const { items } = await (await pdf.getPage(1)).getTextContent();
  const text = items.map((i) => ('str' in i ? i.str : '')).join(' ');
  const rows = text.split(/テスト\s+S\s+A\s+B\s+C/).slice(1).flatMap((t) => t.match(/\d+/g)!.map(Number));
  expect(rows).toHaveLength(101 * 5);
  // 小数の誤差が出ないよう 200 倍して比べる
  const score = (x: number, y: number) => 200 * x + (100 - x) * y + 1000;
  for (let y = 0; y <= 100; y++) {
    const [quiz, ...need] = rows.slice((100 - y) * 5, (100 - y) * 5 + 5);
    expect(quiz).toBe(y);
    [90, 80, 70, 60].forEach((goal, i) => {
      expect(score(need[i], y), `小テスト${y} 評定${goal}`).toBeGreaterThanOrEqual(goal * 200);
      expect(score(need[i] - 1, y), `小テスト${y} 評定${goal}`).toBeLessThan(goal * 200);
    });
  }
});

it('参考PDFのファイルがある', () => {
  for (const s of subjects) for (const { file } of s.references ?? []) expect(existsSync(`public/pdfs/${file}`), file).toBe(true);
});

describe('講義資料', () => {
  const notes = files('src/data/notes').map((path) => ({ path, note: parseNote(path, readFileSync(path, 'utf8')) }));
  const ids = new Set(sets.map((s) => s.set.id));
  it.each(notes)('$path', ({ path, note }) => {
    const check = (blocks: NoteBlock[]) => {
      for (const b of blocks) {
        if (b.type === 'figure') expect(existsSync(`public/figures/${b.file}`), b.file).toBe(true);
        else if (b.type === 'box') { if (b.kind !== 'まとめ') checkText(b.title, path); check(b.blocks); }
        else if (b.type === 'list') b.items.forEach((x) => checkText(x, path));
        else checkText(b.text, path);
      }
    };
    check(note.blocks);
    expect(subjects.map((s) => s.id)).toContain(note.subject);
    expect(note.blocks.at(-1)).toMatchObject({ type: 'box', kind: 'まとめ' });
    for (const id of note.sets) expect(ids, id).toContain(id);
  });
  it.each(notes)('$path は「である調」で書かれている', ({ path }) => {
    expect(readFileSync(path, 'utf8')).not.toMatch(/です|ます。|ません|ましょう|でしょう|ください/);
  });
  it('数式の後の助詞を行の頭に送らない', () => {
    expect(keepTogether('第 $n$ 項は $a_n$ である（注）が、$S$ 全体')).toBe('第\u00a0$n$\u00a0項は $a_n$\u00a0である（注）\u2060が、$S$ 全体');
    expect(keepTogether('$$a$$')).toBe('$$a$$');
  });
  it.each(subjects)('$name の単元の番号が 1 から続く', ({ id }) => {
    const orders = notes.filter((n) => n.note.subject === id).map((n) => n.note.order).sort((a, b) => a - b);
    expect(orders.length).toBeGreaterThan(0);
    expect(orders).toEqual(orders.map((_, i) => i + 1));
  });
});
