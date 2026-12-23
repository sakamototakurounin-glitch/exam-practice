---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: ベクトルの微分・曲率
session: 1
course: 物理数学1B
title: 第1回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=8@9.7-23.9
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=20@9.3-31.1
answers: pdf
important: q5
---

質点の位置ベクトルが $\bm r(t)=R\{\cos(\alpha t^2)\ih+\sin(\alpha t^2)\jh\}$、$\alpha>0$ で与えられる。ここで $\ih=(1,0),\ \jh=(0,1)$ とする。

# (1) | 速度と加速度
速度ベクトル $\bm v(t)$ と加速度ベクトル $\bm a(t)$ を計算せよ。
@解答
$$\begin{aligned}\bm v(t)&=2R\alpha t(-\sin\beta,\cos\beta),\\\bm a(t)&=2R\alpha(-\sin\beta,\cos\beta)-4R\alpha^2t^2(\cos\beta,\sin\beta)\end{aligned}$$
@途中式
$\beta=\alpha t^2$ とおくと $\dot\beta=2\alpha t,\ \ddot\beta=2\alpha$。連鎖律と積の微分則から上の式を得る。

# (2) | 道のり
軌跡に沿った道のり $s$ を $R,\alpha,t$ で表せ。$t=0$ で $s=0$ とし、$t>0$ で考える。
@解答
$s=R\alpha t^2$
@途中式
$t>0$ で $v=|\bm v|=2R\alpha t$ だから、
$$s=\int_0^t2R\alpha u\,\dd u=R\alpha t^2$$

# (3) | 弧長による表示
位置ベクトル $\bm r(t)$ を $s$ の関数 $\bm r(s)$ として表せ。
@解答
$\bm r(s)=R(\cos(s/R),\sin(s/R))$
@途中式
$\alpha t^2=s/R$ より。

# (4) | 単位接線ベクトル
$\bm r(s)$ を $s$ で1回微分して単位接線ベクトル $\bm t(s)$ を求めよ。
@解答
$$\bm t(s)=\frac{\dd\bm r}{\dd s}=(-\sin(s/R),\cos(s/R))$$

# (5) | 主法線ベクトルと曲率
$\bm t(s)$ を $s$ で1回微分して主法線ベクトル $\bm n(s)$ と曲率 $\kappa$ を求めよ。
@解答
$$\bm n(s)=(-\cos(s/R),-\sin(s/R)),\qquad\kappa=1/R$$
@途中式
$$\frac{\dd\bm t}{\dd s}=\frac1R(-\cos(s/R),-\sin(s/R))=\kappa\bm n$$
より。
