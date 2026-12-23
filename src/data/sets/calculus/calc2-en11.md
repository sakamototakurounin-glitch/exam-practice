---
subject: calculus
category: exercise
kind: 授業演習
session: 11
course: 微積演習
title: 第11回 重積分・累次積分
pdf: 問題 | calculus/calc2-enshu.pdf | 21@0-42.9, 21@81.2-93.1, 22@0-47.7, 22@77-96.1
pdf: 解答 | calculus/calc2-enshu.pdf | 例題11.1=21@42.9-81.2, 例題11.2=22@47.7-77, 39
answers: pdf
important: ex1 q1 q3
---

# 例題11.1 {#ex1}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ を求めよ。
@参考 縦線型領域上の重積分と累次積分（2変数の場合）
$\varphi_1,\varphi_2:[a,b]\to\mathbb R$ は連続とし，$[a,b]$ 上で $\varphi_1\leqq\varphi_2$ とする。このとき，
$$D=\{(x,y)\in\mathbb R^2\mid a\leqq x\leqq b,\ \varphi_1(x)\leqq y\leqq\varphi_2(x)\}$$
と表される集合を（$\varphi_1,\varphi_2$ によって定まる $x$ についての）$[a,b]$ 上の縦線型領域とよぶ。このとき，$f$ が $D$ 内部で有界かつ連続ならば，
$$\iint_Df(x,y)\,\dd x\dd y=\int_a^b\left(\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\dd y\right)\dd x.$$

## (1)
$f(x,y)=xy,\quad D=[1,2]\times[3,4]$
@解答
$\dfrac{21}4$
@途中式
$D$ は $[1,2]$ 上の縦線型領域であるので，
$$\begin{aligned}\iint_Df(x,y)\,\dd x\dd y&=\int_1^2\left(\int_3^4xy\,\dd y\right)\dd x\\&=\int_1^2\left[\frac{xy^2}2\right]_{y=3}^{y=4}\dd x=\frac72\int_1^2x\,\dd x=\frac{21}4.\end{aligned}$$

## (2)
$f(x,y)=xy,\quad D=\{(x,y)\in\mathbb R^2\mid0\leqq x\leqq1,\ x\leqq y\leqq2-x\}$
@解答
$\dfrac13$
@途中式
$D$ は $[0,1]$ 上の縦線型領域であるので，
$$\begin{aligned}\iint_Df(x,y)\,\dd x\dd y&=\int_0^1\left(\int_x^{2-x}xy\,\dd y\right)\dd x\\&=\int_0^1\left[\frac{xy^2}2\right]_{y=x}^{y=2-x}\dd x\\&=2\int_0^1(x-x^2)\,\dd x=\frac13.\end{aligned}$$

## (3)
$f(x,y)=xy,\quad D=\{(x,y)\in\mathbb R^2\mid x,y\geqq0,\ x+y\leqq1\}$
@解答
$\dfrac1{24}$
@途中式
$D$ を図示することにより，
$$D=\{(x,y)\in\mathbb R^2\mid0\leqq x\leqq1,\ 0\leqq y\leqq1-x\}$$
であることがわかる。すなわち，$D$ は $[0,1]$ 上の縦線型領域なので，
$$\begin{aligned}\iint_Df(x,y)\,\dd x\dd y&=\int_0^1\left(\int_0^{1-x}xy\,\dd y\right)\dd x\\&=\int_0^1\left[\frac{xy^2}2\right]_{y=0}^{y=1-x}\dd x\\&=\frac12\int_0^1(x-2x^2+x^3)\,\dd x=\frac1{24}.\end{aligned}$$

# 問11.1 {#q1}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ を求めよ。

## (1)
$f(x,y)=1+x+2y,\quad D=[1,3]\times[0,2]$
@解答
$20$
@途中式
$$\int_1^3\int_0^2(1+x+2y)\,\dd y\,\dd x=\int_1^3(6+2x)\,\dd x=20$$

## (2)
$f(x,y)=x^3y,\quad D=\{(x,y)\in\mathbb R^2\mid0\leqq x\leqq1,\ x\leqq y\leqq1\}$
@解答
$\dfrac1{24}$
@途中式
$$\int_0^1\int_x^1x^3y\,\dd y\,\dd x=\frac12\int_0^1(x^3-x^5)\,\dd x=\frac1{24}$$

## (3)
$f(x,y)=x^2+y^2,\quad D=\{(x,y)\in\mathbb R^2\mid x\leqq y\leqq2x,\ x\leqq1\}$
@解答
$\dfrac56$
@途中式
$x\le y\le2x$ なので $0\le x\le1$。
$$\begin{aligned}\int_0^1\int_x^{2x}(x^2+y^2)\,\dd y\,\dd x&=\int_0^1\left[x^2y+\frac{y^3}3\right]_x^{2x}\dd x\\&=\frac{10}3\int_0^1x^3\,\dd x=\frac56\end{aligned}$$

