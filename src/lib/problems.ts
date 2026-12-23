import { EXERCISE_KINDS, type Block, type ExerciseSet, type Problem, type ProblemSet, type SourcePdf } from '../data/types';

/** 学習チェックの単位は大問 */
export const progressKey = (setId: string, problemId: string) => `${setId}/${problemId}`;
export const setKeys = (set: ProblemSet) => set.problems.map((p) => progressKey(set.id, p.id));

/** 末端の小問ごとだった旧形式（v1）の記録を、大問ごとに直す。小問がすべて済んだ大問だけを学習済みとする */
export function migrateProgress(old: Record<string, string>, sets: ProblemSet[]): Record<string, string> {
  const leaves = (p: Problem): Problem[] => (p.parts?.length ? p.parts.flatMap(leaves) : [p]);
  const done: Record<string, string> = {};
  for (const set of sets) for (const p of set.problems) {
    const dates = leaves(p).map((x) => old[progressKey(set.id, x.id)]);
    if (dates.every(Boolean)) done[progressKey(set.id, p.id)] = dates.sort().at(-1)!;
  }
  return done;
}

const blockText = (blocks: Block[] = []) =>
  blocks.map((b) => (typeof b === 'string' ? b : `${b.alt} ${b.caption ?? ''}`)).join(' ');
const problemText = (p: Problem): string =>
  [p.label, p.topic, p.info, blockText(p.body), p.reference?.title, ...(p.parts ?? []).map(problemText)].filter(Boolean).join(' ');

/** 全角/半角・大小文字・TeX の記号の違いを無視して比べる */
export const normalize = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[$\\{}*]/g, '');

export type Status = 'all' | 'todo' | 'done';
export interface Filter { query: string; group: string; sub: string; status: Status; /** 重要度。'' はすべて */ stars: '' | '1' | '2' }

/** 絞り込みの1段目・2段目：過去問は年度・試験区分、演習は資料・種別 */
export const groupOf = (s: ProblemSet) => (s.category === 'past' ? (s.year ? `${s.year}年度` : '年度不明') : s.course ?? 'その他');
export const subOf = (s: ProblemSet) => (s.category === 'past' ? s.exam : s.kind);

/** まとまった元のPDF（重複なし）。過去問は試験名、演習は資料名で示し、問題と解答が別のPDFなら種類も添える */
export function originalPdfs(sets: ProblemSet[]): SourcePdf[] {
  const files = new Map<string, SourcePdf>();
  for (const s of sets) for (const { file, label } of s.sources ?? []) {
    const name = s.category === 'past' ? s.title : s.course ?? s.title;
    const separate = new Set(s.sources!.map((x) => x.file)).size > 1;
    if (!files.has(file)) files.set(file, { file, label: separate ? `${name} ${label}` : name });
  }
  return [...files.values()];
}

/** 演習は授業回、なければ元のPDFに出てくる順 */
export function sortSets(sets: ProblemSet[]): ProblemSet[] {
  return [...sets].sort((a, b) => {
    if (a.category === 'past' && b.category === 'past') return (b.year ?? 0) - (a.year ?? 0) || a.exam.localeCompare(b.exam, 'ja');
    const x = a as ExerciseSet, y = b as ExerciseSet;
    const page = (s: ProblemSet) => s.sources?.[0]?.page ?? 0;
    return (x.session ?? 999) - (y.session ?? 999) || EXERCISE_KINDS.indexOf(x.kind) - EXERCISE_KINDS.indexOf(y.kind) || page(x) - page(y) || a.title.localeCompare(b.title, 'ja');
  });
}

/** 大問が、学習状況と重要度の条件に合うか */
export const fits = (setId: string, p: Problem, f: Pick<Filter, 'status' | 'stars'>, done: ReadonlySet<string>) =>
  (!f.stars || String(p.stars) === f.stars) && (f.status === 'all' || done.has(progressKey(setId, p.id)) === (f.status === 'done'));

/** 条件を問題ページへ引き継ぐ URL の後ろの部分と、その読み取り */
export function narrowQuery({ status, stars }: Pick<Filter, 'status' | 'stars'>, target?: string): string {
  const q = new URLSearchParams({ ...(target && { p: target }), ...(stars && { stars }), ...(status !== 'all' && { status }) }).toString();
  return q && `?${q}`;
}
export function readNarrow(params: URLSearchParams): Pick<Filter, 'status' | 'stars'> {
  const stars = params.get('stars'), status = params.get('status');
  return { stars: stars === '1' || stars === '2' ? stars : '', status: status === 'todo' || status === 'done' ? status : 'all' };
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
        return words.every((w) => text.includes(w)) && fits(set.id, p, f, done);
      });
      return { set, problems };
    })
    .filter((h) => h.problems.length > 0);
}

export const setSubtitle = (s: ProblemSet) =>
  [s.course, ...(s.category === 'past' ? [groupOf(s), s.exam] : [s.unit, s.kind])].filter(Boolean).join(' / ');

/** 大問の「11/18 参考問題1」を日付ごとにまとめる。続く同じ種類は番号だけにする（11/18 参考問題1・3・課題） */
export function givenDates(set: ProblemSet): string[] {
  const days = new Map<string, string[]>();
  for (const p of set.problems) {
    const [, day, rest] = p.info?.match(/^(\d+\/\d+)\s+(.+)$/) ?? [];
    if (day) days.set(day, [...(days.get(day) ?? []), ...rest.replace('（統合）', '').split('・')]);
  }
  const kind = (s?: string) => s?.replace(/[\d〜]+$/, '');
  return [...days].map(([day, items]) => `${day} ${items.map((x, i) => i && /\d$/.test(x) && kind(x) === kind(items[i - 1]) ? x.slice(kind(x)!.length) : x).join('・')}`);
}
