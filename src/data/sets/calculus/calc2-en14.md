---
subject: calculus
category: exercise
kind: 授業演習
session: 14
course: 微積演習
title: 第14回 広義重積分
pdf: 問題 | calculus/calc2-enshu.pdf | 28@0-20, 29@0-19.7, 30@0-33.5
pdf: 解答 | calculus/calc2-enshu.pdf | 例題14.1=28@20-75.9, 例題14.2=29@19.7-93.2, 41-42
answers: pdf
important: ex2 q1 q2
---

# 例題14.1 {#ex1}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，広義重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ の値を求めよ。

## (1)
$f(x,y)=\dfrac1{(1+x+y)^3},\quad D=\{(x,y)\in\mathbb R^2\mid x,y\geqq0\}$
@解答
$\dfrac12$
@途中式
$K_n=[0,n]\times[0,n]\ (n\in\mathbb N)$ とおくと，$\{K_n\}$ は $D$ の近似列であり，
$$\begin{aligned}\iint_{K_n}f(x,y)\,\dd x\dd y&=\int_0^n\left(\int_0^n(1+x+y)^{-3}\,\dd y\right)\dd x\\&=\int_0^n\left[-\frac{(1+x+y)^{-2}}2\right]_{y=0}^{y=n}\dd x\\&=\int_0^n\frac{(1+x)^{-2}-(1+n+x)^{-2}}2\,\dd x\\&=\left[\frac{-(1+x)^{-1}+(1+n+x)^{-1}}2\right]_0^n\\&=\frac12-\frac1{1+n}+\frac1{2(1+2n)}\to\frac12\quad(n\to\infty).\end{aligned}$$
よって，$\displaystyle\iint_Df(x,y)\,\dd x\dd y=\lim_{n\to\infty}\iint_{K_n}f(x,y)\,\dd x\dd y=\frac12$。

## (2)
$f(x,y)=\dfrac1{\sqrt{x-y}},\quad D=\{(x,y)\in\mathbb R^2\mid0\leqq y<x\leqq1\}$
@解答
$\dfrac43$
@途中式
$K_n=\left\{(x,y)\in\mathbb R^2\,\middle|\,\dfrac1n\leqq x\leqq1,\ 0\leqq y\leqq x-\dfrac1n\right\}\ (n\in\mathbb N)$ とおくと，$\{K_n\}$ は $D$ の近似列であり，
$$\begin{aligned}\iint_{K_n}f(x,y)\,\dd x\dd y&=\int_{\frac1n}^1\left(\int_0^{x-\frac1n}(x-y)^{-\frac12}\,\dd y\right)\dd x\\&=\int_{\frac1n}^1\left[-2(x-y)^{\frac12}\right]_{y=0}^{y=x-\frac1n}\dd x\\&=2\int_{\frac1n}^1\left(x^{\frac12}-\frac1{\sqrt n}\right)\dd x\\&=\frac43\left(1-\frac1{n\sqrt n}\right)-\frac2{\sqrt n}\left(1-\frac1n\right)\\&\to\frac43\quad(n\to\infty).\end{aligned}$$
よって，$\displaystyle\iint_Df(x,y)\,\dd x\dd y=\lim_{n\to\infty}\iint_{K_n}f(x,y)\,\dd x\dd y=\frac43$。

# 例題14.2 {#ex2}
広義重積分 $\displaystyle\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,\dd x\dd y$ について考える。次の問いに答えよ。

