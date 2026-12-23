---
subject: calculus
category: exercise
kind: 授業演習
session: 8
course: 微積演習
title: 第8回 2変数Maclaurin展開
pdf: 問題 | calculus/calc2-enshu.pdf | 15@0-45, 15@69.8-77.1, 16@0-55.1, 16@87.3-96.1
pdf: 解答 | calculus/calc2-enshu.pdf | 例題8.1=15@45-69.8, 例題8.2=16@55.1-87.3, 37
answers: pdf
---

# 例題8.1 {#ex1}
関数 $f(x,y)=e^{2x+3y}$ の2次の項までの Maclaurin 展開を求めよ。
@参考 Taylor の定理（2次近似版）
$f=f(x,y)$ は領域 $D\subset\mathbb R^2$ 上で $C^3$ 級とし，$\{(a+ht,b+kt)\mid0\leqq t\leqq1\}\subset D$ とする。このとき，関数 $f$ は
$$\begin{aligned}&f(a+h,b+k)=f(a,b)+[hf_x(a,b)+kf_y(a,b)]\\&\ +\frac1{2!}\left[h^2f_{xx}(a,b)+2hkf_{xy}(a,b)+k^2f_{yy}(a,b)\right]+\cdots\end{aligned}$$
と（2次）近似できる。特に $(0,0)\in D$ のとき，
$$\begin{aligned}&f(x,y)=f(0,0)+[xf_x(0,0)+yf_y(0,0)]\\&\ +\frac12\left[x^2f_{xx}(0,0)+2xyf_{xy}(0,0)+y^2f_{yy}(0,0)\right]+\cdots\end{aligned}$$
$((x,y)\in D)$ と表される。この右辺は，$f$ の2次の項までの（2変数）Maclaurin 展開ともよばれる。
@解答
$$\begin{aligned}f(x,y)&=1+(2x+3y)\\&\quad+\frac12(4x^2+12xy+9y^2)+\cdots\\&\qquad((x,y)\in\mathbb R^2)\end{aligned}$$
@途中式
$f$ の2階までの偏導関数を求める。すべての $(x,y)\in\mathbb R^2$ に対して
$$\begin{gathered}f_x=2e^{2x+3y},\quad f_y=3e^{2x+3y},\\f_{xx}=4e^{2x+3y},\quad f_{xy}=6e^{2x+3y},\quad f_{yy}=9e^{2x+3y}.\end{gathered}$$
これらの $(0,0)$ での値を展開式に代入する。

# 問8.1 {#q1}
次の2変数関数の2次の項までの Maclaurin 展開を求めよ。

## (1)
$f(x,y)=e^x\cos y$
@解答
$f=1+x+\dfrac{x^2-y^2}2+O(\rho^3)$
（$\rho=\sqrt{x^2+y^2}$ とし，原点での3次以上の項を $O(\rho^3)$ と記す）
@途中式
原点で
$$f=1,\ f_x=1,\ f_y=0,\ f_{xx}=1,\ f_{xy}=0,\ f_{yy}=-1.$$
Taylor の公式に代入する。

## (2)
$f(x,y)=\sqrt{1+2x+3y}$
@解答
$$f=1+x+\frac32y-\frac12x^2-\frac32xy-\frac98y^2+O(\rho^3)$$
@途中式
$u=1+2x+3y$ とおけば
$$\begin{gathered}f_x=u^{-1/2},\quad f_y=\tfrac32u^{-1/2},\\f_{xx}=-u^{-3/2},\quad f_{xy}=-\tfrac32u^{-3/2},\quad f_{yy}=-\tfrac94u^{-3/2}.\end{gathered}$$
原点で $u=1$ である。

# 例題8.2 {#ex2}
次の2変数関数の2次の項までの Maclaurin 展開を，1変数関数の Maclaurin 展開を利用して求めよ。
@参考 これまで扱ってきた1変数関数の Maclaurin 展開
(1) $\displaystyle e^x=\sum_{n=0}^\infty\frac{x^n}{n!}\quad(x\in\mathbb R)$
(2) $\displaystyle\sin x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\quad(x\in\mathbb R)$
(3) $\displaystyle\cos x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}\quad(x\in\mathbb R)$
(4) $\displaystyle\log(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}n\quad(-1<x\leqq1)$
(5) $\displaystyle(1+x)^\alpha=\sum_{k=0}^\infty\binom\alpha kx^k=\sum_{k=0}^\infty\frac{\alpha(\alpha-1)\cdots(\alpha-k+1)}{k!}x^k$ $(|x|<1,\ \alpha\in\mathbb R)$
(6) $\displaystyle\log\left(\frac{1+x}{1-x}\right)=2\sum_{n=0}^\infty\frac{x^{2n+1}}{2n+1}\quad(|x|<1)$
(7) $\displaystyle\tan^{-1}x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}\quad(|x|<1)$

## (1)
$f(x,y)=e^{2x+3y}$
@解答
$$\begin{aligned}f(x,y)&=1+(2x+3y)\\&\quad+\frac12(4x^2+12xy+9y^2)+\cdots\\&\qquad((x,y)\in\mathbb R^2)\end{aligned}$$
@途中式
$e^t$ の Maclaurin 展開を2次の項までで表すと
$$e^t=1+t+\frac1{2!}t^2+\cdots\quad(t\in\mathbb R).$$
$t=2x+3y$ を代入すれば，
$$e^{2x+3y}=1+(2x+3y)+\frac1{2!}(2x+3y)^2+\cdots$$

## (2)
$f(x,y)=e^x\cos y$
@解答
$$f(x,y)=1+x+\frac12(x^2-y^2)+\cdots\quad((x,y)\in\mathbb R^2)$$
@途中式
$e^x$ と $\cos y$ の Maclaurin 展開を2次の項まで書き表して積をとれば，
$$e^x\cos y=\left(1+x+\frac1{2!}x^2+\cdots\right)\left(1-\frac1{2!}y^2+\cdots\right).$$

# 問8.2 {#q2}
次の2変数関数の2次の項までの Maclaurin 展開を，1変数関数の Maclaurin 展開を利用して求めよ。

## (1)
$f(x,y)=\sqrt{1+2x+3y}$
@解答
$$\begin{aligned}f&=1+\frac{2x+3y}2-\frac{(2x+3y)^2}8+O(\rho^3)\\&=1+x+\frac32y-\frac12x^2-\frac32xy-\frac98y^2+O(\rho^3)\end{aligned}$$
@途中式
$(1+t)^{1/2}=1+t/2-t^2/8+O(t^3)$ に $t=2x+3y$ を代入。展開すれば問8.1 (2) と同じになる。

## (2)
$f(x,y)=e^{-x}\sin y$
@解答
$f=y-xy+O(\rho^3)$
@途中式
$$e^{-x}\sin y=\left(1-x+\frac{x^2}2+\cdots\right)(y+\cdots)$$
