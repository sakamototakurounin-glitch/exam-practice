---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: ベクトルの微分・曲率
session: 2
course: 物理数学1B
title: 第2回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=8@23.9-31.9
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=20@31.1-52.0
answers: pdf
important: q1 q2
---

時刻 $t$ での位置が $\bm r=(t,ct^2)$ で表される質点の2次元運動を考える（$c>0$）。

# (1) | 単位接線ベクトル
軌跡の単位接線ベクトル $\bm t$ を求めよ。
@解答
$$\bm t=\frac{(1,2ct)}{\sqrt{1+4c^2t^2}}$$
@途中式
$\bm v=(1,2ct)$、$v=\sqrt{1+4c^2t^2}$ だから。

# (2) | 主法線ベクトルと曲率半径
時刻 $t$ での主法線ベクトル $\bm n$ と曲率半径 $\rho$ を求めよ。
@解答
$$\bm n=\frac{(-2ct,1)}{\sqrt{1+4c^2t^2}},\qquad\rho=\frac{(1+4c^2t^2)^{3/2}}{2c}$$
@途中式
$\dd s/\dd t=v$ を用いる。
$$\begin{aligned}\frac{\dd\bm t}{\dd t}&=\frac{2c(-2ct,1)}{(1+4c^2t^2)^{3/2}},\\\frac{\dd\bm t}{\dd s}&=\frac1v\frac{\dd\bm t}{\dd t}=\frac{2c}{(1+4c^2t^2)^{3/2}}\frac{(-2ct,1)}{\sqrt{1+4c^2t^2}}=\frac{\bm n}\rho.\end{aligned}$$