## (1)
$B_n=\{(x,y)\in\mathbb R^2\mid x^2+y^2\leqq n^2\}\ (n\in\mathbb N)$ で定まる $\mathbb R^2$ の近似列 $\{B_n\}$ を利用して，広義重積分の値を極座標変換により求めよ。
@解答
$\pi$
@途中式
$x=r\cos\theta,\ y=r\sin\theta$ とおくと，各 $n\in\mathbb N$ に対して，この変換によって写される先が $B_n$ となり，内部でこの変換が1対1となるような集合 $B_n'$ は，$r\geqq0,\ \theta\in[0,2\pi]$ に対して
$$x^2+y^2\leqq n^2\implies r^2\leqq n^2\implies0\leqq r\leqq n$$
より，
$$B_n'=\{(r,\theta)\in\mathbb R^2\mid0\leqq r\leqq n,\ 0\leqq\theta\leqq2\pi\}.$$
また，この変換の Jacobian は
$$\det\begin{pmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{pmatrix}=r\cos^2\theta-(-r\sin^2\theta)=r.$$
よって，
$$\begin{aligned}\iint_{B_n}e^{-(x^2+y^2)}\,\dd x\dd y&=\iint_{B_n'}e^{-r^2}|r|\,\dd r\dd\theta\\&=\int_0^n\left(\int_0^{2\pi}re^{-r^2}\,\dd\theta\right)\dd r\\&=2\pi\int_0^nre^{-r^2}\,\dd r=2\pi\left[-\frac{e^{-r^2}}2\right]_0^n\\&=\pi(1-e^{-n^2})\to\pi\quad(n\to\infty).\end{aligned}$$
したがって，
$$\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,\dd x\dd y=\lim_{n\to\infty}\iint_{B_n}e^{-(x^2+y^2)}\,\dd x\dd y=\pi.$$

## (2)
$I_n=[-n,n]\times[-n,n]\ (n\in\mathbb N)$ で定まる $\mathbb R^2$ の近似列 $\{I_n\}$ を利用して広義重積分を計算することにより，**Gauss 積分** $\displaystyle\int_{-\infty}^\infty e^{-x^2}\,\dd x$ の値を求めよ。
@解答
$\sqrt\pi$
@途中式
広義重積分の値は近似列のとり方によらないので，(1) より
$$\lim_{n\to\infty}\iint_{I_n}e^{-(x^2+y^2)}\,\dd x\dd y=\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,\dd x\dd y=\pi.$$
一方，（1変数の広義積分の定義により）
$$\begin{aligned}&\iint_{I_n}e^{-(x^2+y^2)}\,\dd x\dd y\\&=\int_{-n}^n\left(\int_{-n}^ne^{-(x^2+y^2)}\,\dd y\right)\dd x\\&=\left(\int_{-n}^ne^{-y^2}\,\dd y\right)\left(\int_{-n}^ne^{-x^2}\,\dd x\right)\\&=\left(\int_{-n}^ne^{-x^2}\,\dd x\right)^2\to\left(\int_{-\infty}^\infty e^{-x^2}\,\dd x\right)^2\quad(n\to\infty).\end{aligned}$$
よって
$$\left(\int_{-\infty}^\infty e^{-x^2}\,\dd x\right)^2=\lim_{n\to\infty}\iint_{I_n}e^{-(x^2+y^2)}\,\dd x\dd y=\pi,$$
すなわち $\displaystyle\int_{-\infty}^\infty e^{-x^2}\,\dd x=\sqrt\pi$。

# 問14.1 {#q1}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，広義重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ の値を求めよ。

## (1)
$f(x,y)=\dfrac1{(1+x^2+y^2)^2},\quad D=\{(x,y)\in\mathbb R^2\mid x,y\geqq0\}$
@解答
$\dfrac\pi4$
@途中式
第1象限の半径 $n$ の円板部分 $B_n$ で近似し，極座標変換する。
$$\begin{aligned}\lim_{n\to\infty}\iint_{B_n}\frac{\dd x\,\dd y}{(1+x^2+y^2)^2}&=\lim_{n\to\infty}\frac\pi2\int_0^n\frac r{(1+r^2)^2}\,\dd r\\&=\lim_{n\to\infty}\frac\pi4\left(1-\frac1{1+n^2}\right)=\frac\pi4\end{aligned}$$

## (2)
$f(x,y)=\dfrac x{\sqrt y},\quad D=\{(x,y)\in\mathbb R^2\mid0<y\leqq x\leqq1\}$
@解答
$\dfrac45$
@途中式
$D_\varepsilon=\{(x,y)\mid\varepsilon\le y\le x\le1\}$ として $\varepsilon\downarrow0$。
$$\begin{aligned}\iint_D\frac x{\sqrt y}\,\dd x\,\dd y&=\lim_{\varepsilon\downarrow0}\int_\varepsilon^1\int_\varepsilon^x\frac x{\sqrt y}\,\dd y\,\dd x\\&=\lim_{\varepsilon\downarrow0}\int_\varepsilon^12x(\sqrt x-\sqrt\varepsilon)\,\dd x\\&=\lim_{\varepsilon\downarrow0}\left[\frac45x^{5/2}-\sqrt\varepsilon\,x^2\right]_\varepsilon^1=\frac45\end{aligned}$$

# 問14.2 {#q2}
$D=\{(x,y)\in\mathbb R^2\mid x,y\geqq0\}$ とおき，広義重積分 $\displaystyle\iint_D(x^2+y^2)e^{-(x^2+y^2)}\,\dd x\dd y$ について考える。次の問いに答えよ。

## (1)
$B_n=\{(x,y)\in\mathbb R^2\mid x^2+y^2\leqq n^2,\ x,y\geqq0\}\ (n\in\mathbb N)$ で定まる $D$ の近似列 $\{B_n\}$ を利用して，広義重積分の値を極座標変換により求めよ。
@解答
$\dfrac\pi4$
@途中式
$B_n$ 上で極座標変換すると
$$\begin{aligned}&\iint_{B_n}(x^2+y^2)e^{-(x^2+y^2)}\,\dd x\,\dd y\\&=\frac\pi2\int_0^nr^3e^{-r^2}\,\dd r=\frac\pi4\int_0^{n^2}ue^{-u}\,\dd u\\&=\frac\pi4\left[-(u+1)e^{-u}\right]_0^{n^2}\\&=\frac\pi4\left(1-(n^2+1)e^{-n^2}\right).\end{aligned}$$
$n\to\infty$ とする。

## (2)
$I_n=[0,n]\times[0,n]\ (n\in\mathbb N)$ で定まる $D$ の近似列 $\{I_n\}$ を利用して広義重積分を計算することにより，広義積分 $\displaystyle\int_0^\infty x^2e^{-x^2}\,\dd x$ の値を求めよ。
@解答
$\dfrac{\sqrt\pi}4$
@途中式
正方形近似 $I_n=[0,n]\times[0,n]$ によると
$$\begin{aligned}&\iint_{I_n}(x^2+y^2)e^{-(x^2+y^2)}\,\dd x\,\dd y\\&=2\left(\int_0^nx^2e^{-x^2}\,\dd x\right)\left(\int_0^ne^{-x^2}\,\dd x\right).\end{aligned}$$
Gauss 積分 $\displaystyle\int_0^\infty e^{-x^2}\,\dd x=\frac{\sqrt\pi}2$ と (1) の値を用いれば，
$$\begin{gathered}\frac\pi4=2\left(\int_0^\infty x^2e^{-x^2}\,\dd x\right)\frac{\sqrt\pi}2\\\implies\int_0^\infty x^2e^{-x^2}\,\dd x=\frac{\sqrt\pi}4.\end{gathered}$$
@解説
Gauss 積分の値は，第1象限の $e^{-(x^2+y^2)}$ の積分を円板近似と正方形近似で計算して，
$$\left(\int_0^\infty e^{-x^2}\,\dd x\right)^2=\frac\pi2\int_0^\infty re^{-r^2}\,\dd r=\frac\pi4$$
と求められる。
