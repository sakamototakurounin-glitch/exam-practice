import { useEffect, useState } from 'react';
import { Layout, Progress } from '../components/Layout';
import { ProblemList } from '../components/ProblemView';
import { PdfButton } from '../components/PdfButton';
import { Blocks } from '../components/RichText';
import type { ProblemSet, Subject } from '../data/types';
import { fits, progressKey, readNarrow, setSubtitle } from '../lib/problems';
import { href } from '../lib/router';
import { useDone } from '../lib/store';
import { categoryName } from './ListPage';

export function SetPage({ subject, set, params }: { subject: Subject; set: ProblemSet; params: URLSearchParams }) {
  const done = useDone();
  const target = params.get('p');
  // 一覧で絞った条件に合う大問だけを出す。開いた時点で決め、学習済みを付けてもその場では消さない
  const [problems] = useState(() => { const f = readNarrow(params); return set.problems.filter((p) => fits(set.id, p, f, done)); });
  const keys = problems.map((p) => progressKey(set.id, p.id));
  useEffect(() => { if (target) document.getElementById(`p-${target}`)?.scrollIntoView(); }, [set.id, target]);
  return (
    <Layout crumbs={[{ label: subject.name, to: href('s', subject.id) }, { label: categoryName[set.category], to: href('s', subject.id, set.category) }, { label: set.title }]}>
      <h1>{set.title}</h1>
      <div className="set-meta">
        <span>{setSubtitle(set)}</span>
        <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} />
        {problems.length < set.problems.length && <a className="show-all" href={href('s', subject.id, 'set', set.id)}>全{set.problems.length}題を表示</a>}
      </div>
      {!!set.sources?.length && <div className="pdf-buttons">{set.sources.map((s) => <PdfButton key={s.file + s.label} source={s} text={`${s.label}のPDF`} />)}</div>}
      {set.preface && <div className="preface"><Blocks blocks={set.preface} /></div>}
      {problems.length === 0 && <p className="empty">条件に合う問題はありません。</p>}
      <ProblemList key={set.id} setId={set.id} problems={problems} />
    </Layout>
  );
}
