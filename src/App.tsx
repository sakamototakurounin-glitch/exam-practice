import { lazy, Suspense, useEffect } from 'react';
import { Layout } from './components/Layout';
import { findSet } from './data';
import { subjects } from './data/subjects';
import { href, useRoute } from './lib/router';
import { FormulaPage } from './pages/FormulaPage';
import { Home } from './pages/Home';
import { ListPage } from './pages/ListPage';
import { SetPage } from './pages/SetPage';
import { SubjectPage } from './pages/SubjectPage';

// 文章が多いので、参考書を開いたときに読み込む
const NotePage = lazy(() => import('./pages/NotePage'));

export function App() {
  const { path, params } = useRoute();
  const target = params.get('p');
  const where = path.join('/');
  useEffect(() => { if (!target) window.scrollTo(0, 0); }, [where, target]);

  if (path.length === 0) return <Home />;
  const subject = path[0] === 's' ? subjects.find((s) => s.id === path[1]) : undefined;
  if (subject) {
    const page = path[2];
    if (!page) return <SubjectPage subject={subject} />;
    if (page === 'past' || page === 'exercise') return <ListPage key={where} subject={subject} category={page} />;
    if (page === 'formulas') return <FormulaPage key={where} subject={subject} />;
    if (page === 'notes') return <Suspense fallback={<Layout crumbs={[{ label: subject.name, to: href('s', subject.id) }]}><p className="empty">読み込み中…</p></Layout>}><NotePage key={where} subject={subject} id={path[3]} target={target} /></Suspense>;
    const set = page === 'set' ? findSet(path[3] ?? '') : undefined;
    if (set && set.subject === subject.id) return <SetPage key={`${where}?${params}`} subject={subject} set={set} params={params} />;
  }
  return <Layout><h1>ページが見つかりません</h1><p><a href={href()}>科目一覧へ戻る</a></p></Layout>;
}
