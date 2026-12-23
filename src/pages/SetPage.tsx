import { useEffect } from 'react';
import { Layout, Progress } from '../components/Layout';
import { ProblemList } from '../components/ProblemView';
import { Blocks, PdfLink } from '../components/RichText';
import type { ProblemSet, Subject } from '../data/types';
import { setKeys, setSubtitle } from '../lib/problems';
import { href } from '../lib/router';
import { useDone } from '../lib/store';
import { categoryName } from './ListPage';

export function SetPage({ subject, set, target }: { subject: Subject; set: ProblemSet; target: string | null }) {
  const done = useDone();
  const keys = setKeys(set);
  useEffect(() => { if (target) document.getElementById(`p-${target}`)?.scrollIntoView(); }, [set.id, target]);
  return (
    <Layout crumbs={[{ label: subject.name, to: href('s', subject.id) }, { label: categoryName[set.category], to: href('s', subject.id, set.category) }, { label: set.title }]}>
      <h1>{set.title}</h1>
      <p className="set-meta">{setSubtitle(set)}</p>
      <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} />
      {!!set.sources?.length && <p className="pdf-links">{set.sources.map((s) =>
        <PdfLink key={s.file + s.label} source={s} />)}</p>}
      {set.preface && <div className="preface"><Blocks blocks={set.preface} /></div>}
      <ProblemList key={set.id} setId={set.id} problems={set.problems} />
    </Layout>
  );
}
