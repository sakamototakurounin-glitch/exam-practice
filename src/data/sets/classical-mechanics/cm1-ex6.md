---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 弾性衝突
unitOrder: 3
course: 期末試験対策 問題集
title: 大問6 弾性衝突・スイングバイ
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 6
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 17
answers: pdf
---

# A | 実験室系と重心系での散乱 | 12/7 参考問題1
静止している粒子1（質量 $m_1$）に、粒子2（質量 $m_2$）が $+x$ 方向に速度 $\bm v_0$ で弾性衝突する。

## (1)
実験室系で見た重心速度を求めよ。
@解答
$$\bm v_G=\frac{m_2}M\bm v_0$$
@途中式
$M=m_1+m_2$ とおく。

## (2)
衝突前の重心系での速度 $\bm V_1,\bm V_2$ を求めよ。
@解答
$$\bm V_1=-\frac{m_2}M\bm v_0,\quad\bm V_2=\frac{m_1}M\bm v_0$$
@途中式
$M=m_1+m_2$ とおく。

## (3)
衝突後も各粒子の重心系での速さが変わらないことを示せ。
@解答
$p'=p$ となり、両粒子の重心系での速さは変化しない。
@途中式
重心系の全運動量は衝突前後で0。従って $m_1|\bm V_1|=m_2|\bm V_2|=p$、衝突後も同様に $p'$ とおく。運動エネルギー保存より
$$\frac{p^2}2\left(\frac1{m_1}+\frac1{m_2}\right)=\frac{p'^2}2\left(\frac1{m_1}+\frac1{m_2}\right).$$

## (4)
粒子2の散乱角 $\phi$（重心系）と $\Phi$（実験室系）の関係を示せ。
@解答
$$\tan\Phi=\frac{\sin\phi}{\cos\phi+m_2/m_1}$$
@途中式
重心系で衝突後の粒子2の速度は $(V_2\cos\phi,V_2\sin\phi)$（$V_2=m_1v_0/M$）。実験室系での速度は重心速度を加えたものなので
$$(v_{2x}',v_{2y}')=V_2(\cos\phi+m_2/m_1,\sin\phi).$$
@解説
角度の象限は速度成分の符号から決める。速度0では散乱角は定義されない。

## (5)
$m_1=m_2$ の場合に $\Phi=\phi/2$ となることを示せ（粒子2が衝突後に静止する場合を除く）。
@解答
$\Phi=\phi/2$
@途中式
等質量なら
$$\begin{aligned}\bm v_2'&=V_2(1+\cos\phi,\sin\phi)\\&=2V_2\cos(\phi/2)(\cos(\phi/2),\sin(\phi/2)).\end{aligned}$$
$0\le\phi<\pi$ の場合、係数が正なので $\Phi=\phi/2$。

## (6)
$m_1=m_2=m$ で粒子2の実験室系での散乱角 $\Phi=30^\circ$ であった。粒子1の散乱角と粒子2が失う運動エネルギーを、実験室系の保存則と重心系からの変換の2通りで求めよ。
@解答
粒子1は粒子2と反対側に $60^\circ$ 散乱される。粒子2のエネルギー損失は
$$\frac12mv_0^2-\frac12m(v_2')^2=\frac18mv_0^2\quad（初期値の25\%）.$$
@途中式
**方法1：実験室系**
運動量保存と運動エネルギー保存より $\bm v_0=\bm v_1'+\bm v_2',\ v_0^2=v_1'^2+v_2'^2$。運動量の式の両辺を2乗しエネルギーの式と比較すると $\bm v_1'\cdot\bm v_2'=0$。よって粒子1は粒子2と反対側に $60^\circ$ 散乱される。
$$\begin{gathered}v_2'\sin30^\circ=v_1'\sin60^\circ,\\v_0=v_2'\cos30^\circ+v_1'\cos60^\circ.\end{gathered}$$
これを解いて $v_1'=v_0/2,\ v_2'=\sqrt3v_0/2$。

**方法2：重心系**
$\Phi=30^\circ$ より (5) から $\phi=60^\circ$。重心速度は $(v_0/2,0)$。重心系では両粒子の速度は反対向きで、大きさはともに $v_0/2$ である。従って
$$\begin{aligned}\bm v_2'&=\frac{v_0}2(1+\cos60^\circ,\sin60^\circ)=\frac{v_0}4(3,\sqrt3),\\\bm v_1'&=\frac{v_0}2(1-\cos60^\circ,-\sin60^\circ)=\frac{v_0}4(1,-\sqrt3).\end{aligned}$$
粒子1の散乱角は粒子2と反対側に $60^\circ$、粒子2の速さは $\sqrt3v_0/2$。エネルギー損失も方法1と一致する。

# B | 惑星によるスイングバイ | 12/7 参考問題2
惑星が太陽に対して $-x$ 方向に速度 $V$ で等速運動する。十分遠方での探査機（質量 $m$）の惑星に対する入射・離脱速度を $\bm u_i,\bm u_f$ とし、両者のなす角を $\theta$ とする。図の対称な配置で太陽から見た運動エネルギーの変化を求めよ。
![原点 O から右上へ u_i、左上へ u_f の矢印。どちらも x 軸との角が α で、2本のなす角が θ。惑星の速度 V は左向き](classical-mechanics/cm1-exercises-swingby.png)
@解答
$$\Delta K=2mVu_0\cos\alpha=2mVu_0\sin(\theta/2)$$
@途中式
惑星の重力による力学的エネルギーが惑星系では保存される。前後とも十分遠方なので $|\bm u_i|=|\bm u_f|=u_0$。太陽系の速度は $\bm v_{i,f}=\bm V+\bm u_{i,f}$ だから
$$\begin{aligned}\Delta K&=\frac m2(|\bm V+\bm u_f|^2-|\bm V+\bm u_i|^2)\\&=m\bm V\cdot(\bm u_f-\bm u_i).\end{aligned}$$
図の配置で
$$\begin{gathered}\bm V=(-V,0),\\\bm u_i=u_0(\cos\alpha,\sin\alpha),\quad\bm u_f=u_0(-\cos\alpha,\sin\alpha).\end{gathered}$$
$\theta=\pi-2\alpha$ より上の式になる。

# C | 一直線上の弾性衝突 | 12/7 課題
質量 $m_1,m_2$ の2球が一直線上で弾性衝突する。実験室系での初速度を $v_1>v_2$ とし、重心系での衝突前後の速度 $V_1,V_2,V_1',V_2'$ と、実験室系での衝突後の速度 $v_1',v_2'$ を求めよ。
@解答
重心系では
$$\begin{gathered}V_1=\frac{m_2(v_1-v_2)}M,\quad V_2=-\frac{m_1(v_1-v_2)}M,\\V_1'=-V_1,\quad V_2'=-V_2.\end{gathered}$$
実験室系での衝突後の速度は
$$\begin{gathered}v_1'=\frac{(m_1-m_2)v_1+2m_2v_2}{m_1+m_2},\\v_2'=\frac{2m_1v_1+(m_2-m_1)v_2}{m_1+m_2}.\end{gathered}$$
@途中式
重心速度 $v_G=(m_1v_1+m_2v_2)/M$ とおくと、$V_1=v_1-v_G$、$V_2=v_2-v_G$。
弾性衝突で速さが保存され、1次元では衝突後に向きが反転するから $V_1'=-V_1,\ V_2'=-V_2$。実験室系に戻すと、$v_1',v_2'$ を得る。
