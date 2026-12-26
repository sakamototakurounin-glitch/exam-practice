import { describe, expect, it } from 'vitest';
import type { ProblemSet } from '../src/data/types';
import { filterSets, givenDates, lessonOf, lessonPdfs, lessonTitle, migrateProgress, narrowQuery, readNarrow, setKeys, sortSets, type Filter } from '../src/lib/problems';
import { parseSet, pdfParts } from '../src/lib/parse';
import { splitFormula, tokenize } from '../src/lib/richtext';

describe('問題データの読み取り', () => {
  const head = ['---', 'subject: calculus', 'category: exercise', 'session: 2', 'pdf: 問題 | a.pdf | 3', 'answers: supplement', '---'];
  const parse = (...lines: string[]) => parseSet('x', [...head, ...lines].join('\n'));

  it('解答を直前の問題に結び付け、段落・図・参考・固定IDを読む', () => {
    const set = parse('前文', '', '# 問1 | 分野 | 10点', '一行目', '二行目', '', '![図](f.png "図1")', '@参考 定理 A', '注',
      '## (1)', '小問', '@解答', '答', '@途中式', '式', '## (2) {#extra}', '次', '# 問2', '最後', '@解説', '説明');
    expect(set).toMatchObject({ id: 'x', session: 2, sources: [{ label: '問題', file: 'a.pdf', page: 3 }], preface: ['前文'] });
    expect(set.problems).toEqual([
      { id: 'q1', label: '問1', topic: '分野', info: '10点', stars: 1, body: ['一行目\n二行目', { figure: 'f.png', alt: '図', caption: '図1' }], reference: { title: '定理 A', body: ['注'] }, parts: [
        { id: 'q1-1', label: '(1)', body: ['小問'], answer: { source: 'supplement', result: ['答'], steps: ['式'] } },
        { id: 'extra', label: '(2)', body: ['次'] },
      ] },
      { id: 'q2', label: '問2', stars: 1, body: ['最後'], answer: { source: 'supplement', note: ['説明'] } },
    ]);
  });

  it('重要度は演習の大問に付き、important に書いたものだけ星2になる', () => {
    const read = (category: string, ids: string) => parseSet('x', ['---', 'subject: calculus', `category: ${category}`, `important: ${ids}`, '---', '# 大問1', '本文', '## (1)', '小問', '# 例題 {#ex1}', '本文'].join('\n'));
    expect(read('exercise', 'ex1').problems.map((p) => p.stars)).toEqual([1, 2]);
    expect(read('exercise', 'ex1').problems[0].parts![0].stars).toBeUndefined();
    expect(() => read('exercise', 'q9')).toThrow('q9');
    expect(() => read('past', 'ex1')).toThrow('演習だけ');
  });

  it('書き間違いは行番号つきで知らせる', () => {
    expect(() => parse('# 問1', '@回答')).toThrow('x.md 9行目');
    expect(() => parse('# 問1', '@参考')).toThrow('x.md 9行目');
    expect(() => parse('## (1)')).toThrow('見出しの段');
    expect(() => parseSet('x', '---\nsubjct: calculus\n---')).toThrow('subjct');
  });
});

const past = (id: string, year: number, exam: string, body: string): ProblemSet => ({
  id, subject: 'calculus', category: 'past', year, exam, title: id,
  problems: [{ id: 'q1', label: '大問1', body: [body], parts: [{ id: 'q1-1', label: '(1)', body: ['小問'] }, { id: 'q1-2', label: '(2)', body: ['小問'], answer: { source: 'pdf', result: ['答えの語'] } }] }, { id: 'q2', label: '大問2', body: ['級数'] }],
});
const sets = [past('a', 2022, '前期末', '重積分 ＡＢＣ'), past('b', 2024, '中間', '偏微分')];
const all: Filter = { query: '', group: '', sub: '', status: 'all', stars: '', liked: '' };
const none: ReadonlySet<string> = new Set();

