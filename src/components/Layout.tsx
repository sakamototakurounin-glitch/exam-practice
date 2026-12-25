import type { ReactNode } from 'react';
import { href } from '../lib/router';
import { Settings } from './Settings';

export type Crumb = { label: string; to?: string };
/** back は「戻る」の行き先。なければ1つ上のページ */
export const Layout = ({ crumbs = [], back, children }: { crumbs?: Crumb[]; back?: string; children: ReactNode }) => (
  <>
    <header className="site-head">
      <a className="brand" href={href()} aria-label="ホーム">
        <svg viewBox="0 0 24 24" width="36" height="36" fill="currentColor" aria-hidden="true"><path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z" /></svg>
      </a>
      <span className="sleigh" aria-hidden="true" />
      <Settings />
    </header>
    <main>
      {crumbs.length > 0 && <nav className="crumbs" aria-label="現在の位置">
        <a href={href()}>科目一覧</a>
        {crumbs.map((c) => c.to ? <a key={c.label} href={c.to}>{c.label}</a> : <span key={c.label} aria-current="page">{c.label}</span>)}
      </nav>}
      {children}
    </main>
    {/* 1つ上のページへ。リンクから直接開いたときも、サイトの外へ出ない */}
    {crumbs.length > 0 && <a className="back" href={back ?? crumbs.filter((c) => c.to).at(-1)?.to ?? href()}>戻る</a>}
  </>
);

/** bar を付けると、「3 / 10 題」の文字を出さず、線だけにする */
export const Progress = ({ done, total, bar }: { done: number; total: number; bar?: boolean }) => total === 0
  ? <p className="progress-label">問題は未登録です</p>
  : <div className="progress">
      <progress value={done} max={total} aria-label="学習の進み具合" />
      {!bar && <span className="progress-label">{done} / {total} 題</span>}
    </div>;
