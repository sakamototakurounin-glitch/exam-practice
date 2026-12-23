import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '行列・行列式・階数', formulas: [
    { name: '積の転置・行列式', tex: r`(AB)^{\mathsf T}=B^{\mathsf T}A^{\mathsf T},\quad\det(AB)=\det A\,\det B`, vars: [['A,B', '行列'], [r`{}^{\mathsf T}`, '転置']], condition: r`転置は積 $AB$ が定義できればよい。行列式は $A,B$ が同じ次数の正方行列のとき。` },
    { name: '余因子展開（第 i 行）', tex: r`\det A=\sum_{j=1}^n(-1)^{i+j}a_{ij}\,M_{ij}`, vars: [['a_{ij}', r`$(i,j)$ 成分`], ['M_{ij}', r`第 $i$ 行と第 $j$ 列を除いた小行列式`]], condition: r`$A$ は $n$ 次正方行列。どの行（列）で展開しても同じ値。` },
    { name: '2次の逆行列', tex: r`\begin{bmatrix}a&b\\c&d\end{bmatrix}^{-1}=\frac1{ad-bc}\begin{bmatrix}d&-b\\-c&a\end{bmatrix}`, vars: [['ad-bc', '行列式']], condition: r`$ad-bc\ne0$。一般の次数では、正則であることと $\det A\ne0$ が同値。` },
    { name: '解の存在条件', tex: r`A\boldsymbol x=\boldsymbol b\ \text{が解をもつ}\iff\operatorname{rank}A=\operatorname{rank}(A\mid\boldsymbol b)`, vars: [['A', r`$m\times n$ 係数行列`], [r`(A\mid\boldsymbol b)`, '拡大係数行列']], condition: r`解がただ1つなのは、さらに $\operatorname{rank}A=n$ のとき。` },
    { name: '階数の性質', tex: r`\operatorname{rank}A^{\mathsf T}=\operatorname{rank}A,\quad\operatorname{rank}(AB)\le\min(\operatorname{rank}A,\operatorname{rank}B)`, vars: [['A,B', '行列']], condition: r`$B$ が正則なら $\operatorname{rank}(AB)=\operatorname{rank}A$、$A$ が正則なら $\operatorname{rank}(AB)=\operatorname{rank}B$。` },
  ] },
  { unit: 'ベクトル空間', formulas: [
    { name: '部分空間の条件', tex: r`\boldsymbol 0\in W,\quad\boldsymbol u,\boldsymbol v\in W\ \Rightarrow\ \alpha\boldsymbol u+\beta\boldsymbol v\in W`, vars: [['W', r`ベクトル空間 $V$ の部分集合`], [r`\alpha,\beta`, '任意のスカラー']], condition: r`両方を満たすとき、$W$ は $V$ の部分空間。` },
    { name: '一次独立', tex: r`c_1\boldsymbol a_1+\cdots+c_k\boldsymbol a_k=\boldsymbol 0\ \Rightarrow\ c_1=\cdots=c_k=0`, vars: [[r`\boldsymbol a_i`, 'ベクトル'], ['c_i', 'スカラー']], condition: r`$\mathbb R^n$ のベクトルなら、並べた行列の階数が $k$ であることと同値。$k=n$ なら、行列式が $0$ でないことと同値。` },
    { name: '零空間・行空間・列空間の次元', tex: r`\dim N(A)=n-\operatorname{rank}A,\quad\dim R(A)=\dim C(A)=\operatorname{rank}A`, vars: [['N(A)', r`$A\boldsymbol x=\boldsymbol 0$ の解空間`], ['R(A),C(A)', '行・列ベクトルが張る空間']], condition: r`$A$ は $m\times n$ 行列。行簡約形の零でない行が $R(A)$ の基底、主成分のある列に当たる元の $A$ の列が $C(A)$ の基底になる。` },
    { name: '和空間', tex: r`W_1+W_2=\{\boldsymbol w_1+\boldsymbol w_2\mid\boldsymbol w_1\in W_1,\ \boldsymbol w_2\in W_2\}`, vars: [['W_1,W_2', '部分空間']], condition: r`それぞれを張るベクトルを合わせたものが、$W_1+W_2$ を張る。` },
    { name: '直和の条件', tex: r`\begin{aligned}&V=W_1\oplus\cdots\oplus W_r\\&\iff\dim V=\dim W_1+\cdots+\dim W_r\end{aligned}`, vars: [['W_i', r`$V$ の部分空間`], [r`\oplus`, '直和（和の表し方が一意）']], condition: r`$V=W_1+\cdots+W_r$ のとき。$r=2$ なら $W_1\cap W_2=\{\boldsymbol 0\}$ とも同値。` },
  ] },
  { unit: '線形写像と表現行列', formulas: [
    { name: '線形写像', tex: r`f(\alpha\boldsymbol u+\beta\boldsymbol v)=\alpha f(\boldsymbol u)+\beta f(\boldsymbol v)`, vars: [[r`f:V\to W`, '写像'], [r`\alpha,\beta`, '任意のスカラー']], condition: r`$f(\boldsymbol 0)\ne\boldsymbol 0$ なら線形写像でない。` },
    { name: '次元定理', tex: r`\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f`, vars: [[r`f:V\to W`, '線形写像'], [r`\operatorname{Ker}f`, r`核（$f(\boldsymbol x)=\boldsymbol 0$ となる $\boldsymbol x$ の全体）`], [r`\operatorname{Im}f`, '像']], condition: r`$V$ が有限次元。` },
    { name: '単射・全射の判定', tex: r`f\text{ が単射}\iff\operatorname{Ker}f=\{\boldsymbol 0\},\quad f\text{ が全射}\iff\operatorname{Im}f=W`, vars: [[r`f:V\to W`, '線形写像']], condition: r`$V$ から $V$ 自身への線形変換（有限次元）では、単射・全射・可逆・$0$ が固有値でないことがすべて同値。` },
    { name: '表現行列', tex: r`(f(\boldsymbol a_1),\dots,f(\boldsymbol a_n))=(\boldsymbol b_1,\dots,\boldsymbol b_m)A`, vars: [[r`\boldsymbol a_j,\ \boldsymbol b_i`, r`$V,W$ の基底`], ['A', r`第 $j$ 列が $f(\boldsymbol a_j)$ の座標`]], condition: r`座標で表すと $[f(\boldsymbol x)]=A[\boldsymbol x]$。標準基底のときの $A$ を標準行列という。` },
    { name: '基底変換と座標', tex: r`(\boldsymbol a_1',\dots,\boldsymbol a_n')=(\boldsymbol a_1,\dots,\boldsymbol a_n)P,\quad[\boldsymbol x]=P[\boldsymbol x]'`, vars: [['P', '新基底の旧基底での座標を並べた行列'], [r`[\boldsymbol x],\ [\boldsymbol x]'`, '旧基底・新基底での座標']], condition: r`逆向きの基底変換行列は $P^{-1}$。` },
    { name: '基底変換と表現行列', tex: r`A'=Q^{-1}AP,\quad A'=P^{-1}AP\ (V=W)`, vars: [[r`A,\ A'`, '旧基底・新基底での表現行列'], ['P,Q', r`$V,W$ の基底変換行列`]], condition: '2つ目は、線形変換で定義域と値域に同じ基底をとる場合。' },
  ] },
  { unit: '固有値と対角化', formulas: [
    { name: '固有値・固有ベクトル', tex: r`A\boldsymbol x=\lambda\boldsymbol x\ (\boldsymbol x\ne\boldsymbol 0)\iff\det(A-\lambda I)=0`, vars: [[r`\lambda`, '固有値'], [r`\boldsymbol x`, '固有ベクトル'], ['I', r`単位行列（$E$ とも書く）`]], condition: r`$A$ は正方行列。固有ベクトルは $(A-\lambda I)\boldsymbol x=\boldsymbol 0$ の零でない解。` },
    { name: 'トレース・行列式と固有値', tex: r`\operatorname{tr}A=\sum_{i=1}^n\lambda_i,\qquad\det A=\prod_{i=1}^n\lambda_i`, vars: [[r`\lambda_i`, '固有値']], condition: '固有値は複素数の範囲で、重複度を込めて数える。' },
    { name: '対角化', tex: r`P^{-1}AP=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad A^k=P\operatorname{diag}(\lambda_1^k,\dots,\lambda_n^k)P^{-1}`, vars: [['P', '固有ベクトルを列に並べた行列']], condition: r`一次独立な固有ベクトルが $n$ 本あるときに限る。固有値がすべて異なれば必ず可能。実数上では、固有値がすべて実数であることも必要。` },
    { name: 'ケーリー・ハミルトンの定理（2次）', tex: r`A^2-(\operatorname{tr}A)A+(\det A)I=O`, vars: [['A', '2次正方行列']], condition: r`2次の固有多項式は $\lambda^2-(\operatorname{tr}A)\lambda+\det A$。` },
  ] },
  { unit: '内積空間', formulas: [
    { name: '直線・平面への正射影', tex: r`\text{直線}:\ \frac{(\boldsymbol a,\boldsymbol d)}{(\boldsymbol d,\boldsymbol d)}\boldsymbol d,\quad\text{平面}:\ \boldsymbol a-\frac{(\boldsymbol a,\boldsymbol n)}{(\boldsymbol n,\boldsymbol n)}\boldsymbol n`, vars: [[r`\boldsymbol d`, '直線の方向ベクトル'], [r`\boldsymbol n`, '平面の法線ベクトル']], condition: '直線・平面は原点を通る。' },
    { name: '正射影・折り返しの行列', tex: r`\text{正射影}:\ I-\frac{\boldsymbol n\boldsymbol n^{\mathsf T}}{\boldsymbol n^{\mathsf T}\boldsymbol n},\quad\text{折り返し}:\ I-\frac{2\boldsymbol n\boldsymbol n^{\mathsf T}}{\boldsymbol n^{\mathsf T}\boldsymbol n}`, vars: [[r`\boldsymbol n`, '平面の法線ベクトル（列ベクトル）']], condition: '原点を通る平面への正射影と、その平面に関する折り返しの標準行列。' },
    { name: 'グラム・シュミットの直交化', tex: r`\boldsymbol u_k=\boldsymbol a_k-\sum_{j=1}^{k-1}(\boldsymbol a_k,\boldsymbol e_j)\boldsymbol e_j,\qquad\boldsymbol e_k=\frac{\boldsymbol u_k}{\|\boldsymbol u_k\|}`, vars: [[r`\boldsymbol a_k`, '元の基底'], [r`\boldsymbol e_k`, '得られる正規直交基底']], condition: r`$\boldsymbol a_1,\dots,\boldsymbol a_n$ が一次独立。内積は $\int_{-1}^1f(x)g(x)\,dx$ などでもよい。` },
    { name: '直交補空間', tex: r`\dim W+\dim W^\perp=\dim V,\quad(W^\perp)^\perp=W`, vars: [[r`W^\perp`, r`$W$ のすべての元と直交するベクトルの全体`]], condition: r`$V$ は有限次元の内積空間。$W=\langle\boldsymbol a_1,\dots,\boldsymbol a_r\rangle$ なら、$(\boldsymbol a_i,\boldsymbol x)=0$ をすべて満たす $\boldsymbol x$ を求める。` },
  ] },
  { unit: '直交行列と2次曲線', formulas: [
    { name: '直交行列', tex: r`Q^{\mathsf T}Q=I,\quad Q^{-1}=Q^{\mathsf T},\quad(Q\boldsymbol x,Q\boldsymbol y)=(\boldsymbol x,\boldsymbol y)`, vars: [['Q', '列ベクトルが正規直交基底になる実正方行列']], condition: r`行列式は $\pm1$。` },
    { name: '平面の回転と折り返し', tex: r`R(\theta)=\begin{bmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{bmatrix},\quad S(\alpha)=\begin{bmatrix}\cos2\alpha&\sin2\alpha\\\sin2\alpha&-\cos2\alpha\end{bmatrix}`, vars: [[r`R(\theta)`, r`原点まわりの角 $\theta$ の回転`], [r`S(\alpha)`, r`方向角 $\alpha$ の直線に関する折り返し`]], condition: r`直線は原点を通る。合成は $S(\beta)S(\alpha)=R(2(\beta-\alpha))$（右側が先）。` },
    { name: '実対称行列の直交対角化', tex: r`Q^{\mathsf T}AQ=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\qquad Q^{\mathsf T}Q=I`, vars: [['Q', '正規直交な固有ベクトルを並べた直交行列']], condition: r`$A$ は実対称行列。固有値はすべて実数で、異なる固有値の固有ベクトルは直交する。` },
    { name: '2次形式の標準形', tex: r`\boldsymbol x^{\mathsf T}A\boldsymbol x=\sum_{i=1}^n\lambda_iy_i^2,\qquad\boldsymbol x=Q\boldsymbol y`, vars: [[r`\lambda_i`, r`$A$ の固有値`], ['Q', r`$A$ を対角化する直交行列`]], condition: r`$A$ は実対称行列。$ax^2+2bxy+cy^2$ なら $A=\begin{bmatrix}a&b\\b&c\end{bmatrix}$。2次曲線は、このあと平行移動で1次の項を消す。` },
  ] },
  { unit: '複素行列', formulas: [
    { name: '随伴行列と行列の種類', tex: r`\begin{aligned}\text{エルミート}&:\ A^*=A\\\text{歪エルミート}&:\ A^*=-A\\\text{ユニタリ}&:\ A^*A=I\\\text{正規}&:\ A^*A=AA^*\end{aligned}`, vars: [[r`A^*=\overline A^{\mathsf T}`, '随伴行列（複素共役の転置）']], condition: r`$(AB)^*=B^*A^*$。エルミート・歪エルミート・ユニタリ行列は、どれも正規行列。` },
    { name: '正規行列のユニタリ対角化', tex: r`U^*AU=\operatorname{diag}(\lambda_1,\dots,\lambda_n),\quad U^*U=I`, vars: [['U', '正規直交な固有ベクトルを並べたユニタリ行列']], condition: r`$A$ が正規行列であることと同値。$A$ がユニタリ行列なら、固有値の絶対値はすべて $1$。` },
  ] },
];
export default units;
