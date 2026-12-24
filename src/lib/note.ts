import type { SubjectId } from '../data/types';

/** 講義資料の1かたまり。box は例題・注意・まとめの囲み */
export type NoteBlock =
  | { type: 'h2' | 'h3' | 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'figure'; file: string; caption: string }
  | { type: 'box'; kind: '例題' | '注意' | 'まとめ'; title: string; blocks: NoteBlock[] };
export interface Note { id: string; subject: SubjectId; order: number; title: string; summary: string; sets: string[]; blocks: NoteBlock[] }

/** 数式の後の助詞や単位、閉じ括弧の後の助詞が行の頭に来ないよう、前とつなぐ。「第 $n$」の間も切らない */
export const keepTogether = (s: string) => s.startsWith('$$') ? s : s
  .replace(/\$ (?=[ぁ-ん次個倍項軸行列級])/g, '$\u00a0').replace(/第 (?=\$)/g, '第\u00a0').replace(/([」）])(?=[ぁ-ん])/g, '$1\u2060');

function parseBlocks(lines: string[], where: string): NoteBlock[] {
  const blocks: NoteBlock[] = [];
  let text: string[] = [], items: string[] = [];
  const flush = () => {
    if (text.length) blocks.push({ type: 'p', text: text.join('\n') });
    if (items.length) blocks.push({ type: 'list', items });
    text = []; items = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const s = lines[i];
    const head = s.match(/^(##|###) (.+)$/), box = s.match(/^:::(例題|注意|まとめ) ?(.*)$/), fig = s.match(/^!\[(.+)\]\((.+)\)$/);
    if (!s.trim()) flush();
    else if (head) { flush(); blocks.push({ type: head[1] === '##' ? 'h2' : 'h3', text: head[2] }); }
    else if (fig) { flush(); blocks.push({ type: 'figure', caption: fig[1], file: fig[2] }); }
    else if (box) {
      flush();
      const end = lines.indexOf(':::', i);
      if (end < 0) throw new Error(`${where}: 「${s}」が ::: で閉じていません`);
      blocks.push({ type: 'box', kind: box[1] as '例題', title: box[2], blocks: parseBlocks(lines.slice(i + 1, end), where) });
      i = end;
    } else if (s.startsWith('- ')) { if (text.length) flush(); items.push(keepTogether(s.slice(2))); }
    else if (/^(:::|#)/.test(s)) throw new Error(`${where}: 読めない行「${s}」`);
    else { if (items.length) flush(); text.push(keepTogether(s)); }
  }
  flush();
  return blocks;
}

/** path は「…/<科目ID>/<番号>-<名前>.md」 */
export function parseNote(path: string, src: string): Note {
  const [file, subject] = path.split('/').reverse();
  const id = file.replace(/\.md$/, '');
  const m = src.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${path}: 先頭の --- がありません`);
  const head = Object.fromEntries(m[1].split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  if (!head.title || !head.summary) throw new Error(`${path}: title と summary が必要です`);
  return {
    id, subject: subject as SubjectId, order: parseInt(id), title: head.title, summary: head.summary,
    sets: (head.sets ?? '').split(',').map((s) => s.trim()).filter(Boolean), blocks: parseBlocks(m[2].split('\n'), path),
  };
}
