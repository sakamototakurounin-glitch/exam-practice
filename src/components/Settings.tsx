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
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" fillRule="evenodd" aria-hidden="true"><path d="M10.200 2h3.600l.55 2.700a7.600 7.600 0 0 1 1.900 1.100l2.600-.9 1.800 3.100-2.050 1.800a7.600 7.600 0 0 1 0 2.400l2.050 1.800-1.800 3.100-2.600-.9a7.600 7.600 0 0 1-1.900 1.100L13.800 22h-3.600l-.55-2.700a7.600 7.600 0 0 1-1.900-1.100l-2.600.9-1.800-3.100 2.050-1.800a7.600 7.600 0 0 1 0-2.400L3.350 8l1.800-3.100 2.600.9a7.600 7.600 0 0 1 1.900-1.100zM12 8.400a3.600 3.600 0 1 0 0 7.200 3.600 3.600 0 0 0 0-7.200z" /></svg>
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