# 例題11.2 {#ex2}
次の関数 $f$ と集合 $V\subset\mathbb R^3$ に対し，重積分 $\displaystyle\iiint_Vf(x,y,z)\,\dd x\dd y\dd z$ を求めよ。
$$\begin{gathered}f(x,y,z)=e^{x+y-z},\\V=\{(x,y,z)\in\mathbb R^3\mid0\leqq x\leqq1,\\0\leqq y\leqq x,\ 0\leqq z\leqq x+y\}.\end{gathered}$$
@参考 縦線型領域上の重積分と累次積分（3変数の場合）
$D\subset\mathbb R^2$，$\psi_1,\psi_2:D\to\mathbb R$ は連続とし，$D$ 上で $\psi_1\leqq\psi_2$ とする。このとき，
$$V=\{(x,y,z)\in\mathbb R^3\mid(x,y)\in D,\ \psi_1(x,y)\leqq z\leqq\psi_2(x,y)\}$$
と表される集合を（$\psi_1,\psi_2$ によって定まる）$D$ 上の縦線型領域とよぶ。このとき，$f$ が $V$ 内部で有界かつ連続ならば，
$$\iiint_Vf(x,y,z)\,\dd x\dd y\dd z=\iint_D\left(\int_{\psi_1(x,y)}^{\psi_2(x,y)}f(x,y,z)\,\dd z\right)\dd x\dd y.$$
特に，$D$ が $\varphi_1,\varphi_2$ によって定まる $[a,b]$ 上の縦線型領域，すなわち
$$\begin{aligned}V=\{(x,y,z)\in\mathbb R^3\mid{}&a\leqq x\leqq b,\ \varphi_1(x)\leqq y\leqq\varphi_2(x),\\&\psi_1(x,y)\leqq z\leqq\psi_2(x,y)\}\end{aligned}$$
であるとき，
$$\begin{aligned}&\iiint_Vf(x,y,z)\,\dd x\dd y\dd z\\&=\int_a^b\left\{\int_{\varphi_1(x)}^{\varphi_2(x)}\left(\int_{\psi_1(x,y)}^{\psi_2(x,y)}f(x,y,z)\,\dd z\right)\dd y\right\}\dd x.\end{aligned}$$
@解答
$\dfrac{e(e-2)}2$
@途中式
$V$ は “$[0,1]$ 上の2次元縦線型領域” 上の3次元縦線型領域であることに注意して，
$$\begin{aligned}&\iiint_Vf(x,y,z)\,\dd x\dd y\dd z\\&=\int_0^1\left\{\int_0^x\left(\int_0^{x+y}e^{x+y-z}\,\dd z\right)\dd y\right\}\dd x\\&=\int_0^1\left(\int_0^x\left[-e^{x+y-z}\right]_{z=0}^{z=x+y}\dd y\right)\dd x\\&=\int_0^1\left(\int_0^x(e^{x+y}-1)\,\dd y\right)\dd x\\&=\int_0^1\left[e^{x+y}-y\right]_{y=0}^{y=x}\dd x\\&=\int_0^1(e^{2x}-x-e^x)\,\dd x=\frac{e(e-2)}2.\end{aligned}$$

# 問11.2 {#q2}
次の関数 $f$ と集合 $V\subset\mathbb R^3$ に対し，重積分 $\displaystyle\iiint_Vf(x,y,z)\,\dd x\dd y\dd z$ を求めよ。

## (1)
$f(x,y,z)=xyz,\quad V=[0,1]\times[0,2]\times[0,3]$
@解答
$\dfrac92$
@途中式
$$\int_0^1\int_0^2\int_0^3xyz\,\dd z\,\dd y\,\dd x=\left[\frac{x^2}2\right]_0^1\left[\frac{y^2}2\right]_0^2\left[\frac{z^2}2\right]_0^3=\frac92$$

## (2)
$f(x,y,z)=1,\quad V=\{(x,y,z)\in\mathbb R^3\mid0\leqq x\leqq1,\ 0\leqq y\leqq x,\ 0\leqq z\leqq xy\}$
@解答
$\dfrac18$
@途中式
$$\begin{aligned}\int_0^1\int_0^x\int_0^{xy}1\,\dd z\,\dd y\,\dd x&=\int_0^1\int_0^xxy\,\dd y\,\dd x\\&=\int_0^1\frac{x^3}2\,\dd x=\frac18\end{aligned}$$

# 問11.3（おまけ） {#q3}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ を求めよ。

## (1)
$f(x,y)=\dfrac y{1+x^2},\quad D=\{(x,y)\in\mathbb R^2\mid x^2\leqq y\leqq x\}$
@解答
$\dfrac56-\dfrac\pi4$
@途中式
$x^2\le y\le x$ より $0\le x\le1$。
$$\begin{aligned}\int_0^1\int_{x^2}^x\frac y{1+x^2}\,\dd y\,\dd x&=\frac12\int_0^1\frac{x^2-x^4}{1+x^2}\,\dd x\\&=\frac12\int_0^1\left(-x^2+2-\frac2{1+x^2}\right)\dd x\\&=\frac56-\frac\pi4\end{aligned}$$

## (2)
$f(x,y)=y\tan^{-1}x,\quad D=\{(x,y)\in\mathbb R^2\mid x+1\leqq y\leqq2,\ x\geqq0\}$
@解答
$\dfrac\pi{12}+\dfrac7{12}-\dfrac56\log2$
@途中式
$0\le x\le1,\ x+1\le y\le2$。内側の積分を行い，部分積分する。
$$\begin{aligned}I&=\frac12\int_0^1(3-2x-x^2)\tan^{-1}x\,\dd x\\&=\frac{5\pi}{24}-\frac12\int_0^1\frac{3x-x^2-x^3/3}{1+x^2}\,\dd x\\&=\frac{5\pi}{24}-\frac12\left[\frac53\log(1+x^2)-x+\tan^{-1}x-\frac{x^2}6\right]_0^1\\&=\frac\pi{12}+\frac7{12}-\frac56\log2\end{aligned}$$
