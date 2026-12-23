---
subject: calculus
category: exercise
kind: 授業演習
session: 12
course: 微積演習
title: 第12回 積分順序の変更
pdf: 問題 | calculus/calc2-enshu.pdf | 23@0-52, 23@69.4-78.8, 24@0-11.5, 24@65.1-80.6
pdf: 解答 | calculus/calc2-enshu.pdf | 例題12.1=23@52-69.4, 例題12.2=24@11.5-65.1, 40
answers: pdf
important: ex2 q2
---

# 例題12.1 {#ex1}
連続関数 $f$ に対し，累次積分 $\displaystyle\int_0^1\left(\int_{x^2}^xf(x,y)\,\dd y\right)\dd x$ の積分順序を変更せよ。
@参考 横線型領域と積分の順序変更
$\psi_1,\psi_2:[c,d]\to\mathbb R$ は連続とし，$[c,d]$ 上で $\psi_1\leqq\psi_2$ とする。このとき，
$$D=\{(x,y)\in\mathbb R^2\mid c\leqq y\leqq d,\ \psi_1(y)\leqq x\leqq\psi_2(y)\}$$
と表される集合を（$\psi_1,\psi_2$ によって定まる $y$ についての）$[c,d]$ 上の横線型領域とよぶ。このとき，$f$ が $D$ 内部で有界かつ連続ならば，
$$\iint_Df(x,y)\,\dd x\dd y=\int_c^d\left(\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,\dd x\right)\dd y.$$
これより，$D$ が $\varphi_1,\varphi_2$ によって定まる $[a,b]$ 上の縦線型領域でもあるとき，すなわち
$$D=\{(x,y)\in\mathbb R^2\mid a\leqq x\leqq b,\ \varphi_1(x)\leqq y\leqq\varphi_2(x)\}$$
も成り立つとき，
$$\begin{aligned}\int_a^b\left(\int_{\varphi_1(x)}^{\varphi_2(x)}f(x,y)\,\dd y\right)\dd x&=\int_c^d\left(\int_{\psi_1(y)}^{\psi_2(y)}f(x,y)\,\dd x\right)\dd y\\&=\iint_Df(x,y)\,\dd x\dd y.\end{aligned}$$
@解答
$$\int_0^1\left(\int_{x^2}^xf(x,y)\,\dd y\right)\dd x=\int_0^1\left(\int_y^{\sqrt y}f(x,y)\,\dd x\right)\dd y$$
@途中式
積分領域 $D$ を図示することにより，
$$\begin{aligned}D&=\{(x,y)\in\mathbb R^2\mid0\leqq x\leqq1,\ x^2\leqq y\leqq x\}\\&=\{(x,y)\in\mathbb R^2\mid0\leqq y\leqq1,\ y\leqq x\leqq\sqrt y\}\end{aligned}$$
であることがわかる。

# 問12.1 {#q1}
連続関数 $f$ に対し，次の累次積分の積分順序を変更せよ。

## (1)
$\displaystyle\int_0^2\left(\int_{y^2}^{2y}f(x,y)\,\dd x\right)\dd y$
@解答
$$\int_0^4\left(\int_{x/2}^{\sqrt x}f(x,y)\,\dd y\right)\dd x$$
@途中式
$0\le y\le2,\ y^2\le x\le2y$ は $0\le x\le4,\ x/2\le y\le\sqrt x$ と同値。

## (2)
$\displaystyle\int_{-1}^1\left(\int_0^{1-y^2}f(x,y)\,\dd x\right)\dd y$
@解答
$$\int_0^1\left(\int_{-\sqrt{1-x}}^{\sqrt{1-x}}f(x,y)\,\dd y\right)\dd x$$
@途中式
$-1\le y\le1,\ 0\le x\le1-y^2$ は $0\le x\le1,\ -\sqrt{1-x}\le y\le\sqrt{1-x}$ と同値。

# 例題12.2 {#ex2}
次の累次積分の積分順序を変更し，計算しやすい積分順序でその値を求めよ。

