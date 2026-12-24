import { parseNote, type Note } from '../lib/note';
import type { SubjectId } from './types';

// notes/<科目ID>/<番号>-<名前>.md を置くだけで自動的に読み込まれる
const files = import.meta.glob<string>('./notes/*/*.md', { eager: true, query: '?raw', import: 'default' });
const notes: Note[] = Object.entries(files).map(([path, src]) => parseNote(path, src)).sort((a, b) => a.order - b.order);
export const notesOf = (subject: SubjectId) => notes.filter((n) => n.subject === subject);
