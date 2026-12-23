import { useId, useState } from 'react';
import type { Answer, Problem } from '../data/types';
import { leaves, problemKeys } from '../lib/problems';
import { setDone, useDone } from '../lib/store';
import { Blocks } from './RichText';

const SECTIONS = [['result', '解答'], ['steps', '途中式'], ['note', '解説']] as const;

const AnswerView = ({ id, answer }: { id: string; answer: Answer }) => (
  <div className="answer" id={id}>
    {answer.source === 'supplement' && <p className="answer-source">元の PDF に解答がないため、補足として作成した解答です。</p>}
    {SECTIONS.map(([key, title]) => answer[key]?.length
      ? <section key={key}><h4>{title}</h4><Blocks blocks={answer[key]} /></section> : null)}
  </div>
);

/** 自分か、入れ子の小問のどれかに解答があるもの */
const answerIds = (p: Problem): string[] => [...(p.answer ? [p.id] : []), ...(p.parts ?? []).flatMap(answerIds)];

interface NodeProps { setId: string; p: Problem; open: ReadonlySet<string>; toggle: (ids: string[], show: boolean) => void; depth: number }

function ProblemNode({ setId, p, open, toggle, depth }: NodeProps) {
  const done = useDone();
  const uid = useId();
  const keys = problemKeys(setId, p);
  const count = keys.filter((k) => done.has(k)).length;
  const isLeaf = !p.parts?.length;
  const ids = answerIds(p);
  const shown = ids.length > 0 && ids.every((id) => open.has(id));
  const Heading = depth === 0 ? 'h2' : 'h3';

  return (
    <article className={depth === 0 ? 'problem' : 'part'} id={`p-${p.id}`} data-problem={p.id}>
      <header className="problem-head">
        <Heading>{p.label}{p.topic && <span className="topic">{p.topic}</span>}{p.info && <span className="info">{p.info}</span>}</Heading>
        {isLeaf
          ? <label className="check"><input type="checkbox" checked={count === 1} onChange={(e) => setDone(keys, e.target.checked)} aria-label={`${p.label}を学習済みにする`} />学習済み</label>
          : <span className="count">{count} / {leaves(p).length} 学習済み</span>}
      </header>
      <Blocks blocks={p.body} />
      {p.remark && <div className="remark"><Blocks blocks={p.remark} /></div>}
      {ids.length > 0
        ? <button type="button" className="answer-toggle" aria-expanded={shown} aria-controls={p.answer ? uid : undefined} onClick={() => toggle(ids, !shown)}>
            {shown ? '解答を隠す' : isLeaf ? '解答を見る' : '解答をまとめて見る'}
          </button>
        : isLeaf && <p className="no-answer">解答は未登録です。</p>}
      {p.answer && open.has(p.id) && <AnswerView id={uid} answer={p.answer} />}
      {p.parts?.map((c) => <ProblemNode key={c.id} setId={setId} p={c} open={open} toggle={toggle} depth={depth + 1} />)}
    </article>
  );
}

export function ProblemList({ setId, problems }: { setId: string; problems: Problem[] }) {
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const toggle = (ids: string[], show: boolean) => setOpen((prev) => {
    const next = new Set(prev);
    ids.forEach((id) => (show ? next.add(id) : next.delete(id)));
    return next;
  });
  return <>{problems.map((p) => <ProblemNode key={p.id} setId={setId} p={p} open={open} toggle={toggle} depth={0} />)}</>;
}
