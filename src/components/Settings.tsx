import { useRef, useState } from 'react';

// 保存するキーと属性名。index.html でも、描画前に同じものを読む
const THEMES = [['light', 'ノーマル'], ['dark', 'ダーク'], ['christmas', 'クリスマス']] as const;
const SIZES = [['s', '小'], ['m', '中'], ['l', '大']] as const;
const root = document.documentElement;
// 選んでいないあいだは、端末のダーク設定と画面の幅に合わせる
const currentTheme = () => root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const currentSize = () => root.dataset.size ?? (matchMedia('(max-width: 640px)').matches ? 'm' : 'l');

const apply = (name: 'theme' | 'size', value: string) => {
  root.dataset[name] = value;
  try { localStorage.setItem(`exam-practice-${name}`, value); } catch { /* 保存できなくても表示は切り替える */ }
};

export function Settings() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [theme, setTheme] = useState(currentTheme);
  const [size, setSize] = useState(currentSize);
  const show = () => { setTheme(currentTheme()); setSize(currentSize()); dialog.current!.showModal(); };
  const close = () => dialog.current!.close();
  return (
    <>
      <button type="button" className="gear" aria-label="設定" onClick={show}>
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" stroke="currentColor" strokeWidth=".8" strokeLinejoin="round" fillRule="evenodd" aria-hidden="true"><path d="M10.25 4.71L10.30 1.84L13.70 1.84L13.75 4.71A7.5 7.5 0 0 1 15.92 5.61L15.92 5.61L17.98 3.61L20.39 6.02L18.39 8.08A7.5 7.5 0 0 1 19.29 10.25L19.29 10.25L22.16 10.30L22.16 13.70L19.29 13.75A7.5 7.5 0 0 1 18.39 15.92L18.39 15.92L20.39 17.98L17.98 20.39L15.92 18.39A7.5 7.5 0 0 1 13.75 19.29L13.75 19.29L13.70 22.16L10.30 22.16L10.25 19.29A7.5 7.5 0 0 1 8.08 18.39L8.08 18.39L6.02 20.39L3.61 17.98L5.61 15.92A7.5 7.5 0 0 1 4.71 13.75L4.71 13.75L1.84 13.70L1.84 10.30L4.71 10.25A7.5 7.5 0 0 1 5.61 8.08L5.61 8.08L3.61 6.02L6.02 3.61L8.08 5.61A7.5 7.5 0 0 1 10.25 4.71ZM12 8.7a3.3 3.3 0 1 0 0 6.6a3.3 3.3 0 1 0 0-6.6Z" /></svg>
      </button>
      <dialog ref={dialog} className="settings" aria-label="設定" onClick={(e) => { if (e.target === dialog.current) close(); }}>
        <div className="settings-body">
          <header><h2>設定</h2><button type="button" onClick={close}>閉じる</button></header>
          <fieldset>
            <legend>デザイン</legend>
            {THEMES.map(([value, label]) => <label key={value}>
              <input type="radio" name="theme" checked={theme === value} onChange={() => { apply('theme', value); setTheme(value); }} />
              <span className={`swatch ${value}`} aria-hidden="true" />{label}
            </label>)}
          </fieldset>
          <fieldset>
            <legend>文字の大きさ</legend>
            {SIZES.map(([value, label]) => <label key={value} className={`size-${value}`}>
              <input type="radio" name="size" checked={size === value} onChange={() => { apply('size', value); setSize(value); }} />{label}
            </label>)}
          </fieldset>
        </div>
      </dialog>
    </>
  );
}
