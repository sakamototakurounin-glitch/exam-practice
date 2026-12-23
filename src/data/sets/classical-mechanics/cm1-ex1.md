---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 質点系の運動
course: 期末試験対策 問題集
title: 大問1 重心・運動量と二質点の運動
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 1
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 10
answers: pdf
important: q1 q2
---

# A | ばねで結ばれた二質点 | 11/16 課題
質量 $m_1,m_2$ の質点P、Qがばね定数 $k$、自然長 $\ell$ の軽いばねで結ばれ、摩擦のない直線上を運動する。位置を $x_1,x_2$ とする（$x_2>x_1$ の範囲）。ただし $M=m_1+m_2$、換算質量 $\mu=m_1m_2/M$ とする。

## (1)
二つの運動方程式を書け。
@解答
$$m_1\ddot x_1=k(x-\ell),\qquad m_2\ddot x_2=-k(x-\ell).$$
@途中式
$x=x_2-x_1$ とし、ばねの伸び $x-\ell$ を用いる。

## (2)
重心座標 $X$ と相対座標 $x=x_2-x_1$ の運動方程式を求め、P、Qの位置を時間の関数として表せ。
@解答
運動方程式は $\ddot X=0$、$\mu\ddot x=-k(x-\ell)$。P、Qの位置は
$$x_1=X-\frac{m_2}Mx,\qquad x_2=X+\frac{m_1}Mx.$$
@途中式
$M=m_1+m_2$、$\mu=m_1m_2/M$、$X=(m_1x_1+m_2x_2)/M$ より $\ddot X=0$、(1)の差より $\mu\ddot x=-k(x-\ell)$。$\nu=\sqrt{k/\mu}$ とおくと
$$\begin{aligned}X&=X_0+V_Gt,\\x&=\ell+(x_0-\ell)\cos\nu t+\frac{u_0}\nu\sin\nu t.\end{aligned}$$
@解説
ここで $x_0=x(0),\ u_0=\dot x(0)$。初期値が指定されていないので一般解でよい。

## (3)
全運動エネルギーが $\frac12m_1\dot x_1^2+\frac12m_2\dot x_2^2=\frac12(m_1+m_2)\dot X^2+\frac12\mu\dot x^2$ となることを示せ。
@解答
$$K=\frac12M\dot X^2+\frac12\mu\dot x^2$$
@途中式
(2)の式から $\dot x_1=\dot X-(m_2/M)\dot x$、$\dot x_2=\dot X+(m_1/M)\dot x$。代入して展開すると交差項が相殺され、$\dot x^2$ の係数は $(m_1m_2^2+m_2m_1^2)/(2M^2)=\mu/2$ となる。

# B | 多質点系の運動量と運動エネルギー | 11/18 参考問題1
質点 $j$ の質量 $m_j$、位置 $\bm r_j$、運動量 $\bm p_j$、外力 $\bm F_j$、質点 $k$ が $j$ に及ぼす内力 $\bm F_{kj}$ とする。$m_j$ は一定、$\bm F_{jj}=0$ とする。

## (1)
質点1の運動方程式を書け。
@解答
$$\dot{\bm p}_1=\bm F_1+\sum_{k=1}^N\bm F_{k1}$$

## (2)
作用・反作用の法則による $\bm F_{kj}$ と $\bm F_{jk}$ の関係を書け。
@解答
$\bm F_{kj}=-\bm F_{jk}$

## (3)
全運動量 $\bm P=\sum_j\bm p_j$ の時間変化が外力の和に等しいことを示せ。
@解答
$$\frac{\dd\bm P}{\dd t}=\sum_j\bm F_j=\bm F_{\mathrm{ext}}$$
@途中式
全質点の運動方程式の和をとると内力が対ごとに打ち消し合うため、上の式になる。

## (4)
重心の位置ベクトル $\bm r_G$ を表せ。
@解答
$$\bm r_G=\frac1M\sum_jm_j\bm r_j$$
@途中式
全質量 $M=\sum_jm_j$ とおく。

## (5)
全運動量が全質量と重心速度の積に等しいことを示せ。
@解答
$$M\dot{\bm r}_G=\sum_jm_j\dot{\bm r}_j=\bm P$$
@途中式
重心の定義を時間で微分して、上の式を得る。

## (6)
(3)、(5)から重心の運動方程式を導け。
@解答
$$M\ddot{\bm r}_G=\bm F_{\mathrm{ext}}$$
@途中式
(5)の $M\dot{\bm r}_G=\bm P$ を時間で微分し、(3)を用いる。

## (7)
重心から質点への位置を $\bm r_j'$ とするとき $\sum_jm_j\dot{\bm r}_j'=0$ を示せ。
@解答
$\sum_jm_j\dot{\bm r}_j'=\bm0$
@途中式
$\bm r_j'=\bm r_j-\bm r_G$ なので $\sum_jm_j\bm r_j'=\bm0$。微分して $\sum_jm_j\dot{\bm r}_j'=\bm0$。

## (8)
(7)を用いて全運動エネルギーを重心の運動と相対運動のエネルギーの和に分けよ。
@解答
$$K=\frac12Mv_G^2+\frac12\sum_jm_j|\dot{\bm r}_j'|^2$$
@途中式
$\bm v_j=\bm v_G+\dot{\bm r}_j'$ を代入すると
$$\begin{aligned}K&=\frac12\sum_jm_j|\bm v_G+\dot{\bm r}_j'|^2\\&=\frac12M|\bm v_G|^2+\bm v_G\cdot\sum_jm_j\dot{\bm r}_j'+\frac12\sum_jm_j|\dot{\bm r}_j'|^2.\end{aligned}$$
(7)より中央の項は0である。したがって上の式になる。

# C | 人と板の運動 | 11/18 参考問題3
摩擦のない水平床上の長さ $\ell$、質量 $M$ の板の一端から他端まで質量 $m$ の人が歩く。初め人と板は静止し、板は水平に並進する。歩く方向を正とし、板の移動量を求めよ（人と板の間には摩擦がある）。
@解答
$$\Delta X=-\frac{m\ell}{M+m}$$
@途中式
板の重心を $X$、人の位置を $x$ とする。水平方向に外力がないため重心の位置は変化せず、$M\Delta X+m\Delta x=0$。人は板に対して $\ell$ だけ移動したので $\Delta x-\Delta X=\ell$。これらを連立して
$$\Delta X=-\frac{m\ell}{M+m},\qquad\Delta x=\frac{M\ell}{M+m}.$$
@解説
負号は、人の歩く向きと反対向きであることを示す。
