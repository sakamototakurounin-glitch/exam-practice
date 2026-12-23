---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 重積分・線積分・面積分
session: 5
course: 物理数学1B
title: 第5回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=8@58.3-66.7
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=21@18.4-31.7
answers: pdf
---

# (1) | 二重積分
座標軸と直線 $x+y=1$ で囲まれる第1象限の三角形領域で $f(x,y)=x+y$ を積分せよ。
@解答
$\displaystyle\frac13$
@途中式
$0\le x\le1,\ 0\le y\le1-x$ だから
$$\int_0^1\int_0^{1-x}(x+y)\,\dd y\,\dd x=\frac12\int_0^1(1-x^2)\,\dd x=\frac13$$

# (2) | 三重積分
3点 $(1,0,0),(0,1,0),(0,0,3)$ を通る平面 $z=g(x,y)$ と3つの座標平面 $x=0,y=0,z=0$ で囲まれた領域で、$f(x,y,z)=1$ を積分せよ（三重積分）。
@解答
$\displaystyle\frac12$
@途中式
平面は $z=3-3x-3y$。積分範囲は $0\le x\le1,\ 0\le y\le1-x,\ 0\le z\le3(1-x-y)$。
$$\int_0^1\int_0^{1-x}\int_0^{3(1-x-y)}1\,\dd z\,\dd y\,\dd x=\frac32\int_0^1(1-x)^2\,\dd x=\frac12$$