describe('整理と絞り込み', () => {
  it('過去問は新しい年度から並べる', () => expect(sortSets(sets).map((s) => s.id)).toEqual(['b', 'a']));
  const ex = (id: string, page: number, more: object = {}): ProblemSet => ({ id, subject: 'calculus', category: 'exercise', kind: '宿題', course: '資料', title: id, sources: [{ label: '問題', file: 'a.pdf', page, parts: [{ page }] }], problems: [{ id: 'q1', label: '大問1', body: ['本文'] }], ...more });
  it('演習は授業回、なければ元のPDFのページ順に並べる', () => expect(sortSets([ex('p3', 3), ex('p1', 1), ex('s2', 9, { session: 2 })]).map((s) => s.id)).toEqual(['s2', 'p1', 'p3']));
  it('同じ資料・同じ授業回の宿題と小テストを1つにまとめ、PDFの範囲もつなげる', () => {
    const quiz = ex('quiz', 8, { session: 1, kind: '小テスト' }), home = ex('home', 3, { session: 1 });
    const list = [quiz, home, ex('next', 4, { session: 2 }), ex('other', 1, { session: 1, course: '別の資料' }), ex('none', 5), ex('none2', 6)];
    expect(list.map((s) => lessonOf(s, list).map((x) => x.id))).toEqual([['home', 'quiz'], ['home', 'quiz'], ['next'], ['other'], ['none'], ['none2']]);
    expect([lessonTitle([home, quiz]), lessonTitle([home, quiz], [quiz]), lessonTitle([list[2]])]).toEqual(['第1回 宿題・小テスト', '第1回 小テスト', 'next']);
    expect(lessonPdfs([home, quiz])).toEqual([{ label: '問題', file: 'a.pdf', page: 3, parts: [{ page: 3 }, { page: 8 }] }]);
    expect(home.sources![0].parts).toHaveLength(1);
    expect(filterSets(list, { ...all, query: '第1回' }, none, none).map((h) => h.set.id)).toEqual(['home', 'quiz']);
    expect(filterSets(list, { ...all, query: '第1回 小テスト' }, none, none).map((h) => h.set.id)).toEqual(['quiz']);
  });
  it('学習チェックの単位は大問', () => expect(setKeys(sets[0])).toEqual(['a/q1', 'a/q2']));
  it('全角・半角の違いを無視して大問を探す', () => {
    const hits = filterSets(sets, { ...all, query: 'abc 重積分' }, none, none);
    expect(hits.map((h) => [h.set.id, h.problems.map((p) => p.id)])).toEqual([['a', ['q1']]]);
  });
  it('解答の文章は検索に掛からない', () => expect(filterSets(sets, { ...all, query: '答えの語' }, none, none)).toEqual([]));
  it('年度・試験区分で絞る', () => {
    expect(filterSets(sets, { ...all, group: '2022年度' }, none, none).map((h) => h.set.id)).toEqual(['a']);
    expect(filterSets(sets, { ...all, sub: '中間' }, none, none).map((h) => h.set.id)).toEqual(['b']);
  });
  it('小問ごとだった記録は、小問がすべて済んだ大問だけを学習済みとして引き継ぐ', () => {
    expect(migrateProgress({ 'a/q1-1': '2026-01-02', 'a/q1-2': '2026-01-01', 'b/q1-1': '2026-01-01', 'b/q2': '2026-01-03', 'なくなった/q1': '2026-01-01' }, sets))
      .toEqual({ 'a/q1': '2026-01-02', 'b/q2': '2026-01-03' });
  });
  it('重要度で絞る', () => {
    const set = { ...sets[0], problems: sets[0].problems.map((p, i) => ({ ...p, stars: (i + 1) as 1 | 2 })) };
    const f = (stars: Filter['stars']) => filterSets([set], { ...all, stars }, none, none).flatMap((h) => h.problems.map((p) => p.id));
    expect([f(''), f('1'), f('2')]).toEqual([['q1', 'q2'], ['q1'], ['q2']]);
  });
  it('いいねした大問だけに絞る', () => {
    const f = (liked: Filter['liked']) => filterSets(sets, { ...all, liked }, none, new Set(['a/q2'])).flatMap((h) => h.problems.map((p) => `${h.set.id}/${p.id}`));
    expect(f('')).toContain('a/q1');
    expect(f('1')).toEqual(['a/q2']);
  });
  it('絞った条件を URL で問題ページへ引き継ぐ', () => {
    expect(narrowQuery({ ...all, kind: '' })).toBe('');
    expect(narrowQuery({ kind: '宿題', stars: '2', status: 'todo', liked: '1' }, 'q1')).toBe(`?p=q1&kind=${encodeURIComponent('宿題')}&stars=2&status=todo&liked=1`);
    expect(readNarrow(new URLSearchParams('kind=宿題&stars=2&status=todo&liked=1'))).toEqual({ kind: '宿題', stars: '2', status: 'todo', liked: '1' });
    expect(readNarrow(new URLSearchParams('stars=9&status=x&liked=2'))).toEqual({ kind: '', stars: '', status: 'all', liked: '' });
  });
  it('学習状況で絞る', () => {
    const f = (keys: string[], status: Filter['status']) => filterSets([sets[0]], { ...all, status }, new Set(keys), none).flatMap((h) => h.problems.map((p) => p.id));
    expect(f(['a/q1'], 'done')).toEqual(['q1']);
    expect(f(['a/q1'], 'todo')).toEqual(['q2']);
  });
});

