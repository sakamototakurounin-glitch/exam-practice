---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 重積分・線積分・面積分
session: 5
course: 物理数学1B
title: 第5週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=4@20.0-38.1
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=12@52.2-84.2
answers: pdf
---

# 大問1 | 二重積分
第1象限で曲線 $y=x^2$ と直線 $y=1$ に挟まれる領域 $D$ に対し、次の二重積分を計算せよ。
$$\iint_D1\,\dd x\,\dd y,\qquad\iint_D(x+y)\,\dd x\,\dd y.$$
@解答
順に $\displaystyle\frac23,\quad\frac{13}{20}$
@途中式
領域は $D=\{(x,y):0\le x\le1,\ x^2\le y\le1\}$。$y$ から積分する。
$$\iint_D1\,\dd x\,\dd y=\int_0^1(1-x^2)\,\dd x=\frac23$$

$$\iint_D(x+y)\,\dd x\,\dd y=\int_0^1\left[x(1-x^2)+\frac{1-x^4}2\right]\dd x=\frac{13}{20}$$

# 大問2 | 二重積分
座標軸と直線 $2x+y=2$ に囲まれる第1象限の三角形領域 $D$ に対して、$\displaystyle\iint_Dxy\,\dd x\,\dd y$ を求めよ。
@解答
$\displaystyle\frac16$
@途中式
三角形は $0\le x\le1,\ 0\le y\le2(1-x)$。
$$\begin{aligned}&\iint_Dxy\,\dd x\,\dd y=\int_0^1\int_0^{2(1-x)}xy\,\dd y\,\dd x\\&=2\int_0^1x(1-x)^2\,\dd x=\frac16\end{aligned}$$

# 大問3 | 三重積分
3つの座標平面 $x=0,y=0,z=0$ と、3点 $(3,0,0),(0,2,0),(0,0,2)$ を通る平面 $z=g(x,y)$ に囲まれる領域 $V$ において、三重積分 $\displaystyle\iiint_Vx\,\dd V$ を求めよ。
@解答
$\displaystyle\frac32$
@途中式
切片形より平面は $\frac x3+\frac y2+\frac z2=1$、すなわち $z=2-\frac23x-y$。よって
$$\begin{aligned}\iiint_Vx\,\dd V&=\int_0^3\int_0^{2-2x/3}\int_0^{2-2x/3-y}x\,\dd z\,\dd y\,\dd x\\&=\frac12\int_0^3x\left(2-\frac23x\right)^2\dd x=\frac32\end{aligned}$$
