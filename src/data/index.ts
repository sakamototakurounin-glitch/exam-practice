import { SHOW_SAMPLES } from '../config';
import classicalMechanics from './formulas/classical-mechanics';
import linearAlgebra from './formulas/linear-algebra';
import calculus from './formulas/calculus';
import mathematicalPhysics from './formulas/mathematical-physics';
import { parseSet } from '../lib/parse';
import type { Category, FormulaUnit, ProblemSet, SubjectId } from './types';

// sets/ に .md を置くだけで自動的に読み込まれる
const real = import.meta.glob<string>('./sets/**/*.md', { eager: true, query: '?raw', import: 'default' });
const samples = import.meta.glob<string>('./samples/*.md', { eager: true, query: '?raw', import: 'default' });
const load = (files: Record<string, string>) =>
  Object.entries(files).map(([path, src]) => parseSet(path.split('/').pop()!.replace(/\.md$/, ''), src));
const showSamples = SHOW_SAMPLES || import.meta.env.VITE_SAMPLES === '1';

export const allSets: ProblemSet[] = [...load(real), ...(showSamples ? load(samples) : [])];
export const formulas: Record<SubjectId, FormulaUnit[]> = {
  'classical-mechanics': classicalMechanics,
  'linear-algebra': linearAlgebra,
  calculus,
  'mathematical-physics': mathematicalPhysics,
};

export const setsOf = (subject: SubjectId, category?: Category) =>
  allSets.filter((s) => s.subject === subject && (!category || s.category === category));
export const findSet = (id: string) => allSets.find((s) => s.id === id);
