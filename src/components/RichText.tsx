import katex from 'katex';
import { Fragment, memo, useLayoutEffect, useRef, type ReactNode } from 'react';
import type { Block } from '../data/types';
import { TEX_MACROS, tokenize, type Token } from '../lib/richtext';

const figure = (path: string) => `./figures/${path.split('/').map(encodeURIComponent).join('/')}`;

/** 幅に収まらない別行数式を、読める大きさまで縮める。それでも長いものは横スクロールになる。 */
const MIN_SCALE = 0.62;
function useFit(enabled: boolean, tex: string) {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = ref.current, inner = el?.querySelector('.katex'), parent = el?.parentElement;
    if (!enabled || !el || !inner || !parent) return;
    const width = () => inner.getBoundingClientRect().width;
    let seen = '';
    const state = () => `${parent.clientWidth}/${width()}`;
    const fit = () => {
      if (state() === seen) return;
      // 文字幅は大きさに正確には比例しないので、毎回等倍に戻して測る（縮めた幅から逆算すると大きさが揺れ続ける）
      el.style.fontSize = '';
      let scale = 1;
      for (let i = 0; i < 6 && el.scrollWidth > el.clientWidth && scale > MIN_SCALE; i++) {
        scale = Math.max(MIN_SCALE, Math.min(scale * el.clientWidth / el.scrollWidth, scale - 0.002));
        el.style.fontSize = `${scale}em`;
      }
      seen = state();
    };
    fit();
    // 画面幅の変化と、数式フォントの読み込みによる幅の変化に追従する
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    observer.observe(inner);
    return () => observer.disconnect();
  }, [enabled, tex]);
  return ref;
}

/** 画面に出る文字数。途中で折らない短い数式かどうかの目安にする。長い数式まで折らないと、手前の行の字の間が空きすぎる */
const SHORT = 8;
const shownLength = (html: string) => html.slice(html.indexOf('katex-html')).replace(/^[^>]*>|<[^>]*>|[\s\u200b]|&nbsp;/g, '').length;

export const Tex = memo(({ tex, display = false }: { tex: string; display?: boolean }) => {
  const ref = useFit(display, tex);
  const html = katex.renderToString(tex, { displayMode: display, throwOnError: false, strict: 'ignore', macros: TEX_MACROS });
  return <span ref={ref} className={display ? 'tex-display' : shownLength(html) > SHORT ? 'tex-inline' : 'tex-inline short'} tabIndex={display ? 0 : undefined} dangerouslySetInnerHTML={{ __html: html }} />;
});

// 数式の直後の句読点や閉じ括弧だけが次の行に落ちないよう、数式の側に含める
const closingMark = (t?: Token) => (t?.type === 'text' && t.value.match(/^[、。，．）」：]+/)?.[0]) || '';
// 開き括弧だけが行の終わりに残らないよう、同じく数式の側に含める
const OPENING = /[（「]$/;
const opening = (t?: Token) => { const mark = t?.type === 'text' && t.value.match(OPENING)?.[0]; return mark ? `\\text{${mark}}` : ''; };
const closing = (t?: Token) => { const mark = closingMark(t); return mark && `\\text{${mark}}`; };

export const Text = memo(({ src }: { src: string }) => (
  <>
    {tokenize(src).map((t, i, all) => {
      if (t.type === 'inline') return <Tex key={i} tex={opening(all[i - 1]) + t.value + closing(all[i + 1])} />;
      if (t.type === 'display') return <Tex key={i} tex={t.value} display />;
      if (t.type === 'bold') return <strong key={i}><Text src={t.value} /></strong>;
      if (t.type === 'illegible') return <mark key={i} className="illegible">判読不能{t.value && `：${t.value}`}</mark>;
      // 別行数式はそれ自体で改行されるので、前後の改行1つは取り除く
      let text = t.value.slice(all[i - 1]?.type === 'inline' ? closingMark(t).length : 0);
      if (all[i - 1]?.type === 'display') text = text.replace(/^\n/, '');
      if (all[i + 1]?.type === 'display') text = text.replace(/\n$/, '');
      if (all[i + 1]?.type === 'inline') text = text.replace(OPENING, '');
      return <Fragment key={i}>{text}</Fragment>;
    })}
  </>
));

/** lead は最初の段落の先頭に、行を変えずに置く見出し */
export const Blocks = ({ blocks, lead }: { blocks: Block[]; lead?: ReactNode }) => (
  <>
    {typeof blocks[0] !== 'string' && lead}
    {blocks.map((b, i) => typeof b === 'string'
      ? <div key={i} className="para">{i === 0 && lead}<Text src={b} /></div>
      : <figure key={i}>
          <img src={figure(b.figure)} alt={b.alt} loading="lazy" />
          {b.caption && <figcaption>{b.caption}</figcaption>}
        </figure>)}
  </>
);
