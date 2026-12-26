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
export interface Filter { query: string; group: string; sub: string; status: Status; /** 重要度。'' はすべて */ stars: '' | '1' | '2'; /** '1' はいいねした大問だけ */ liked: '' | '1' }

/** 絞り込みの1段目・2段目：過去問は年度・試験区分、演習は資料・種別 */
export const groupOf = (s: ProblemSet) => (s.category === 'past' ? (s.year ? `${s.year}年度` : '年度不明') : s.course ?? 'その他');
export const subOf = (s: ProblemSet) => (s.category === 'past' ? s.exam : s.kind);

/** 演習は授業回、なければ元のPDFに出てくる順 */
export function sortSets(sets: ProblemSet[]): ProblemSet[] {
  return [...sets].sort((a, b) => {
    if (a.category === 'past' && b.category === 'past') return (b.year ?? 0) - (a.year ?? 0) || a.exam.localeCompare(b.exam, 'ja');
    const x = a as ExerciseSet, y = b as ExerciseSet;
    const page = (s: ProblemSet) => s.sources?.[0]?.page ?? 0;
    return (x.session ?? 999) - (y.session ?? 999) || EXERCISE_KINDS.indexOf(x.kind) - EXERCISE_KINDS.indexOf(y.kind) || page(x) - page(y) || a.title.localeCompare(b.title, 'ja');
  });
}

/** 同じ資料・同じ授業回の演習（宿題と小テストなど）は、1つにまとめて見せる。set と同じ回のものを順に返す */
export function lessonOf(set: ProblemSet, sets: ProblemSet[]): ProblemSet[] {
  if (set.category !== 'exercise' || set.session === undefined) return [set];
  return sortSets(sets.filter((s) => s.category === 'exercise' && s.subject === set.subject && s.course === set.course && s.session === set.session));
}
/** まとめた回の名前（第1回 宿題・小テスト）。種別で絞ったときは shown に残ったものだけを書く */
export const lessonTitle = (lesson: ProblemSet[], shown = lesson) =>
  (lesson.length > 1 ? `第${(lesson[0] as ExerciseSet).session}回 ${[...new Set(shown.map(subOf))].join('・')}` : lesson[0].title);

/** まとめた分の PDF。同じ種類（問題・解答）で同じファイルなら、表示する部分をつなげて1つにする */
export function lessonPdfs(lesson: ProblemSet[]): SourcePdf[] {
  const pdfs: SourcePdf[] = [];
  for (const s of lesson.flatMap((x) => x.sources ?? [])) {
    const same = pdfs.find((x) => x.label === s.label && x.file === s.file);
    if (!same) pdfs.push({ ...s });
    else same.parts = same.parts && s.parts && [...same.parts, ...s.parts];
  }
  return pdfs;
}

/** 大問が、学習状況・重要度・いいねの条件に合うか */
export const fits = (setId: string, p: Problem, f: Pick<Filter, 'status' | 'stars' | 'liked'>, done: ReadonlySet<string>, liked: ReadonlySet<string>) =>
  (!f.liked || liked.has(progressKey(setId, p.id))) && (!f.stars || String(p.stars) === f.stars) && (f.status === 'all' || done.has(progressKey(setId, p.id)) === (f.status === 'done'));

/** 条件を問題ページへ引き継ぐ URL の後ろの部分と、その読み取り。種別は演習だけ */
export type Narrow = Pick<Filter, 'status' | 'stars' | 'liked'> & { kind: string };
export function narrowQuery({ status, stars, liked, kind }: Narrow, target?: string): string {
  const q = new URLSearchParams({ ...(target && { p: target }), ...(kind && { kind }), ...(stars && { stars }), ...(status !== 'all' && { status }), ...(liked && { liked }) }).toString();
  return q && `?${q}`;
}
export function readNarrow(params: URLSearchParams): Narrow {
  const stars = params.get('stars'), status = params.get('status');
  return { kind: params.get('kind') ?? '', stars: stars === '1' || stars === '2' ? stars : '', status: status === 'todo' || status === 'done' ? status : 'all', liked: params.get('liked') === '1' ? '1' : '' };
}

export interface Hit { set: ProblemSet; problems: Problem[] }

/** 検索はセット名か大問の本文に全語が含まれるものを残す。解答の文章は対象にしない。 */
export function filterSets(sets: ProblemSet[], f: Filter, done: ReadonlySet<string>, liked: ReadonlySet<string>): Hit[] {
  const words = normalize(f.query).split(/\s+/).filter(Boolean);
  return sortSets(sets)
    .filter((s) => (!f.group || groupOf(s) === f.group) && (!f.sub || subOf(s) === f.sub))
    .map((set) => {
      const head = `${set.title} ${lessonTitle(lessonOf(set, sets), [set])} ${set.course ?? ''} ${groupOf(set)} ${subOf(set)}`;
      const problems = set.problems.filter((p) => {
        const text = normalize(`${head} ${problemText(p)}`);
        return words.every((w) => text.includes(w)) && fits(set.id, p, f, done, liked);
      });
      return { set, problems };
    })
    .filter((h) => h.problems.length > 0);
}

export const setSubtitle = (s: ProblemSet, merged = false) =>
  [s.course, ...(s.category === 'past' ? [groupOf(s), s.exam] : [s.unit, !merged && s.kind])].filter(Boolean).join(' / ');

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
