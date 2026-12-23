---
subject: calculus
category: exercise
kind: 授業演習
unit: 重積分
course: 微分積分学2
title: 重積分・変数変換・広義積分
pdf: 問題 | calculus/calc2-exercises.pdf | 3-4
pdf: 解答 | calculus/calc2-exercises-answers.pdf | 4-6
answers: pdf
important: q10 q11 q13 ex2
---

# 例題 | 重積分の直接計算 {#ex1}
関数 $f(x,y)=x+y$，閉区間 $J=[0,1]\times[0,1]$ とする。次の重積分を直接計算（リーマン和による計算）で求めよ。
$$\iint_Jf(x,y)\,\dd x\,\dd y$$
@解答
$1$
@途中式
$J=[0,1]\times[0,1]$ の分割 $\Delta=(w_{ij})_{i,j}$ をとる。
$$\begin{gathered}w_{ij}=[x_{i-1},x_i]\times[y_{j-1},y_j],\\1\le i\le n,\quad1\le j\le m.\end{gathered}$$
$\Delta x_i=x_i-x_{i-1},\ \Delta y_j=y_j-y_{j-1}$ とおく。任意の標本点 $(\xi_{ij},\eta_{ij})\in w_{ij}$ に対して，リーマン和は
$$R(\Delta,f)=\sum_{i=1}^n\sum_{j=1}^m(\xi_{ij}+\eta_{ij})\Delta x_i\Delta y_j.$$
これに対して，中点を用いた和を
$$C=\sum_{i=1}^n\sum_{j=1}^m\left(\frac{x_{i-1}+x_i}2+\frac{y_{j-1}+y_j}2\right)\Delta x_i\Delta y_j$$
とすると，
$$\begin{aligned}C&=\sum_{i=1}^n\sum_{j=1}^m\left\{\frac12(x_i^2-x_{i-1}^2)\Delta y_j+\frac12\Delta x_i(y_j^2-y_{j-1}^2)\right\}\\&=\sum_{j=1}^m\frac12(1^2-0^2)\Delta y_j+\sum_{i=1}^n\frac12\Delta x_i(1^2-0^2)\\&=\frac12(1-0)+\frac12(1-0)=1.\end{aligned}$$
ここで $a_i=(x_{i-1}+x_i)/2,\ b_j=(y_{j-1}+y_j)/2$ とおく。
$$\begin{aligned}|R(\Delta,f)-C|&=\left|\sum_{i=1}^n\sum_{j=1}^m\bigl((\xi_{ij}-a_i)+(\eta_{ij}-b_j)\bigr)\Delta x_i\Delta y_j\right|\\&\le\sum_{i=1}^n\sum_{j=1}^m\bigl(|\xi_{ij}-a_i|+|\eta_{ij}-b_j|\bigr)\Delta x_i\Delta y_j.\end{aligned}$$
$|\xi_{ij}-a_i|\le d(w_{ij})\le\|\Delta\|$，$|\eta_{ij}-b_j|\le d(w_{ij})\le\|\Delta\|$ なので，
$$\begin{aligned}|R(\Delta,f)-C|&\le\sum_{i=1}^n\sum_{j=1}^m2\|\Delta\|\Delta x_i\Delta y_j\\&=2\|\Delta\||J|=2\|\Delta\|.\end{aligned}$$
よって $\displaystyle\lim_{\|\Delta\|\to0}|R(\Delta,f)-C|=0$ なので，
$$\iint_J(x+y)\,\dd x\,\dd y=\lim_{\|\Delta\|\to0}R(\Delta,f)=C=1.$$

# 大問10 | 累次積分 | 11/25 出題 {#q10}
次の各関数に対して，$J$ 上の重積分を累次積分に置き換えることで値を求めよ。

