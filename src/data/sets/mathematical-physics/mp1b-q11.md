---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: グリーン・ガウス・ストークスの定理
session: 11
course: 物理数学1B
title: 第11回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=9@40.9-56.4
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=22@31.4-58.1
answers: pdf
important: q1
---

# (1) | ガウスの定理・ストークスの定理
3次元ベクトル場 $\bm A$、閉曲面 $S$ で囲まれた3次元領域 $V$、閉曲線 $C$ を境界とする曲面 $S$ を考え、ガウスの定理とストークスの定理をナブラ演算子を使って書け。
@解答
ガウスの定理（外向き法線）、ストークスの定理（法線と境界の向きは右手系）：
$$\begin{aligned}\iint_S\bm A\cdot\bm n\,\dd S&=\iiint_V\nabla\cdot\bm A\,\dd V,\\\oint_C\bm A\cdot\dd\bm r&=\iint_S(\nabla\times\bm A)\cdot\bm n\,\dd S\end{aligned}$$

# (2) | グリーンの定理
$xy$ 平面上の曲線 $C$ で囲まれた領域 $R$ において、関数 $P(x,y),Q(x,y)$ とその偏微分 $\partial P/\partial y,\partial Q/\partial x$ が1価連続であるとき、平面におけるグリーンの定理を書け。
@解答
グリーンの定理（$C$ は正向き）：
$$\oint_C(P\,\dd x+Q\,\dd y)=\iint_R\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)\dd x\,\dd y$$

# (3) | グリーンの定理の利用
平面におけるグリーンの定理を用いて、次の線積分を求めよ。積分路 $C:x^2+y^2=1$ は反時計回りとする。
$$\begin{aligned}&I=\oint_C\Bigl[\left(2xye^{x^2}-x^2y-\frac43y^3-\cos y\right)\dd x+\\&\qquad\left(e^{x^2}+x^3+x\sin y+4x\right)\dd y\Bigr].\end{aligned}$$
@解答
$I=6\pi$
@途中式
$P=2xye^{x^2}-x^2y-\frac43y^3-\cos y,\ Q=e^{x^2}+x^3+x\sin y+4x$ とおく。
$$\begin{aligned}\partial_xQ-\partial_yP&=(2xe^{x^2}+3x^2+\sin y+4)\\&\quad-(2xe^{x^2}-x^2-4y^2+\sin y)\\&=4(x^2+y^2+1).\end{aligned}$$
グリーンの定理を用い、単位円板を極座標で積分する。
$$I=4\int_0^{2\pi}\int_0^1(r^2+1)r\,\dd r\,\dd\theta=8\pi\left(\frac14+\frac12\right)=6\pi$$
