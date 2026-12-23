import { useSyncExternalStore } from 'react';

// GitHub Pages で再読み込みしても 404 にならないよう、# 以降で画面を切り替える
export interface Route { path: string[]; params: URLSearchParams }
const parse = (hash: string): Route => {
  const [p, q = ''] = hash.replace(/^#\/?/, '').split('?');
  return { path: p.split('/').filter(Boolean).map(decodeURIComponent), params: new URLSearchParams(q) };
};
const subscribe = (l: () => void) => { window.addEventListener('hashchange', l); return () => window.removeEventListener('hashchange', l); };
export const useRoute = () => parse(useSyncExternalStore(subscribe, () => location.hash));
export const href = (...parts: string[]) => `#/${parts.map(encodeURIComponent).join('/')}`;
