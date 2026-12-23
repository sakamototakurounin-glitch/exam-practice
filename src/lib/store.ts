import { useSyncExternalStore } from 'react';

// 学習記録。形式を変えるときはキーの版を上げ、旧キーからの移行処理を書くこと。
export const PROGRESS_KEY = 'exam-practice-progress-v1';
interface Saved { version: 1; done: Record<string, string> }

function read(): Record<string, string> {
  try {
    const v = JSON.parse(localStorage.getItem(PROGRESS_KEY) ?? 'null') as Saved | null;
    return v && typeof v.done === 'object' && v.done ? v.done : {};
  } catch { return {}; }
}

let done = read();
let snapshot: ReadonlySet<string> = new Set(Object.keys(done));
const listeners = new Set<() => void>();
const emit = () => { snapshot = new Set(Object.keys(done)); listeners.forEach((l) => l()); };

window.addEventListener('storage', (e) => { if (e.key === PROGRESS_KEY || e.key === null) { done = read(); emit(); } });

export function setDone(keys: string[], value: boolean) {
  done = read(); // 別タブでの変更を消さない
  for (const k of keys) { if (value) done[k] ??= new Date().toISOString(); else delete done[k]; }
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify({ version: 1, done } satisfies Saved)); }
  catch { alert('学習記録を保存できませんでした。ブラウザの保存領域を確認してください。'); done = read(); }
  emit();
}

export const useDone = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l); }; }, () => snapshot);
