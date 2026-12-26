import { useId, useState, type ReactNode } from 'react';
import type { Answer, Problem } from '../data/types';
import { progressKey } from '../lib/problems';
import { setDone, setLiked, useDone, useLiked } from '../lib/store';
import { Blocks } from './RichText';

const SECTIONS = [['result', '解答'], ['steps', '途中式'], ['note', '解説']] as const;

interface Entry { id: string; label: string; answer?: Answer }
/** 大問とその小問の解答を、問題の順に並べる */
const entries = (p: Problem, label = ''): Entry[] => [
  ...(p.answer || !p.parts?.length ? [{ id: p.id, label, answer: p.answer }] : []),
  ...(p.parts ?? []).flatMap((c) => entries(c, `${label} ${c.label}`.trim())),
];

const AnswerView = ({ id, list }: { id: string; list: Entry[] }) => (
  <div className="answer" id={id}>
    {list.some((e) => e.answer?.source === 'supplement') && <p className="answer-source">元の PDF に解答がないため、補足として作成した解答です。</p>}
    {list.map(({ id: key, label, answer }) => <section className="answer-part" key={key} data-answer={key}>
      {answer
        ? SECTIONS.filter(([k]) => answer[k]?.length).map(([k, title], i) =>
          <section key={k}><Blocks blocks={answer[k]!} lead={<>{i === 0 && label && <h3>{label}</h3>}<h4>{title}</h4></>} /></section>)
        : <>{label && <h3>{label}</h3>}<p>解答は未登録です。</p></>}
    </section>)}
  </div>
);

/** 期末対策としての重要度 */
export const Stars = ({ of: { stars } }: { of: Problem }) =>
  stars ? <span className="stars" role="img" aria-label={`重要度 星${stars}`}>{stars === 2 ? '★★' : '★☆'}</span> : null;

const Heading = ({ p, level: H }: { p: Problem; level: 'h2' | 'h3' }) =>
  <H>{p.label}<Stars of={p} />{p.topic && <span className="topic">{p.topic}</span>}{p.info && <span className="info">{p.info}</span>}</H>;

const Body = ({ p, lead }: { p: Problem; lead?: ReactNode }) => (
  <>
    <Blocks blocks={p.body} lead={lead} />
    {p.reference && <details className="reference"><summary>{p.reference.title}</summary><Blocks blocks={p.reference.body} /></details>}
    {!!p.parts?.length && <div className="parts">{p.parts.map((c) => <Part key={c.id} p={c} />)}</div>}
  </>
);

/** 小問。番号と問題文を横に並べ、短いものどうしは同じ行に並ぶ */
const Part = ({ p }: { p: Problem }) => (
  <article className={p.parts?.length || p.topic || p.info ? 'part wide' : 'part'} data-problem={p.id}>
    <Heading p={p} level="h3" />
    <div className="part-body"><Body p={p} /></div>
  </article>
);

/** 大問。学習済みのチェックと解答のボタンは大問ごとに1つ。解答は小問の分もまとめて出す */
function MainProblem({ setId, p }: { setId: string; p: Problem }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const list = entries(p);
  const key = progressKey(setId, p.id);
  const done = useDone().has(key);
  const liked = useLiked().has(key);
  const heading = <Heading p={p} level="h2" />;
  const inline = !p.topic && !p.info; // 番号だけの見出しは問題文と同じ行に置く
  return (
    <article className="problem" id={`p-${setId}-${p.id}`} data-problem={p.id}>
      <button type="button" className="like" aria-pressed={liked} aria-label={`${p.label}にいいね`} onClick={() => setLiked(key, !liked)}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 20.5 4.2 12.9a5 5 0 0 1 7.1-7.1l.7.7.7-.7a5 5 0 0 1 7.1 7.1z" /></svg>
      </button>
      {inline ? <Body p={p} lead={<><span className="like-space" />{heading}</>} /> : <>{heading}<Body p={p} /></>}
      <div className="actions">
        {list.some((e) => e.answer)
          ? <button type="button" className="answer-toggle" aria-expanded={open} aria-controls={uid} onClick={() => setOpen(!open)}>{open ? '解答を隠す' : '解答を見る'}</button>
          : <p className="no-answer">解答は未登録です。</p>}
        <label className="check"><input type="checkbox" checked={done} onChange={(e) => setDone(key, e.target.checked)} aria-label={`${p.label}を学習済みにする`} />学習済み</label>
      </div>
      {open && <AnswerView id={uid} list={list} />}
    </article>
  );
}

export const ProblemList = ({ setId, problems }: { setId: string; problems: Problem[] }) =>
  <>{problems.map((p) => <MainProblem key={p.id} setId={setId} p={p} />)}</>;
