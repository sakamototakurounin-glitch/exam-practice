import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { getDocument, GlobalWorkerOptions, type PDFPageProxy } from 'pdfjs-dist/legacy/build/pdf.min.mjs';
import type { PdfPart } from '../data/types';
import workerUrl from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';

GlobalWorkerOptions.workerSrc = workerUrl;
const asset = (dir: string) => new URL(`pdfjs/${dir}/`, document.baseURI).href;
const ZOOMS = [1, 1.5, 2, 3];
const MAX_WIDTH = 2400; // これ以上大きい画像は iPhone で描けないことがある

type Piece = PdfPart & { proxy: PDFPageProxy };

/** 1ページ、またはその一部。画面に近づいたら描き、離れたら消してメモリを空ける */
function Piece({ piece: { proxy, top = 0, bottom = 100 }, zoom, root }: { piece: Piece; zoom: number; root: HTMLElement }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const { width, height } = proxy.getViewport({ scale: 1 });
  const share = (bottom - top) / 100;
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { root, rootMargin: '100% 0px' });
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, [root]);
  useEffect(() => {
    if (!near) return;
    const el = box.current!, canvas = document.createElement('canvas');
    // 指で拡大しても粗くならないよう、画面の画素より細かく描く
    const scale = Math.min(MAX_WIDTH, el.clientWidth * Math.max(2, devicePixelRatio) * 1.3) / width;
    const viewport = proxy.getViewport({ scale, offsetY: -height * scale * top / 100 });
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height * share);
    const task = proxy.render({ canvas, viewport });
    // 描き終えてから差し替え、拡大したときに白く点滅させない
    task.promise.then(() => el.replaceChildren(canvas), () => { /* 途中で閉じた・離れた */ });
    return () => task.cancel();
  }, [near, proxy, width, height, top, share, zoom]);
  useEffect(() => {
    if (near) return;
    const old = box.current!.querySelector('canvas');
    if (old) { old.width = 0; old.remove(); }
  }, [near]);
  return <div ref={box} className="pdf-piece" style={{ aspectRatio: `${width} / ${height * share}` }} />;
}

/** 中に − か ＋ が入った虫眼鏡 */
const Lens = ({ plus }: { plus?: boolean }) => (
  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d={`M17 10a7 7 0 1 1-14 0a7 7 0 1 1 14 0M15 15l6 6M7 10h6${plus ? 'M10 7v6' : ''}`} />
  </svg>
);

export default function PdfViewer({ url, page, parts, title, onClose }: { url: string; page: number; parts?: PdfPart[]; title: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [body, setBody] = useState<HTMLDivElement | null>(null);
  const [pages, setPages] = useState<Piece[][]>();
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [current, setCurrent] = useState(parts ? 1 : page);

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
      .then((doc) => Promise.all((parts ?? Array.from({ length: doc.numPages }, (_, i): PdfPart => ({ page: i + 1 })))
        .map(async (p) => ({ ...p, proxy: await doc.getPage(p.page) }))))
      .then((all) => {
        if (!active) return;
        // 同じページから取った部分は、1枚にまとめる
        const sheets: Piece[][] = [];
        for (const p of all) if (sheets.at(-1)?.[0].page === p.page) sheets.at(-1)!.push(p); else sheets.push([p]);
        setPages(sheets);
      }, () => { if (active) setFailed(true); });
    return () => { active = false; void task.destroy(); };
  }, [url, parts]);

  useLayoutEffect(() => {
    if (pages && !parts) body?.querySelector(`[data-page="${page}"]`)?.scrollIntoView({ block: 'start' });
  }, [pages, body, page, parts]);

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
    // 見ている位置の目安。先頭では画面の上端、最後まで送ると下端になり、最後のページも必ず数えられる
    const { scrollTop, scrollHeight, clientHeight } = body!;
    const line = body!.getBoundingClientRect().top + clientHeight * Math.min(1, Math.max(0, scrollTop / Math.max(1, scrollHeight - clientHeight)));
    const seen = [...body!.querySelectorAll<HTMLElement>('[data-page]')].filter((e) => e.getBoundingClientRect().top <= line).at(-1);
    if (seen) setCurrent(Number(seen.dataset.page));
  };

  return (
    <dialog ref={dialog} className="pdf-dialog" aria-label={title} onCancel={(e) => { e.preventDefault(); onClose(); }} onClick={(e) => { if (e.target === dialog.current) onClose(); }}>
      <div className="pdf-frame">
        <header>
          <button type="button" className="pdf-zoom" aria-label="縮小" disabled={!pages || zoom === ZOOMS[0]} onClick={() => changeZoom(-1)}><Lens /></button>
          <button type="button" className="pdf-zoom" aria-label="拡大" disabled={!pages || zoom === ZOOMS.at(-1)} onClick={() => changeZoom(1)}><Lens plus /></button>
          <span className="pdf-count">{pages && `${current} / ${pages.length}`}</span>
          <button type="button" className="pdf-close" onClick={onClose}>閉じる</button>
        </header>
        <div className="pdf-body" ref={setBody} onScroll={track} tabIndex={0}>
          {!pages && <p role="status">{failed ? <>PDFを表示できませんでした。<a href={url} target="_blank" rel="noreferrer">別のタブで開く</a></> : '読み込み中…'}</p>}
          {body && pages?.map((sheet, i) => <div key={i} className="pdf-page" role="img" aria-label={`${i + 1}ページ`} data-page={i + 1} style={{ width: `${zoom * 100}%` }}>
            {sheet.map((p, k) => <Fragment key={k}>
              {p.label && p.label !== (sheet[k - 1] ?? pages[i - 1]?.at(-1))?.label && <p className="pdf-label">{p.label}</p>}
              <Piece piece={p} zoom={zoom} root={body} />
            </Fragment>)}
          </div>)}
        </div>
      </div>
    </dialog>
  );
}
