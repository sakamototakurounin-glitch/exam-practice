import { useEffect } from 'react';
import { Layout } from '../components/Layout';
import { Text } from '../components/RichText';
import { findSet, setsOf } from '../data';
import { notesOf } from '../data/notes';
import type { Subject } from '../data/types';
import type { NoteBlock } from '../lib/note';
import { lessonOf, lessonTitle } from '../lib/problems';
import { href } from '../lib/router';

const Body = ({ blocks }: { blocks: NoteBlock[] }) => blocks.map((b, i) => {
  switch (b.type) {
    case 'h2': return <h2 key={i}><Text src={b.text} /></h2>;
    case 'h3': return <h3 key={i}><Text src={b.text} /></h3>;
    case 'p': return <div key={i} className="para"><Text src={b.text} /></div>;
    case 'list': return <ul key={i}>{b.items.map((x) => <li key={x}><div className="para"><Text src={x} /></div></li>)}</ul>;
    case 'figure': return <figure key={i}><img src={`./figures/${b.file}`} alt="" loading="lazy" /><figcaption>{b.caption}</figcaption></figure>;
    case 'box': return <section key={i} className={`note-box ${{ 例題: 'example', 注意: 'caution', まとめ: 'summary' }[b.kind]}`}>
      <h3><span className="kind">{b.kind}</span>{b.title && <Text src={b.title} />}</h3>
      <Body blocks={b.blocks} />
    </section>;
  }
});

/** 参考書。id がなければ単元の一覧 */
export default function NotePage({ subject, id, target }: { subject: Subject; id?: string; target?: string | null }) {
  // 図が後から出ると位置がずれるので、図がそろってからもう一度合わせる
  useEffect(() => {
    const el = target && document.getElementById(target);
    if (!el) return;
    let on = true;
    const stop = () => { on = false; };
    const go = () => { if (on) el.scrollIntoView(); };
    go();
    const images = [...document.querySelectorAll<HTMLImageElement>('.note img')];
    Promise.allSettled(images.map((i) => { i.loading = 'eager'; return i.decode(); })).then(go);
    // 先に自分で動かしたら、もう動かさない
    const events = ['wheel', 'touchstart', 'keydown'];
    events.forEach((e) => window.addEventListener(e, stop, { once: true }));
    return () => { stop(); events.forEach((e) => window.removeEventListener(e, stop)); };
  }, [target]);
  const notes = notesOf(subject.id);
  const crumbs = [{ label: subject.name, to: href('s', subject.id) }];
  if (!id) return (
    <Layout crumbs={[...crumbs, { label: '参考書' }]}>
      <h1>参考書</h1>
      <ol className="note-list">{notes.map((n) => <li key={n.id} className="set-card">
        <a href={href('s', subject.id, 'notes', n.id)}><strong>{n.order}. {n.title}</strong><span>{n.summary}</span></a>
      </li>)}</ol>
    </Layout>
  );
  const at = notes.findIndex((n) => n.id === id), note = notes[at];
  const back = href('s', subject.id, 'notes');
  if (!note) return <Layout crumbs={[...crumbs, { label: '参考書', to: back }]}><h1>ページが見つかりません</h1></Layout>;
  // 宿題と小テストのように1つのページにまとまるものは、1回だけ出す
  const links = new Map(note.sets.map((s) => {
    const set = findSet(s)!, lesson = lessonOf(set, setsOf(subject.id, set.category));
    return [lesson[0].id, `${set.course?.startsWith('教科書演習') ? `${set.course} ` : ''}${lessonTitle(lesson)}`];
  }));
  return (
    <Layout crumbs={[...crumbs, { label: '参考書', to: back }, { label: note.title }]}>
      <article className="note">
        <h1>{note.order}. {note.title}</h1>
        <p className="note-lead">{note.summary}</p>
        <Body blocks={note.blocks} />
        {links.size > 0 && <><h2 id="problems">この単元の問題</h2><div className="note-links">{[...links].map(([s, title]) => <a key={s} href={`${href('s', subject.id, 'set', s)}?note=${encodeURIComponent(note.id)}`}>{title}</a>)}</div></>}
      </article>
      <nav className="note-nav" aria-label="前後の単元">
        {[at - 1, at + 1].map((k) => notes[k] && <a key={k} href={href('s', subject.id, 'notes', notes[k].id)}><span>{k < at ? '前の単元' : '次の単元'}</span>{notes[k].title}</a>)}
      </nav>
    </Layout>
  );
}
