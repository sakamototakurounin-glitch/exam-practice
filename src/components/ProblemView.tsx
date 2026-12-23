import { useId, useState, type ReactNode } from 'react';
import type { Answer, Problem } from '../data/types';
import { leaves, problemKeys } from '../lib/problems';
import { setDone, useDone } from '../lib/store';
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
      {label && <h3>{label}</h3>}
      {answer
        ? SECTIONS.map(([k, title]) => answer[k]?.length ? <section key={k}><h4>{title}</h4><Blocks blocks={answer[k]} /></section> : null)
        : <p>解答は未登録です。</p>}
    </section>)}
  </div>
);

function ProblemNode({ setId, p, depth = 0, children }: { setId: string; p: Problem; depth?: number; children?: ReactNode }) {
  const done = useDone();
  const keys = problemKeys(setId, p);
  const count = keys.filter((k) => done.has(k)).length;
  const Heading = depth === 0 ? 'h2' : 'h3';

  return (
    <article className={depth === 0 ? 'problem' : 'part'} id={`p-${p.id}`} data-problem={p.id}>
      <header className="problem-head">
        <Heading>{p.label}{p.topic && <span className="topic">{p.topic}</span>}{p.info && <span className="info">{p.info}</span>}</Heading>
        {!p.parts?.length
          ? <label className="check"><input type="checkbox" checked={count === 1} onChange={(e) => setDone(keys, e.target.checked)} aria-label={`${p.label}を学習済みにする`} />学習済み</label>
          : <span className="count">{count} / {leaves(p).length} 学習済み</span>}
      </header>
      <Blocks blocks={p.body} />
      {p.remark && <div className="remark"><Blocks blocks={p.remark} /></div>}
      {p.parts?.map((c) => <ProblemNode key={c.id} setId={setId} p={c} depth={depth + 1} />)}
      {children}
    </article>
  );
}

/** 大問。解答は小問の分もまとめて、大問の最後に1つのボタンで出す */
function MainProblem({ setId, p }: { setId: string; p: Problem }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const list = entries(p);
  return (
    <ProblemNode setId={setId} p={p}>
      {list.some((e) => e.answer)
        ? <button type="button" className="answer-toggle" aria-expanded={open} aria-controls={uid} onClick={() => setOpen(!open)}>{open ? '解答を隠す' : '解答を見る'}</button>
        : <p className="no-answer">解答は未登録です。</p>}
      {open && <AnswerView id={uid} list={list} />}
    </ProblemNode>
  );
}

export const ProblemList = ({ setId, problems }: { setId: string; problems: Problem[] }) =>
  <>{problems.map((p) => <MainProblem key={p.id} setId={setId} p={p} />)}</>;
