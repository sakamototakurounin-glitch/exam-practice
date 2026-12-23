import { useState, type ReactNode } from 'react';
import { href } from '../lib/router';

const THEME_KEY = 'exam-practice-theme';
const isDark = () => (document.documentElement.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')) === 'dark';

function ThemeButton() {
  const [dark, setDark] = useState(isDark);
  const change = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* 保存できなくても表示は切り替える */ }
    setDark(!dark);
  };
  return <button type="button" className="theme" onClick={change}>{dark ? 'ライト表示' : 'ダーク表示'}</button>;
}

export type Crumb = { label: string; to?: string };
export const Layout = ({ crumbs = [], children }: { crumbs?: Crumb[]; children: ReactNode }) => (
  <>
    <header className="site-head">
      <a className="brand" href={href()} aria-label="ホーム">
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M12 3 2 12h3v9h5v-6h4v6h5v-9h3z" /></svg>
      </a>
      <ThemeButton />
    </header>
    <main>
      {crumbs.length > 0 && <nav className="crumbs" aria-label="現在の位置">
        <a href={href()}>科目一覧</a>
        {crumbs.map((c) => c.to ? <a key={c.label} href={c.to}>{c.label}</a> : <span key={c.label} aria-current="page">{c.label}</span>)}
      </nav>}
      {children}
    </main>
    {/* 1つ上のページへ。リンクから直接開いたときも、サイトの外へ出ない */}
    {crumbs.length > 0 && <a className="back" href={crumbs.filter((c) => c.to).at(-1)?.to ?? href()}>戻る</a>}
  </>
);

export const Progress = ({ done, total }: { done: number; total: number }) => total === 0
  ? <p className="progress-label">問題は未登録です</p>
  : <div className="progress">
      <progress value={done} max={total} aria-label="学習の進み具合" />
      <span className="progress-label">{done} / {total} 題</span>
    </div>;
