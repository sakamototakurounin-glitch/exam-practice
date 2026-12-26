import { useState } from 'react';
import { Layout, Progress } from '../components/Layout';
import { PdfButton } from '../components/PdfButton';
import { Stars } from '../components/ProblemView';
import { setsOf } from '../data';
import type { Category, ProblemSet, Subject } from '../data/types';
import { filterSets, givenDates, groupOf, lessonOf, lessonTitle, narrowQuery, progressKey, setKeys, sortSets, subOf, type Filter, type Hit, type Status } from '../lib/problems';
import { href } from '../lib/router';
import { useDone, useLiked } from '../lib/store';

export const categoryName = { past: '過去問', exercise: '授業演習・参考問題' } as const;
const EMPTY: Filter = { query: '', group: '', sub: '', status: 'all', stars: '', liked: '' };
// 問題を開いて戻ったときに条件が消えないよう、画面を離れても覚えておく
const remembered = new Map<string, Filter>();

export function ListPage({ subject, category }: { subject: Subject; category: Category }) {
  const done = useDone(), liked = useLiked();
  const key = `${subject.id}/${category}`;
  const [f, setF] = useState<Filter>(() => remembered.get(key) ?? EMPTY);
  const update = (patch: Partial<Filter>) => { const next = { ...f, ...patch }; remembered.set(key, next); setF(next); };

  const sets = sortSets(setsOf(subject.id, category));
  const hits = filterSets(sets, f, done, liked);
  // 資料ごとに分け、その中で同じ授業回のもの（宿題と小テストなど）を1つにまとめる
  const groups = new Map<string, Map<string, { lesson: ProblemSet[]; hits: Hit[] }>>();
  for (const h of hits) {
    const g = groupOf(h.set), lesson = lessonOf(h.set, sets), cards = groups.get(g) ?? new Map();
    groups.set(g, cards);
    cards.set(lesson[0].id, { lesson, hits: [...(cards.get(lesson[0].id)?.hits ?? []), h] });
  }
  // 選択肢が1つしかない絞り込みは出さない
  const select = (label: string, of: typeof groupOf, name: 'group' | 'sub') => {
    const options = [...new Set(sets.map(of))];
    return options.length > 1 && <label>{label}<select value={f[name]} onChange={(e) => update({ [name]: e.target.value })}><option value="">すべて</option>{options.map((o) => <option key={o}>{o}</option>)}</select></label>;
  };
  // どの行も同じになる科目名・種別は出さない
  const varies = (of: (s: ProblemSet) => string | undefined) => new Set(sets.map(of)).size > 1;
  const notes = [category === 'past' && varies((s) => s.course) && ((s: ProblemSet) => s.course), varies(subOf) && subOf].filter((x) => !!x);
  // 大問は、検索しているときだけ並べる
  const searching = f.query.trim() !== '';
  // 学習状況・重要度・いいねで絞っているときは、問題数も問題ページも、条件に合う大問だけにする
  const narrowed = f.status !== 'all' || f.stars !== '' || f.liked !== '';
  const narrow = { ...f, kind: category === 'exercise' ? f.sub : '' };
  const filtered = JSON.stringify(f) !== JSON.stringify(EMPTY);

  return (
    <Layout crumbs={[{ label: subject.name, to: href('s', subject.id) }, { label: categoryName[category] }]}>
      <h1>{categoryName[category]}</h1>
      {sets.length === 0 ? <p className="empty">まだ登録されていません。PDF を追加すると、ここに並びます。</p> : <>
        <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
          <label className="wide">検索<input type="search" value={f.query} placeholder="問題文・分野" onChange={(e) => update({ query: e.target.value })} /></label>
          {select(category === 'past' ? '年度' : '資料', groupOf, 'group')}
          {select(category === 'past' ? '試験区分' : '種別', subOf, 'sub')}
          <label>学習状況<select value={f.status} onChange={(e) => update({ status: e.target.value as Status })}><option value="all">すべて</option><option value="todo">未学習あり</option><option value="done">学習済み</option></select></label>
          {category === 'exercise' && <label>重要度<select value={f.stars} onChange={(e) => update({ stars: e.target.value as Filter['stars'] })}><option value="">すべて</option><option value="2">★★</option><option value="1">★☆</option></select></label>}
          <label>いいね<select value={f.liked} onChange={(e) => update({ liked: e.target.value as Filter['liked'] })}><option value="">すべて</option><option value="1">いいねした問題</option></select></label>
        </form>
        <p className="result-count" role="status">
          {filtered ? '該当' : '全'} {hits.reduce((n, h) => n + h.problems.length, 0)} 題
          {filtered && <button type="button" className="text-button" onClick={() => update(EMPTY)}>条件を消す</button>}
        </p>
        {hits.length === 0 && <p className="empty">条件に合う問題はありません。</p>}
        {[...groups].map(([g, cards]) => <section key={g} className="group">
          <h2>{g}</h2>
          {[...cards.values()].map(({ lesson, hits }) => {
            const [{ id }] = lesson;
            const shown = lesson.filter((s) => !narrow.kind || subOf(s) === narrow.kind);
            const title = lessonTitle(lesson, shown);
            const keys = narrowed ? hits.flatMap((h) => h.problems.map((p) => progressKey(h.set.id, p.id))) : shown.flatMap(setKeys);
            return <div className="set-card" key={id}>
              <a className="set-head" href={href('s', subject.id, 'set', id) + narrowQuery(narrow)}>
                <span className="set-title"><strong>{title}</strong>{lesson.length === 1 && <span>{notes.map((of) => of(lesson[0])).filter((x) => x && !title.includes(x)).join(' / ')}</span>}
                  {/* いつの何の問題か。大問を並べているときは、そちらに出る */}
                  {subject.id === 'classical-mechanics' && !searching && <small>{givenDates(narrowed ? { ...hits[0].set, problems: hits[0].problems } : hits[0].set).map((d) => <span key={d}>{d}</span>)}</small>}
                </span>
                <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} />
              </a>
              {searching && <ul className="set-problems">{hits.flatMap(({ set, problems }) => problems.map((p) => {
                const key = progressKey(set.id, p.id);
                return <li key={key}><a href={href('s', subject.id, 'set', set.id) + narrowQuery(narrow, p.id)}>
                  <span>{lesson.length > 1 && `${subOf(set)} `}{p.label}</span><Stars of={p} />{p.topic && <span className="topic">{p.topic}</span>}{p.info && <span className="topic">{p.info}</span>}{done.has(key) && <span className="done-mark" role="img" aria-label="学習済み">✓</span>}
                </a></li>;
              }))}</ul>}
            </div>;
          })}
        </section>)}
      </>}
      {category === 'past' && subject.references && <section className="group">
        <h2>参考PDF</h2>
        <div className="pdf-buttons">{subject.references.map((s) => <PdfButton key={s.file} source={s} text={s.label} />)}</div>
      </section>}
    </Layout>
  );
}
