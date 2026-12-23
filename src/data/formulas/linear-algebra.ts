import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '行列と行列式', formulas: [
    { name: '積の転置・逆行列', tex: r`(AB)^{\mathsf T}=B^{\mathsf T}A^{\mathsf T},\qquad (AB)^{-1}=B^{-1}A^{-1}`, vars: [['A,B', '行列'], [r`{}^{\mathsf T}`, '転置']], condition: r`転置は積 $AB$ が定義できればよい。逆行列は $A,B$ がともに同じ次数の正則行列のとき。` },
    { name: '行列式の性質', tex: r`\det(AB)=\det A\,\det B,\quad \det A^{\mathsf T}=\det A,\quad \det(cA)=c^n\det A`, vars: [['n', '行列の次数'], ['c', 'スカラー']], condition: r`$A,B$ は $n$ 次正方行列。` },
    { name: '余因子展開（第 i 行）', tex: r`\det A=\sum_{j=1}^n(-1)^{i+j}a_{ij}\,M_{ij}`, vars: [[r`a_{ij}`, r`$(i,j)$ 成分`], [r`M_{ij}`, r`第 $i$ 行と第 $j$ 列を除いた小行列式`]], condition: r`$A$ は $n$ 次正方行列。どの行（列）で展開しても同じ値。` },
    { name: '逆行列', tex: r`A^{-1}=\frac1{\det A}\,\widetilde A,\qquad (\widetilde A)_{ij}=(-1)^{i+j}M_{ji}`, vars: [[r`\widetilde A`, '余因子行列（添字の順に注意）']], condition: r`$\det A\ne0$（正則であることと同値）。` },
  ] },
  { unit: '連立1次方程式と階数', formulas: [
    { name: '解の存在条件', tex: r`A\boldsymbol x=\boldsymbol b\ \text{が解をもつ}\iff \operatorname{rank}A=\operatorname{rank}(A\mid\boldsymbol b)`, vars: [['A', r`$m\times n$ 係数行列`], [r`(A\mid\boldsymbol b)`, '拡大係数行列']], condition: r`解がただ1つなのは、さらに $\operatorname{rank}A=n$ のとき。解の自由度は $n-\operatorname{rank}A$。` },
    { name: 'クラメルの公式', tex: r`x_j=\frac{\det A_j}{\det A}`, vars: [[r`A_j`, r`$A$ の第 $j$ 列を $\boldsymbol b$ に置き換えた行列`]], condition: r`$A$ が正方行列で $\det A\ne0$。` },
  ] },
  { unit: 'ベクトル空間と線形写像', formulas: [
    { name: '線形独立', tex: r`c_1\boldsymbol v_1+\cdots+c_k\boldsymbol v_k=\boldsymbol 0\ \Rightarrow\ c_1=\cdots=c_k=0`, vars: [[r`\boldsymbol v_i`, 'ベクトル'], [r`c_i`, 'スカラー']], condition: r`$\mathbb R^n$ の $n$ 本のベクトルでは、並べた行列の行列式が $0$ でないことと同値。` },
    { name: '次元定理', tex: r`\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f`, vars: [['f:V\\to W', '線形写像'], [r`\operatorname{Ker}f`, '核'], [r`\operatorname{Im}f`, '像']], condition: r`$V$ が有限次元。` },
    { name: '和空間の次元', tex: r`\dim(W_1+W_2)=\dim W_1+\dim W_2-\dim(W_1\cap W_2)`, vars: [[r`W_1,W_2`, '部分空間']], condition: r`有限次元。$W_1\cap W_2=\{\boldsymbol 0\}$ のとき直和。` },
    { name: '基底の変換と表現行列', tex: r`B=P^{-1}AP`, vars: [['A,B', '旧基底・新基底での表現行列'], ['P', '新基底を旧基底で表した係数を列に並べた行列']], condition: r`$V$ から $V$ 自身への線形変換で、定義域と値域に同じ基底をとる。` },
  ] },
  { unit: '固有値と対角化', formulas: [
    { name: '固有値・固有ベクトル', tex: r`A\boldsymbol x=\lambda\boldsymbol x\ (\boldsymbol x\ne\boldsymbol 0)\iff\det(A-\lambda I)=0`, vars: [[r`\lambda`, '固有値'], [r`\boldsymbol x`, '固有ベクトル']], condition: r`$A$ は正方行列。` },
    { name: 'トレース・行列式と固有値', tex: r`\operatorname{tr}A=\sum_{i=1}^n\lambda_i,\qquad \det A=\prod_{i=1}^n\lambda_i`, vars: [[r`\lambda_i`, '固有値']], condition: '固有値は複素数の範囲で、重複度を込めて数える。' },
    { name: '対角化', tex: r`P^{-1}AP=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad A^k=P\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k)P^{-1}`, vars: [['P', '固有ベクトルを列に並べた行列']], condition: r`線形独立な固有ベクトルが $n$ 本あるときに限る。固有値がすべて異なれば必ず可能。` },
    { name: 'ケイリー・ハミルトンの定理', tex: r`\varphi_A(A)=O,\qquad 2\text{次}:\ A^2-(\operatorname{tr}A)A+(\det A)I=O`, vars: [[r`\varphi_A(\lambda)=\det(\lambda I-A)`, '固有多項式']], condition: '任意の正方行列。' },
  ] },
  { unit: '内積空間と2次形式', formulas: [
    { name: 'シュワルツの不等式', tex: r`|(\boldsymbol a,\boldsymbol b)|\le\|\boldsymbol a\|\,\|\boldsymbol b\|`, vars: [[r`(\cdot,\cdot)`, '内積'], [r`\|\cdot\|`, '内積から決まる長さ']], condition: r`等号は $\boldsymbol a,\boldsymbol b$ が線形従属のとき、かつそのときに限る。` },
    { name: 'グラム・シュミットの直交化', tex: r`\boldsymbol u_k=\boldsymbol a_k-\sum_{j=1}^{k-1}(\boldsymbol a_k,\boldsymbol e_j)\boldsymbol e_j,\qquad \boldsymbol e_k=\frac{\boldsymbol u_k}{\|\boldsymbol u_k\|}`, vars: [[r`\boldsymbol a_k`, '元の基底'], [r`\boldsymbol e_k`, '得られる正規直交基底']], condition: r`$\boldsymbol a_1,\dots,\boldsymbol a_n$ が線形独立。複素内積では内積の線形な側をそろえる（ここでは第1成分について線形）。` },
    { name: '実対称行列の直交対角化', tex: r`Q^{\mathsf T}AQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad Q^{\mathsf T}Q=I`, vars: [['Q', '正規直交な固有ベクトルを並べた直交行列']], condition: r`$A$ は実対称行列。固有値はすべて実数で、異なる固有値の固有ベクトルは直交する。` },
    { name: '2次形式の標準形', tex: r`\boldsymbol x^{\mathsf T}A\boldsymbol x=\sum_{i=1}^n\lambda_iy_i^2,\qquad \boldsymbol x=Q\boldsymbol y`, vars: [[r`\lambda_i`, r`$A$ の固有値`]], condition: r`$A$ は実対称行列。すべての $\lambda_i>0$ が正定値の条件。` },
  ] },
];
export default units;