## (1)
$J=[0,1]\times[0,1],\quad f(x,y)=x^2+xy+3y^2$
@解答
$\dfrac{19}{12}$
@途中式
$$\begin{aligned}&\iint_J(x^2+xy+3y^2)\,\dd x\,\dd y\\&=\int_0^1\left(\int_0^1(x^2+xy+3y^2)\,\dd x\right)\dd y\\&=\int_0^1\left[\tfrac13x^3+\tfrac12x^2y+3y^2x\right]_0^1\dd y\\&=\int_0^1\left(\tfrac13+\tfrac12y+3y^2\right)\dd y=\left[\tfrac13y+\tfrac14y^2+y^3\right]_0^1\\&=\tfrac13+\tfrac14+1=\tfrac{19}{12}\end{aligned}$$

## (2)
$J=[1,2]\times[0,2]\times[-1,1],\quad f(x,y,z)=xy^2z^3$
@解答
$0$
@途中式
$$\begin{aligned}\iiint_Jxy^2z^3\,\dd x\,\dd y\,\dd z&=\int_{-1}^1\left(\int_0^2\left(\int_1^2xy^2z^3\,\dd x\right)\dd y\right)\dd z\\&=\int_0^2\left(\int_1^2\left(\int_{-1}^1xy^2z^3\,\dd z\right)\dd x\right)\dd y\\&=\int_0^2\left(\int_1^20\,\dd x\right)\dd y=0\end{aligned}$$

# 大問11 | 横線領域 | 12/2 出題 {#q11}
$xy$ 平面上の集合 $D$ を
$$D=\{(x,y)\mid x^2+y^2\le1\quad\text{かつ}\quad y^2\ge1-x\}$$
で定める。次の問いに答えよ。

## (1)
$D$ を横線領域で表せ。
@解答
$$D=\{(x,y)\mid1-y^2\le x\le\sqrt{1-y^2},\ -1\le y\le1\}$$
@途中式
$x^2+y^2\le1$ かつ $y^2\ge1-x$ より。

## (2)
$D$ 上の重積分 $\displaystyle\iint_Dx\,\dd x\,\dd y$ を求めよ。
@解答
$\dfrac2{15}$
@途中式
(1) より，
$$\begin{aligned}\iint_Dx\,\dd x\,\dd y&=\int_{-1}^1\left(\int_{1-y^2}^{\sqrt{1-y^2}}x\,\dd x\right)\dd y\\&=\int_{-1}^1\left[\tfrac12x^2\right]_{1-y^2}^{\sqrt{1-y^2}}\dd y=\frac12\int_{-1}^1(y^2-y^4)\,\dd y\\&=\int_0^1(y^2-y^4)\,\dd y=\left[\tfrac13y^3-\tfrac15y^5\right]_0^1=\frac2{15}\end{aligned}$$

# 大問12 | 変数変換 | 12/9 出題 {#q12}
重積分
$$\begin{gathered}\iint_A(2x-y)e^{x+y}\,\dd x\,\dd y,\\A=\{(x,y)\mid1\le x-2y\le3,\ 0\le x+y\le3\}\end{gathered}$$
を求めたい。

## (1)
$\begin{cases}u=x-2y,\\v=x+y\end{cases}$ とおく。$x,y$ をそれぞれ $u,v$ で表せ。（結果のみ）
@解答
$x=\dfrac{u+2v}3,\quad y=\dfrac{v-u}3$

## (2)
ヤコビアン $J=x_uy_v-x_vy_u$ を求めよ。（結果のみ）
@解答
$J=x_uy_v-x_vy_u=\dfrac13\cdot\dfrac13-\dfrac23\cdot\left(-\dfrac13\right)=\dfrac13$

## (3)
$(x,y)\in A\iff(u,v)\in B$ となる集合 $B$ を求めよ。
@解答
$B=\{(u,v)\mid1\le u\le3,\ 0\le v\le3\}$

