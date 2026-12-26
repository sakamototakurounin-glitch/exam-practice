import { useEffect, useState } from 'react';
import { Layout, Progress } from '../components/Layout';
import { ProblemList } from '../components/ProblemView';
import { PdfButton } from '../components/PdfButton';
import { Blocks } from '../components/RichText';
import type { ProblemSet, Subject } from '../data/types';
import { setsOf } from '../data';
import { fits, lessonOf, lessonPdfs, lessonTitle, progressKey, readNarrow, setSubtitle, subOf } from '../lib/problems';
import { href } from '../lib/router';
import { useDone, useLiked } from '../lib/store';
import { categoryName } from './ListPage';

/** 1回分の問題。同じ授業回の宿題と小テストは、このページに続けて出す */
export function SetPage({ subject, set, params }: { subject: Subject; set: ProblemSet; params: URLSearchParams }) {
  const done = useDone(), liked = useLiked();
  const target = params.get('p');
  // 参考書から来たときは、「戻る」でその単元の、問題を選んだ所へ戻る
  const note = params.get('note');
  // 一覧で絞った条件に合う大問だけを出す。開いた時点で決め、学習済みやいいねを変えてもその場では消さない
  const [{ lesson, title, sections, pdfs }] = useState(() => {
    const f = readNarrow(params), lesson = lessonOf(set, setsOf(subject.id, set.category));
    const shown = lesson.filter((s) => !f.kind || subOf(s) === f.kind);
    const sections = shown.map((s) => ({ set: s, problems: s.problems.filter((p) => fits(s.id, p, f, done, liked)) })).filter((s) => s.problems.length > 0);
    return { lesson, title: lessonTitle(lesson, shown), sections, pdfs: lessonPdfs(shown) };
  });
  const merged = lesson.length > 1;
  const keys = sections.flatMap(({ set: s, problems }) => problems.map((p) => progressKey(s.id, p.id)));
  const total = lesson.reduce((n, s) => n + s.problems.length, 0);
  useEffect(() => { if (target) document.getElementById(`p-${set.id}-${target}`)?.scrollIntoView(); }, [set.id, target]);
  return (
    <Layout crumbs={[{ label: subject.name, to: href('s', subject.id) }, { label: categoryName[set.category], to: href('s', subject.id, set.category) }, { label: title }]} back={note ? `${href('s', subject.id, 'notes', note)}?p=problems` : undefined}>
      <h1>{title}</h1>
      <div className="set-meta">
        <span>{setSubtitle(set, merged)}</span>
        <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} />
        {keys.length < total && <a className="show-all" href={href('s', subject.id, 'set', set.id) + (note ? `?note=${encodeURIComponent(note)}` : '')}>全{total}題を表示</a>}
      </div>
      {pdfs.length > 0 && <div className="pdf-buttons">{pdfs.map((s) => <PdfButton key={s.file + s.label} source={s} text={`${s.label}のPDF`} />)}</div>}
      {sections.length === 0 && <p className="empty">条件に合う問題はありません。</p>}
      {sections.map(({ set: s, problems }) => <section key={s.id} className="kind" data-set={s.id}>
        {merged && <h2>{subOf(s)}</h2>}
        {s.preface && <div className="preface"><Blocks blocks={s.preface} /></div>}
        <ProblemList setId={s.id} problems={problems} />
      </section>)}
    </Layout>
  );
}
