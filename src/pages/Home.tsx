import { Layout, Progress } from '../components/Layout';
import { setsOf } from '../data';
import { subjects } from '../data/subjects';
import { setKeys } from '../lib/problems';
import { href } from '../lib/router';
import { useDone } from '../lib/store';

export function Home() {
  const done = useDone();
  return (
    <Layout>
      <h1 className="home-title">科目を選ぶ</h1>
      <ul className="subjects">
        {subjects.map((s) => {
          const keys = setsOf(s.id).flatMap(setKeys);
          return <li key={s.id}><a className="subject" href={href('s', s.id)}>
            <h2>{s.name}</h2>
            <Progress done={keys.filter((k) => done.has(k)).length} total={keys.length} bar />
          </a></li>;
        })}
      </ul>
    </Layout>
  );
}
