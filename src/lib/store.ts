import { useSyncExternalStore } from 'react';
import { allSets } from '../data';
import { migrateProgress } from './problems';

// 学習記録。形式を変えるときはキーの版を上げ、旧キーからの移行処理を書くこと。
// v1 は小問ごと、v2 は大問ごと。v1 の記録は消さずに残す。
export const PROGRESS_KEY = 'exam-practice-progress-v2';
const OLD_KEY = 'exam-practice-progress-v1';
interface Saved { version: 2; done: Record<string, string> }

function load(key: string): Record<string, string> | null {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? 'null') as Saved | null;
    return v && typeof v.done === 'object' && v.done ? v.done : null;
  } catch { return null; }
}
const save = (key: string, value: Record<string, string>) => localStorage.setItem(key, JSON.stringify({ version: 2, done: value } satisfies Saved));

/** 大問ごとの印（学習済み・いいね）を localStorage に保存する */
function createMarks(key: string, name: string, first?: Record<string, string>) {
  const read = () => load(key) ?? {};
  let marks = first ?? read();
  let snapshot: ReadonlySet<string> = new Set(Object.keys(marks));
  const listeners = new Set<() => void>();
  const emit = () => { snapshot = new Set(Object.keys(marks)); listeners.forEach((l) => l()); };
  window.addEventListener('storage', (e) => { if (e.key === key || e.key === null) { marks = read(); emit(); } });
  return {
    set(id: string, value: boolean) {
      marks = read(); // 別タブでの変更を消さない
      if (value) marks[id] ??= new Date().toISOString(); else delete marks[id];
      try { save(key, marks); }
      catch { alert(`${name}を保存できませんでした。ブラウザの保存領域を確認してください。`); marks = read(); }
      emit();
    },
    use: () => useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l); }; }, () => snapshot),
  };
}

const old = load(PROGRESS_KEY) ? null : load(OLD_KEY);
const moved = old ? migrateProgress(old, allSets) : undefined;
if (moved) try { save(PROGRESS_KEY, moved); } catch { /* 保存できなければ次に開いたときにもう一度移す */ }
export const { set: setDone, use: useDone } = createMarks(PROGRESS_KEY, '学習記録', moved);
export const { set: setLiked, use: useLiked } = createMarks('exam-practice-likes-v1', 'いいね');
