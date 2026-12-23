import { EXERCISE_KINDS, type Block, type ExerciseSet, type Problem, type ProblemSet } from '../data/types';

/** 学習チェックの単位（小問があれば末端の小問、なければ大問そのもの） */
export const leaves = (p: Problem): Problem[] => (p.parts?.length ? p.parts.flatMap(leaves) : [p]);
export const progressKey = (setId: string, problemId: string) => `${setId}/${problemId}`;
export const problemKeys = (setId: string, p: Problem) => leaves(p).map((x) => progressKey(setId, x.id));
export const setKeys = (set: ProblemSet) => set.problems.flatMap((p) => problemKeys(set.id, p));

const blockText = (blocks: Block[] = []) =>
  blocks.map((b) => (typeof b === 'string' ? b : `${b.alt} ${b.caption ?? ''}`)).join(' ');
const problemText = (p: Problem): string =>
  [p.label, p.topic, p.info, blockText(p.body), ...(p.parts ?? []).map(problemText)].filter(Boolean).join(' ');

/** 全角/半角・大小文字・TeX の記号の違いを無視して比べる */
export const normalize = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[$\\{}*]/g, '');

export type Status = 'all' | 'todo' | 'done';
export interface Filter { query: string; group: string; sub: string; status: Status }

/** 絞り込みの1段目・2段目：過去問は年度・試験区分、演習は単元・種別 */
export const groupOf = (s: ProblemSet) => (s.category === 'past' ? (s.year ? `${s.year}年度` : '年度不明') : s.unit);
export const subOf = (s: ProblemSet) => (s.category === 'past' ? s.exam : s.kind);

export function sortSets(sets: ProblemSet[]): ProblemSet[] {
  return [...sets].sort((a, b) => {
    if (a.category === 'past' && b.category === 'past') return (b.year ?? 0) - (a.year ?? 0) || a.exam.localeCompare(b.exam, 'ja');
    const x = a as ExerciseSet, y = b as ExerciseSet;
    return x.unitOrder - y.unitOrder || (x.session ?? Infinity) - (y.session ?? Infinity) || EXERCISE_KINDS.indexOf(x.kind) - EXERCISE_KINDS.indexOf(y.kind) || a.title.localeCompare(b.title, 'ja');
  });
}

export interface Hit { set: ProblemSet; problems: Problem[] }

/** 検索はセット名か大問の本文に全語が含まれるものを残す。解答の文章は対象にしない。 */
export function filterSets(sets: ProblemSet[], f: Filter, done: ReadonlySet<string>): Hit[] {
  const words = normalize(f.query).split(/\s+/).filter(Boolean);
  return sortSets(sets)
    .filter((s) => (!f.group || groupOf(s) === f.group) && (!f.sub || subOf(s) === f.sub))
    .map((set) => {
      const head = `${set.title} ${set.course ?? ''} ${groupOf(set)} ${subOf(set)}`;
      const problems = set.problems.filter((p) => {
        const text = normalize(`${head} ${problemText(p)}`);
        if (!words.every((w) => text.includes(w))) return false;
        if (f.status === 'all') return true;
        const finished = problemKeys(set.id, p).every((k) => done.has(k));
        return f.status === 'done' ? finished : !finished;
      });
      return { set, problems };
    })
    .filter((h) => h.problems.length > 0);
}

export const setSubtitle = (s: ProblemSet) =>
  [s.course, ...(s.category === 'past' ? [groupOf(s), s.exam] : [s.unit, s.kind])].filter(Boolean).join(' / ');
