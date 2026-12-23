---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: ベクトルの微分・曲率
session: 1
course: 物理数学1B
title: 第1週 宿題
pdf: 問題 | mathematical-physics/mp1b-01-problems.pdf | 1-2
pdf: 解答 | mathematical-physics/mp1b-01-answers.pdf | 1-2
answers: pdf
important: q5
---

# 大問1 | 積の微分
スカラー関数 $\phi(t)$ とベクトル関数 $\bm A(t)$ について、積の微分公式
$$\frac{\dd}{\dd t}(\phi\bm A)=\frac{\dd\phi}{\dd t}\bm A+\phi\frac{\dd\bm A}{\dd t}$$
を示せ。
@解答
$$\frac{\dd}{\dd t}(\phi\bm A)=\dot\phi\bm A+\phi\dot{\bm A}$$
@途中式
$\bm A=(A_x,A_y,A_z)$ と成分表示する。$\frac{\dd}{\dd t}(\phi A_i)=\dot\phi A_i+\phi\dot A_i$ が各成分に成り立つため、上の式を得る。

# 大問2 | 外積の微分
ベクトル関数 $\bm A(t),\bm B(t)$ について、外積の微分公式
$$\frac{\dd}{\dd t}(\bm A\times\bm B)=\bm A\times\frac{\dd\bm B}{\dd t}+\frac{\dd\bm A}{\dd t}\times\bm B$$
を示せ。
@解答
$$\frac{\dd}{\dd t}(\bm A\times\bm B)=\dot{\bm A}\times\bm B+\bm A\times\dot{\bm B}$$
@途中式
外積の第 $i$ 成分 $\displaystyle(\bm A\times\bm B)_i=\sum_{j,k}\varepsilon_{ijk}A_jB_k$ を微分する。
$$\frac{\dd}{\dd t}(\bm A\times\bm B)_i=\sum_{j,k}\varepsilon_{ijk}(\dot A_jB_k+A_j\dot B_k).$$

# 大問3 | 等速円運動
半径 $R$ の円周上を一定の速さで動く質点の位置ベクトルを
$$\bm r(t)=R(\cos\omega t\,\ih+\sin\omega t\,\jh)$$
とする。

## (i)
速度ベクトル $\bm v(t)$ と加速度ベクトル $\bm a(t)$ を計算せよ。
@解答
$$\begin{aligned}\bm v&=R\omega(-\sin\omega t,\cos\omega t),\\\bm a&=-R\omega^2(\cos\omega t,\sin\omega t)=-\omega^2\bm r\end{aligned}$$
@途中式
$\bm r=R(\cos\omega t,\sin\omega t)$ を時間微分する。
@解説
速度は円の接線方向、加速度は中心方向。

## (ii)
$|\bm v(t)|$ と $|\bm a(t)|$ を求めよ。
@解答
$$|\bm v|=R|\omega|,\qquad|\bm a|=R\omega^2$$

## (iii)
$\bm r\cdot\bm v=0$ を確かめよ。
@解答
$$\bm r\cdot\bm v=R^2\omega(-\cos\omega t\sin\omega t+\sin\omega t\cos\omega t)=0$$

# 大問4 | 外積の微分
位置ベクトル $\bm r(t)$ について
$$\frac{\dd}{\dd t}\left(\bm r\times\frac{\dd\bm r}{\dd t}\right)=\bm r\times\frac{\dd^2\bm r}{\dd t^2}$$
を示せ。
@解答
$$\frac{\dd}{\dd t}(\bm r\times\dot{\bm r})=\dot{\bm r}\times\dot{\bm r}+\bm r\times\ddot{\bm r}=\bm r\times\ddot{\bm r}$$
@途中式
外積の積の微分則を $\bm A=\bm r,\ \bm B=\dot{\bm r}$ に使う。第1項は同じベクトル同士の外積なので $0$。

# 大問5 | 弧長・接線・曲率
平面上の質点の運動が
$$\bm r(t)=R\{\cos(\alpha t^2)\ih+\sin(\alpha t^2)\jh\},\qquad\alpha>0$$
で与えられる（$\ih=(1,0),\ \jh=(0,1)$、$R>0$）。以下に答えよ。

## (1)
速度ベクトル $\bm v(t)$ と加速度ベクトル $\bm a(t)$ を計算せよ。
@解答
$$\begin{aligned}\bm v(t)&=2\alpha Rt\,(-\sin\psi,\cos\psi)=2\alpha Rt\,\eh_\theta,\\\bm a(t)&=2\alpha R\,\eh_\theta-4\alpha^2Rt^2\,\eh_r\end{aligned}$$
@途中式
$\psi(t)=\alpha t^2$、$\eh_r=(\cos\psi,\sin\psi)$、$\eh_\theta=(-\sin\psi,\cos\psi)$ とおく（$t>0$）。$\dot\psi=2\alpha t$ なので上の式を得る。

## (2)
軌跡に沿った道のり $s$ を $R,\alpha,t$ で表せ。ただし $t=0$ で $s=0$ とし、$t>0$ を考える。
@解答
$$s(t)=\int_0^t2\alpha R\tau\,\dd\tau=\alpha Rt^2$$
@途中式
$v=|\bm v|=2\alpha Rt$ より。

## (3)
位置ベクトルを弧長の関数 $\bm r(s)$ として表せ。
@解答
$$\bm r(s)=R\left(\cos\frac sR,\sin\frac sR\right)$$
@途中式
$\alpha t^2=s/R$ を代入する。

## (4)
$\bm r(s)$ を $s$ で1回微分して単位接線ベクトル $\bm t(s)$ を求めよ。
@解答
$$\bm t(s)=\frac{\dd\bm r}{\dd s}=\left(-\sin\frac sR,\cos\frac sR\right)$$

## (5)
$\bm t(s)$ を $s$ で1回微分して主法線ベクトル $\bm n(s)$ と曲率 $\kappa$ を求めよ。
@解答
$$\kappa=\frac1R,\qquad\bm n(s)=\left(-\cos\frac sR,-\sin\frac sR\right)$$
@途中式
$\displaystyle\frac{\dd\bm t}{\dd s}=-\frac1R(\cos(s/R),\sin(s/R))$。大きさが曲率なので上の式を得る。

## (6)
$\displaystyle\bm a(t)=\frac{\dd v}{\dd t}\bm t+v^2\kappa\bm n$ が成り立つことを確かめよ。
@解答
$$\frac{\dd v}{\dd t}\bm t+v^2\kappa\bm n=2\alpha R\,\eh_\theta-4\alpha^2Rt^2\,\eh_r=\bm a(t)$$
@途中式
$\dot v=2\alpha R$、$v^2\kappa=4\alpha^2Rt^2$ だから。
