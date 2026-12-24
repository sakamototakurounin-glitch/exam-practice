import type { Subject } from './types';

export const subjects: Subject[] = [
  { id: 'classical-mechanics', name: '力学' },
  { id: 'linear-algebra', name: '線形代数' },
  { id: 'calculus', name: '微分積分学',
    references: [{ label: '後期試験の問題のヒント', file: 'calculus/calc2-hints.pdf' }] },
  { id: 'mathematical-physics', name: '物理数学1B',
    references: [{ label: '期末の必要点（小テストの点別）', file: 'mathematical-physics/mp1b-points-table.pdf' }] },
];
