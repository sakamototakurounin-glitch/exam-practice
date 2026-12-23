import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getDocument, GlobalWorkerOptions, type PDFPageProxy } from 'pdfjs-dist/legacy/build/pdf.min.mjs';
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = workerUrl;
const asset = (dir: string) => new URL(`pdfjs/${dir}/`, document.baseURI).href;
const ZOOMS = [1, 1.5, 2, 3];
const MAX_WIDTH = 2400; // これ以上大きい画像は iPhone で描けないことがある

/** 1ページ。画面に近づいたら描き、離れたら消してメモリを空ける */
function Page({ page, number, zoom, root }: { page: PDFPageProxy; number: number; zoom: number; root: HTMLElement }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const { width, height } = page.getViewport({ scale: 1 });
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { root, rootMargin: '100% 0px' });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [root]);
  useEffect(() => {
    if (!near) return;
    const el = box.current!, canvas = document.createElement('canvas');
    // 指で拡大しても粗くならないよう、画面の画素より細かく描く
    const target = Math.min(MAX_WIDTH, el.clientWidth * Math.max(2, devicePixelRatio) * 1.3);
    const viewport = page.getViewport({ scale: target / width });
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    const task = page.render({ canvas, viewport });
    // 描き終えてから差し替え、拡大したときに白く点滅させない
    task.promise.then(() => el.replaceChildren(canvas), () => { /* 途中で閉じた・離れた */ });
    return () => task.cancel();
  }, [near, page, width, zoom]);
  useEffect(() => {
    if (near) return;
    const old = box.current!.querySelector('canvas');
    if (old) { old.width = 0; old.remove(); }
  }, [near]);
  return <div ref={box} className="pdf-page" role="img" aria-label={`${number}ページ`} data-page={number} style={{ aspectRatio: `${width} / ${height}`, width: `${zoom * 100}%` }} />;
}

export default function PdfViewer({ url, page, title, onClose }: { url: string; page: number; title: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [body, setBody] = useState<HTMLDivElement | null>(null);
  const [pages, setPages] = useState<PDFPageProxy[]>();
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [current, setCurrent] = useState(page);

  useEffect(() => {
    const el = dialog.current!, root = document.documentElement;
    if (!el.open) el.showModal();
    root.classList.add('pdf-open');
    return () => { root.classList.remove('pdf-open'); el.close(); };
  }, []);

  useEffect(() => {
    let active = true;
    const task = getDocument({ url: new URL(url, document.baseURI).href, cMapUrl: asset('cmaps'), standardFontDataUrl: asset('standard_fonts'), wasmUrl: asset('wasm') });
    task.promise
      .then((doc) => Promise.all(Array.from({ length: doc.numPages }, (_, i) => doc.getPage(i + 1))))
      .then((all) => { if (active) setPages(all); }, () => { if (active) setFailed(true); });
    return () => { active = false; void task.destroy(); };
  }, [url]);

  useLayoutEffect(() => {
    if (pages) body?.querySelector(`[data-page="${page}"]`)?.scrollIntoView({ block: 'start' });
  }, [pages, body, page]);

  // 拡大・縮小しても、見ていた場所を画面の中央に保つ
  const center = useRef<[number, number] | null>(null);
  const changeZoom = (step: number) => {
    const el = body!;
    center.current = [(el.scrollLeft + el.clientWidth / 2) / el.scrollWidth, (el.scrollTop + el.clientHeight / 2) / el.scrollHeight];
    setZoom(ZOOMS[ZOOMS.indexOf(zoom) + step]);
  };
  useLayoutEffect(() => {
    if (!center.current || !body) return;
    const [x, y] = center.current;
    body.scrollTo(x * body.scrollWidth - body.clientWidth / 2, y * body.scrollHeight - body.clientHeight / 2);
  }, [zoom, body]);

  const track = () => {
    const middle = body!.getBoundingClientRect().top + body!.clientHeight / 2;
    const seen = [...body!.querySelectorAll<HTMLElement>('[data-page]')].filter((e) => e.getBoundingClientRect().top <= middle).at(-1);
    if (seen) setCurrent(Number(seen.dataset.page));
  };

  return (
    <dialog ref={dialog} className="pdf-dialog" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === dialog.current) onClose(); }}>
      <div className="pdf-frame">
        <header>
          <button type="button" className="pdf-close" onClick={onClose}>閉じる</button>
          <span className="pdf-count">{pages && `${current} / ${pages.length}`}</span>
          <button type="button" className="pdf-zoom" aria-label="縮小" disabled={!pages || zoom === ZOOMS[0]} onClick={() => changeZoom(-1)}>−</button>
          <button type="button" className="pdf-zoom" aria-label="拡大" disabled={!pages || zoom === ZOOMS.at(-1)} onClick={() => changeZoom(1)}>＋</button>
        </header>
        <div className="pdf-body" ref={setBody} onScroll={track} tabIndex={0}>
          {!pages && <p role="status">{failed ? <>PDFを表示できませんでした。<a href={url} target="_blank" rel="noreferrer">別のタブで開く</a></> : '読み込み中…'}</p>}
          {body && pages?.map((p, i) => <Page key={i} page={p} number={i + 1} zoom={zoom} root={body} />)}
        </div>
      </div>
    </dialog>
  );
}
