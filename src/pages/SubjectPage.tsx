import { Layout, Progress } from '../components/Layout';
import { formulas, setsOf } from '../data';
import type { Subject } from '../data/types';
import { setKeys } from '../lib/problems';
import { href } from '../lib/router';
import { useDone } from '../lib/store';

export function SubjectPage({ subject }: { subject: Subject }) {
  const done = useDone();
  const row = (category: 'past' | 'exercise', label: string, detail: string) => {
    const keys = setsOf(subject.id, category).flatMap(setKeys);
    return <a className="menu" href={href('s', subject.id, category)}>
      <strong>{label}</strong><span>{detail}</span>
      <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} />
    </a>;
  };
  const count = formulas[subject.id].reduce((n, u) => n + u.formulas.length, 0);
  return (
    <Layout crumbs={[{ label: subject.name }]}>
      <h1>{subject.name}</h1>
      <div className="menus">
        {row('past', '過去問', '年度・試験区分別')}
        {row('exercise', '授業演習・参考問題', '資料・授業回の順')}
        <a className="menu" href={href('s', subject.id, 'notes')}>
          <strong>講義資料</strong><span>単元ごとの解説</span>
        </a>
        <a className="menu" href={href('s', subject.id, 'formulas')}>
          <strong>公式一覧</strong><span>単元別</span><p className="progress-label">{count} 項目</p>
        </a>
      </div>
    </Layout>
  );
}