it('文章・数式・判読不能を区別する', () => {
  expect(tokenize('値 $x$ は $$y=1$$ [[判読不能:3か8]]**注**')).toEqual([
    { type: 'text', value: '値 ' }, { type: 'inline', value: 'x' }, { type: 'text', value: ' は ' },
    { type: 'display', value: 'y=1' }, { type: 'text', value: ' ' }, { type: 'illegible', value: '3か8' }, { type: 'bold', value: '注' }]);
});

it('並べた公式を式ごとに分け、括弧や環境の中では分けない', () => {
  expect(splitFormula(String.raw`a=b,\qquad c=\frac{1}{2}\ \Rightarrow\ d`)).toEqual(['a=b', String.raw`c=\frac{1}{2}`, String.raw`\Rightarrow\ d`]);
  const whole = String.raw`\begin{aligned}a&=b,\quad c\\ d&=\left(e,\quad f\right)\end{aligned}`;
  expect(splitFormula(whole)).toEqual([whole]);
});

it('PDFの表示するページを読む', () => {
  expect(pdfParts('3')).toEqual([{ page: 3 }]);
  expect(pdfParts('例題1.1=2@14.1-36, 5-6')).toEqual([{ page: 2, top: 14.1, bottom: 36, label: '例題1.1' }, { page: 5 }, { page: 6 }]);
  for (const bad of ['0', '6-5', '2@50-40', '2@0-101', '2@', 'x', '1,']) expect(pdfParts(bad), bad).toBeUndefined();
});

it('大問の日付をまとめる', () => {
  const dates = (...info: (string | undefined)[]) => givenDates({ id: 'x', subject: 'classical-mechanics', category: 'exercise', kind: '授業演習', title: 'x', problems: info.map((i, n) => ({ id: `q${n}`, label: 'A', info: i, body: [] })) });
  expect(dates('11/16 課題', '11/18 参考問題1', '11/18 参考問題3')).toEqual(['11/16 課題', '11/18 参考問題1・3']);
  expect(dates('11/23 参考問題1〜4', '11/23 参考問題5・課題1（統合）', '11/23 課題2')).toEqual(['11/23 参考問題1〜4・5・課題1・2']);
  expect(dates(undefined, '30点')).toEqual([]);
});
