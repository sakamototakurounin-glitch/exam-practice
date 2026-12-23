---
subject: calculus
category: exercise
kind: 授業演習
unit: 重積分
unitOrder: 3
course: 微分積分学2（2026年度後期）
title: 重積分・変数変換・広義積分
pdf: 問題 | calculus/calc2-exercises.pdf | 3
answers: supplement
---

# 例題 | 重積分の直接計算 {#ex1}
関数 $f(x,y)=x+y$，閉区間 $J=[0,1]\times[0,1]$ とする。次の重積分を直接計算（リーマン和による計算）で求めよ。
$$\iint_Jf(x,y)\,\dd x\,\dd y$$
@解答
$1$
@途中式
$J$ を1辺 $\frac1n$ の正方形 $n^2$ 個に分け、各正方形の右上の点 $\left(\frac in,\frac jn\right)$ での値をとる。
$$\begin{aligned}\sum_{i=1}^n\sum_{j=1}^n\left(\frac in+\frac jn\right)\frac1{n^2}&=\frac1{n^3}\left(n\cdot\frac{n(n+1)}2\cdot2\right)\\&=\frac{n+1}n\to1\quad(n\to\infty)\end{aligned}$$
@解説
$f$ は $J$ 上で連続なので積分可能であり、代表点の選び方によらず同じ値になる。

# 問10 | 累次積分 | 11/25 出題 {#q10}
次の各関数に対して，$J$ 上の重積分を累次積分に置き換えることで値を求めよ。

## (1)
$J=[0,1]\times[0,1],\quad f(x,y)=x^2+xy+3y^2$
@解答
$\displaystyle\frac{19}{12}$
@途中式
$$\begin{aligned}\int_0^1\int_0^1(x^2+xy+3y^2)\,\dd y\,\dd x&=\int_0^1\left(x^2+\frac x2+1\right)\dd x\\&=\frac13+\frac14+1=\frac{19}{12}\end{aligned}$$

## (2)
$J=[1,2]\times[0,2]\times[-1,1],\quad f(x,y,z)=xy^2z^3$
@解答
$0$
@途中式
$$\int_1^2x\,\dd x\cdot\int_0^2y^2\,\dd y\cdot\int_{-1}^1z^3\,\dd z=\frac32\cdot\frac83\cdot0=0$$
@解説
$z^3$ は奇関数なので、$[-1,1]$ での積分は $0$ になる。

# 問11 | 横線領域 | 12/2 出題 {#q11}
$xy$ 平面上の集合 $D$ を
$$D=\{(x,y)\mid x^2+y^2\le1\quad\text{かつ}\quad y^2\ge1-x\}$$
で定める。次の問いに答えよ。

## (1)
$D$ を横線領域で表せ。
@解答
$$D=\{(x,y)\mid-1\le y\le1,\ 1-y^2\le x\le\sqrt{1-y^2}\}$$
@途中式
$y^2\ge1-x$ から $x\ge1-y^2$。$x^2+y^2\le1$ から $-1\le y\le1$、$-\sqrt{1-y^2}\le x\le\sqrt{1-y^2}$。
@解説
$-1\le y\le1$ では $0\le1-y^2\le1$ なので、$1-y^2\le\sqrt{1-y^2}$ が成り立つ。

## (2)
$D$ 上の重積分 $\displaystyle\iint_Dx\,\dd x\,\dd y$ を求めよ。
@解答
$\displaystyle\frac2{15}$
@途中式
$$\begin{aligned}\iint_Dx\,\dd x\,\dd y&=\int_{-1}^1\int_{1-y^2}^{\sqrt{1-y^2}}x\,\dd x\,\dd y\\&=\frac12\int_{-1}^1\{(1-y^2)-(1-y^2)^2\}\,\dd y\\&=\int_0^1(y^2-y^4)\,\dd y=\frac13-\frac15=\frac2{15}\end{aligned}$$

# 問12 | 変数変換 | 12/9 出題 {#q12}
重積分
$$\begin{gathered}\iint_A(2x-y)e^{x+y}\,\dd x\,\dd y,\\A=\{(x,y)\mid1\le x-2y\le3,\ 0\le x+y\le3\}\end{gathered}$$
を求めたい。

