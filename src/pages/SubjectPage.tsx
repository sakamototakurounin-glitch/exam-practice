import { Layout, Progress } from '../components/Layout';
import { setsOf } from '../data';
import type { Subject } from '../data/types';
import { setKeys } from '../lib/problems';
import { href } from '../lib/router';
import { useDone } from '../lib/store';

export function SubjectPage({ subject }: { subject: Subject }) {
  const done = useDone();
  const row = (category: 'past' | 'exercise', label: string) => {
    const keys = setsOf(subject.id, category).flatMap(setKeys);
    return <a className="menu" href={href('s', subject.id, category)}>
      <strong>{label}</strong>
      <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} bar />
    </a>;
  };
  return (
    <Layout crumbs={[{ label: subject.name }]}>
      <h1>{subject.name}</h1>
      <div className="menus">
        {row('past', '過去問')}
        {row('exercise', '授業演習・参考問題')}
        <a className="menu" href={href('s', subject.id, 'notes')}>
          <strong>参考書</strong>
        </a>
        <a className="menu" href={href('s', subject.id, 'formulas')}>
          <strong>公式一覧</strong>
        </a>
      </div>
    </Layout>
  );
}