## (4)
$\displaystyle\iint_A(2x-y)e^{x+y}\,\dd x\,\dd y$ を求めよ。
@解答
$\dfrac23(4e^3-1)$
@途中式
$2x-y=u+v,\ x+y=v$ なので，
$$\begin{aligned}\iint_A(2x-y)e^{x+y}\,\dd x\,\dd y&=\frac13\int_0^3\left(\int_1^3(u+v)e^v\,\dd u\right)\dd v\\&=\frac13\int_0^3(4+2v)e^v\,\dd v\\&=\frac23\left[(v+1)e^v\right]_0^3=\frac23(4e^3-1)\end{aligned}$$

# 大問13 | 広義積分 | 12/16 出題 {#q13}
次の広義積分の値を求めよ。

## (1)
$$\begin{gathered}\iint_D\frac1{\sqrt{1-x-y}}\,\dd x\,\dd y,\\D=\{(x,y)\mid x+y<1,\ x\ge0,\ y\ge0\}\end{gathered}$$
@解答
$\dfrac43$
@途中式
$D$ を縦線領域に直すと，
$$D=\{(x,y)\mid0\le x<1,\ 0\le y<1-x\}.$$
よって，内側の積分を広義積分として計算すると，
$$\begin{aligned}\iint_D\frac{\dd x\,\dd y}{\sqrt{1-x-y}}&=\int_0^1\left(\int_0^{1-x}\frac1{\sqrt{1-x-y}}\,\dd y\right)\dd x\\&=\int_0^1\left[-2\sqrt{1-x-y}\right]_0^{1-x}\dd x\\&=\int_0^12\sqrt{1-x}\,\dd x=\left[-\tfrac43(1-x)^{3/2}\right]_0^1=\frac43\end{aligned}$$

## (2)
$$\iint_D\frac1{(x+y)^6}\,\dd x\,\dd y,\quad D=\{(x,y)\mid x\ge1,\ y\ge1\}$$
@解答
$\dfrac1{320}$
@途中式
$D$ を縦線領域に直すと，
$$D=\{(x,y)\mid1\le x<\infty,\ 1\le y<\infty\}.$$
よって，
$$\begin{aligned}\iint_D\frac{\dd x\,\dd y}{(x+y)^6}&=\int_1^\infty\left(\int_1^\infty\frac1{(x+y)^6}\,\dd y\right)\dd x\\&=\int_1^\infty\left[-\frac1{5(x+y)^5}\right]_1^\infty\dd x\\&=\int_1^\infty\frac1{5(x+1)^5}\,\dd x\\&=\left[-\frac1{20(x+1)^4}\right]_1^\infty=\frac1{320}\end{aligned}$$

# 例題 | 積分と積分の順序交換 {#ex2}
$$I=\int_0^\infty\frac{e^{-\alpha x}-e^{-\beta x}}x\,\dd x,\qquad0<\alpha<\beta$$
の値を求めたい。次の問いに答えよ。

## (1)
$t>0$ に対して，$\displaystyle\int_0^\infty e^{-tx}\,\dd x$ を計算し，$t$ の式で表せ。
@解答
$\dfrac1t$
@途中式
$t>0$ より，
$$\int_0^\infty e^{-tx}\,\dd x=\left[-\frac{e^{-tx}}t\right]_0^\infty=\frac1t.$$

## (2)
積分と積分の順序交換を利用して，$I$ を求めよ。
（積分の一様収束性は認めてよい。）
@解答
$I=\log\dfrac\beta\alpha$
@途中式
積分の一様収束性を認めると，積分順序の交換より，
$$\int_\alpha^\beta\left(\int_0^\infty e^{-tx}\,\dd x\right)\dd t=\int_0^\infty\left(\int_\alpha^\beta e^{-tx}\,\dd t\right)\dd x.$$
右辺は
$$\int_0^\infty\left[-\frac{e^{-tx}}x\right]_\alpha^\beta\dd x=\int_0^\infty\frac{e^{-\alpha x}-e^{-\beta x}}x\,\dd x=I.$$
一方，(1) より左辺は
$$\int_\alpha^\beta\frac1t\,\dd t=[\log t]_\alpha^\beta=\log\beta-\log\alpha.$$
