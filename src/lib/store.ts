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
const save = (value: Record<string, string>) => localStorage.setItem(PROGRESS_KEY, JSON.stringify({ version: 2, done: value } satisfies Saved));
const read = () => load(PROGRESS_KEY) ?? {};

const old = load(PROGRESS_KEY) ? null : load(OLD_KEY);
let done = old ? migrateProgress(old, allSets) : read();
if (old) try { save(done); } catch { /* 保存できなければ次に開いたときにもう一度移す */ }
let snapshot: ReadonlySet<string> = new Set(Object.keys(done));
const listeners = new Set<() => void>();
const emit = () => { snapshot = new Set(Object.keys(done)); listeners.forEach((l) => l()); };

window.addEventListener('storage', (e) => { if (e.key === PROGRESS_KEY || e.key === null) { done = read(); emit(); } });

export function setDone(key: string, value: boolean) {
  done = read(); // 別タブでの変更を消さない
  if (value) done[key] ??= new Date().toISOString(); else delete done[key];
  try { save(done); }
  catch { alert('学習記録を保存できませんでした。ブラウザの保存領域を確認してください。'); done = read(); }
  emit();
}

export const useDone = () =>
  useSyncExternalStore((l) => { listeners.add(l); return () => { listeners.delete(l); }; }, () => snapshot);