## (1)
$\displaystyle\int_0^1\left(\int_x^1\sin\frac{\pi y^2}2\,\dd y\right)\dd x$
@解答
$\dfrac1\pi$
@途中式
積分領域 $D$ を図示することにより，
$$\begin{aligned}D&=\{(x,y)\in\mathbb R^2\mid0\leqq x\leqq1,\ x\leqq y\leqq1\}\\&=\{(x,y)\in\mathbb R^2\mid0\leqq y\leqq1,\ 0\leqq x\leqq y\}\end{aligned}$$
であることがわかるので，
$$\int_0^1\left(\int_x^1\sin\frac{\pi y^2}2\,\dd y\right)\dd x=\int_0^1\left(\int_0^y\sin\frac{\pi y^2}2\,\dd x\right)\dd y$$
が成り立つ。被積分関数が $x$ に依存していないので，右辺の方が計算しやすい。実際，
$$\begin{aligned}\int_0^1\left(\int_0^y\sin\frac{\pi y^2}2\,\dd x\right)\dd y&=\int_0^1y\sin\frac{\pi y^2}2\,\dd y\\&=\left[-\frac1\pi\cos\frac{\pi y^2}2\right]_0^1=\frac1\pi\end{aligned}$$
と求められる。

## (2)
$\displaystyle\int_0^1\left(\int_y^1e^{x^2}\,\dd x\right)\dd y$
@解答
$\dfrac{e-1}2$
@途中式
積分領域 $D$ を図示することにより，
$$\begin{aligned}D&=\{(x,y)\in\mathbb R^2\mid0\leqq y\leqq1,\ y\leqq x\leqq1\}\\&=\{(x,y)\in\mathbb R^2\mid0\leqq x\leqq1,\ 0\leqq y\leqq x\}\end{aligned}$$
であることがわかるので，
$$\int_0^1\left(\int_y^1e^{x^2}\,\dd x\right)\dd y=\int_0^1\left(\int_0^xe^{x^2}\,\dd y\right)\dd x$$
が成り立つ。$e^{x^2}$ の積分は一般に初等関数で表すことはできないので，右辺の方から計算するのがよい。実際，
$$\begin{aligned}\int_0^1\left(\int_0^xe^{x^2}\,\dd y\right)\dd x&=\int_0^1xe^{x^2}\,\dd x\\&=\left[\frac{e^{x^2}}2\right]_0^1=\frac{e-1}2\end{aligned}$$
と求められる。

# 問12.2 {#q2}
次の累次積分の積分順序を変更し，計算しやすい積分順序でその値を求めよ。

## (1)
$\displaystyle\int_1^e\left(\int_0^{\log x}\frac{y+1}x\,\dd y\right)\dd x$
@解答
$\dfrac23$
@途中式
$1\le x\le e,\ 0\le y\le\log x$ は $0\le y\le1,\ e^y\le x\le e$ と同値。
$$\int_0^1\int_{e^y}^e\frac{y+1}x\,\dd x\,\dd y=\int_0^1(y+1)(1-y)\,\dd y=\frac23$$

## (2)
$\displaystyle\int_0^1\left(\int_0^{\sqrt{1-y^2}}\sqrt{1-x^2}\,\dd x\right)\dd y$
@解答
$\dfrac23$
@途中式
領域は単位円の第1象限部分。順序変更して
$$\int_0^1\int_0^{\sqrt{1-x^2}}\sqrt{1-x^2}\,\dd y\,\dd x=\int_0^1(1-x^2)\,\dd x=\frac23$$

## (3)
$\displaystyle\int_0^\pi\left(\int_y^\pi\frac{\sin x}x\,\dd x\right)\dd y$
@解答
$2$
@途中式
$0\le y\le\pi,\ y\le x\le\pi$ は $0\le x\le\pi,\ 0\le y\le x$ と同値。$\sin x/x$ は $x=0$ で連続延長して考える。
$$\int_0^\pi\int_0^x\frac{\sin x}x\,\dd y\,\dd x=\int_0^\pi\sin x\,\dd x=2$$

## (4)
$\displaystyle\int_0^1\left(\int_x^1e^{-y^2}\,\dd y\right)\dd x$
@解答
$\dfrac{1-e^{-1}}2$
@途中式
$0\le x\le1,\ x\le y\le1$ は $0\le y\le1,\ 0\le x\le y$ と同値。
$$\begin{aligned}\int_0^1\int_0^ye^{-y^2}\,\dd x\,\dd y&=\int_0^1ye^{-y^2}\,\dd y\\&=\left[-\frac12e^{-y^2}\right]_0^1=\frac{1-e^{-1}}2\end{aligned}$$
