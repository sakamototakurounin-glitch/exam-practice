import { lazy, Suspense, useEffect, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import type { SourcePdf } from '../data/types';

// PDF.js は大きいので、最初に PDF を開いたときに読み込む
const PdfViewer = lazy(() => import('./PdfViewer'));

/** 押すと、いまのページの上に PDF を重ねて表示する。閉じるボタンでも、ブラウザの「戻る」でも閉じる */
export function PdfButton({ source: { file, page, parts }, text }: { source: SourcePdf; text: string }) {
  const [open, setOpen] = useState(false);
  const url = `./pdfs/${file.split('/').map(encodeURIComponent).join('/')}`;
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('popstate', close);
    return () => window.removeEventListener('popstate', close);
  }, [open]);
  const show = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // 別タブで開く操作はそのまま通す
    e.preventDefault();
    history.pushState({ pdf: true }, '');
    setOpen(true);
  };
  return (
    <>
      <a className="pdf-button" href={url + (page ? `#page=${page}` : '')} onClick={show}>{text}</a>
      {open && createPortal(<Suspense fallback={null}><PdfViewer url={url} page={page ?? 1} parts={parts} title={text} onClose={() => history.back()} /></Suspense>, document.body)}
    </>
  );
}
