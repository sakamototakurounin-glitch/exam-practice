---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: ベクトルの微分・曲率
session: 2
course: 物理数学1B
title: 第2週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=3@63.0-72.9
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=11@4.5-36.3
answers: pdf
important: q1
---

# 大問1 | 曲率半径
曲線 $y=cx^3$ 上の任意の点での曲率半径 $\rho$ を求めよ。位置ベクトルを $\bm r(t)=(t,ct^3)$ とおき、次の順に計算せよ。

## (1)
質点の軌跡の単位接線ベクトル $\bm t$ を求めよ。
@解答
$$\bm t(t)=\frac{(1,3ct^2)}{\sqrt{1+9c^2t^4}}$$
@途中式
$\dot{\bm r}=(1,3ct^2)$ から速さ $v=\sqrt{1+9c^2t^4}$。

## (2)
時刻 $t$ における主法線ベクトル $\bm n$ と曲率半径 $\rho$ を求めよ。曲率半径は正とする。
@解答
$$\kappa=\frac{6|ct|}{(1+9c^2t^4)^{3/2}},\quad\rho=\frac{(1+9c^2t^4)^{3/2}}{6|ct|}$$

$$\bm n=\operatorname{sgn}(ct)\frac{(-3ct^2,1)}{\sqrt{1+9c^2t^4}}$$
@途中式
単位接線を微分する。
$$\frac{\dd\bm t}{\dd t}=\frac{6ct}{(1+9c^2t^4)^{3/2}}(-3ct^2,1),\quad\frac{\dd s}{\dd t}=\sqrt{1+9c^2t^4}.$$
ゆえに
$$\frac{\dd\bm t}{\dd s}=\frac{6ct}{(1+9c^2t^4)^2}(-3ct^2,1).$$
これの長さが曲率 $\kappa$ となるから（$ct\ne0$）、上の式を得る。
@解説
$ct=0$ では曲率が $0$ となり、曲率半径は無限大と解釈する（この点では主法線が一意には定まらない）。
