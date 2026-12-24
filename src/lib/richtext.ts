/** 問題・公式データで使える TeX の略記 */
export const TEX_MACROS = {
  '\\dd': '\\mathrm{d}', '\\eh': '\\hat{\\bm e}', '\\ih': '\\hat{\\bm i}', '\\jh': '\\hat{\\bm j}', '\\kh': '\\hat{\\bm k}', '\\rh': '\\hat{\\bm r}',
};

export type Token =
  | { type: 'text' | 'bold' | 'illegible' | 'inline' | 'display'; value: string };

const PATTERN = /(\$\$[\s\S]+?\$\$|\$(?:\\[\s\S]|[^$\\])+\$|\[\[判読不能(?::[^\]]*)?\]\]|\*\*[^*]+\*\*)/g;

/**
 * 「,\\quad」や「⇒」で並べた公式を、狭い画面で折り返せるよう式ごとに分ける。
 * 括弧や環境（aligned・cases など）の内側では分けない。
 */
export function splitFormula(tex: string): string[] {
  const parts: string[] = [];
  let depth = 0, start = 0;
  for (const m of tex.matchAll(/\\begin\{|\\end\{|\\left(?![a-zA-Z])|\\right(?![a-zA-Z])|\\[{}]|[{}]|,\s*\\q?quad(?![a-zA-Z])|\\ (?=\\Rightarrow)/g)) {
    const t = m[0];
    // 続く } で必ず 1 戻るため、\begin{ は +2（差し引き +1）、\end{ は 0（差し引き -1）になる
    if (t === '\\begin{') depth += 2;
    else if (t === '\\end{') continue;
    else if (t === '\\left') depth += 1;
    else if (t === '\\right') depth -= 1;
    else if (t === '{') depth += 1;
    else if (t === '}') depth -= 1;
    else if (depth === 0 && t !== '\\{' && t !== '\\}') {
      parts.push(tex.slice(start, m.index));
      start = m.index + t.length;
    }
  }
  return [...parts, tex.slice(start)].map((s) => s.trim()).filter(Boolean);
}

/** 本文の文字列を文章・数式・判読不能マークに分ける */
export function tokenize(src: string): Token[] {
  return src.split(PATTERN).filter(Boolean).map((s): Token => {
    if (s.startsWith('$$') && s.endsWith('$$') && s.length > 4) return { type: 'display', value: s.slice(2, -2).trim() };
    if (s.startsWith('$') && s.endsWith('$') && s.length > 2) return { type: 'inline', value: s.slice(1, -1) };
    if (s.startsWith('[[判読不能')) return { type: 'illegible', value: s.slice(6, -2).replace(/^:/, '') };
    if (s.startsWith('**') && s.endsWith('**') && s.length > 4) return { type: 'bold', value: s.slice(2, -2) };
    return { type: 'text', value: s };
  });
}

/**
 * 文を大まかな文節に分ける。ひらがなの後に漢字・カタカナ・英数字・開き括弧が来るところを切れ目とみなす。
 * 「打ち消す」「求め方」のような複合語の中では切らない
 */
export const phrases = (text: string): string[] =>
  text.replace(/([ぁ-ん])([一-龠々ァ-ヶA-Za-z0-9（「])/g, '$1\u200b$2')
    .replace(/([いきぎしちりみびえけせめれべげ])\u200b(?=[方消除返込替換直合切])/g, '$1').split('\u200b');