## (1)
$\begin{cases}u=x-2y,\\v=x+y\end{cases}$ とおく。$x,y$ をそれぞれ $u,v$ で表せ。（結果のみ）
@解答
$$x=\frac{u+2v}3,\qquad y=\frac{v-u}3$$

## (2)
ヤコビアン $J=x_uy_v-x_vy_u$ を求めよ。（結果のみ）
@解答
$\displaystyle J=\frac13$
@途中式
$$J=\frac13\cdot\frac13-\frac23\cdot\left(-\frac13\right)=\frac13$$

## (3)
$(x,y)\in A\iff(u,v)\in B$ となる集合 $B$ を求めよ。
@解答
$$B=\{(u,v)\mid1\le u\le3,\ 0\le v\le3\}$$

## (4)
$\displaystyle\iint_A(2x-y)e^{x+y}\,\dd x\,\dd y$ を求めよ。
@解答
$\displaystyle\frac{8e^3-2}3$
@途中式
$2x-y=\frac{2u+4v}3-\frac{v-u}3=u+v$ だから
$$\begin{aligned}\iint_A(2x-y)e^{x+y}\,\dd x\,\dd y&=\int_0^3\int_1^3(u+v)e^v\cdot\frac13\,\dd u\,\dd v\\&=\frac13\int_0^3(4+2v)e^v\,\dd v\\&=\frac13\left[(2v+2)e^v\right]_0^3=\frac{8e^3-2}3\end{aligned}$$

# 問13 | 広義積分 | 12/16 出題 {#q13}
次の広義積分の値を求めよ。

## (1)
$$\begin{gathered}\iint_D\frac1{\sqrt{1-x-y}}\,\dd x\,\dd y,\\D=\{(x,y)\mid x+y<1,\ x\ge0,\ y\ge0\}\end{gathered}$$
@解答
$\displaystyle\frac43$
@途中式
$$\begin{aligned}\int_0^1\int_0^{1-x}\frac{\dd y\,\dd x}{\sqrt{1-x-y}}&=\int_0^1\left[-2\sqrt{1-x-y}\right]_{y=0}^{y\to1-x}\dd x\\&=\int_0^12\sqrt{1-x}\,\dd x=\frac43\end{aligned}$$
@解説
被積分関数は $D$ で正なので、累次積分の順に極限をとって計算してよい。

## (2)
$$\iint_D\frac1{(x+y)^6}\,\dd x\,\dd y,\quad D=\{(x,y)\mid x\ge1,\ y\ge1\}$$
@解答
$\displaystyle\frac1{320}$
@途中式
$$\begin{aligned}\int_1^\infty\int_1^\infty\frac{\dd y\,\dd x}{(x+y)^6}&=\int_1^\infty\frac{\dd x}{5(x+1)^5}\\&=\left[-\frac1{20(x+1)^4}\right]_1^\infty=\frac1{20\cdot16}=\frac1{320}\end{aligned}$$

# 例題 | 積分と積分の順序交換 {#ex2}
$$I=\int_0^\infty\frac{e^{-\alpha x}-e^{-\beta x}}x\,\dd x,\qquad0<\alpha<\beta$$
の値を求めたい。次の問いに答えよ。

## (1)
$t>0$ に対して，$\displaystyle\int_0^\infty e^{-tx}\,\dd x$ を計算し，$t$ の式で表せ。
@解答
$\displaystyle\frac1t$
@途中式
$$\int_0^\infty e^{-tx}\,\dd x=\left[-\frac{e^{-tx}}t\right]_0^\infty=\frac1t$$

## (2)
積分と積分の順序交換を利用して，$I$ を求めよ。
（積分の一様収束性は認めてよい。）
@解答
$\displaystyle I=\log\frac\beta\alpha$
@途中式
$\displaystyle\frac{e^{-\alpha x}-e^{-\beta x}}x=\int_\alpha^\beta e^{-tx}\,\dd t$ だから
$$\begin{aligned}I&=\int_0^\infty\int_\alpha^\beta e^{-tx}\,\dd t\,\dd x=\int_\alpha^\beta\int_0^\infty e^{-tx}\,\dd x\,\dd t\\&=\int_\alpha^\beta\frac{\dd t}t=\log\frac\beta\alpha\end{aligned}$$
