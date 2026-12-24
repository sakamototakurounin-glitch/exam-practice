import type { Subject } from './types';

export const subjects: Subject[] = [
  { id: 'classical-mechanics', name: '古典力学', summary: '運動方程式・保存則・衝突・連成振動' },
  { id: 'linear-algebra', name: '線形代数', summary: 'ベクトル空間・線形写像・固有値・内積空間' },
  { id: 'calculus', name: '微分積分学', summary: '級数・偏微分・重積分',
    references: [{ label: '後期試験の問題のヒント', file: 'calculus/calc2-hints.pdf' }] },
  { id: 'mathematical-physics', name: '物理数学', summary: 'ベクトル解析・極座標・積分定理',
    references: [{ label: '期末の必要点（小テストの点別）', file: 'mathematical-physics/mp1b-points-table.pdf' }] },
];
