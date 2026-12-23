---
subject: calculus
category: exercise
kind: 授業演習
session: 13
course: 微積演習
title: 第13回 極座標変換
pdf: 問題 | calculus/calc2-enshu.pdf | 25@0-18.5, 25@81.8-96.1, 26@0-62.1, 27@33.3-43.6
pdf: 解答 | calculus/calc2-enshu.pdf | 例題13.1=25@18.5-81.8, 例題13.2=26@62.1-89.6, 例題13.2=27@0-33.3, 41
answers: pdf
important: ex1 q1
---

# 例題13.1 {#ex1}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，極座標変換を用いて重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ を求めよ。

## (1)
$f(x,y)=x^2+y^2,\quad D=\{(x,y)\in\mathbb R^2\mid x^2+y^2\leqq1\}$
@解答
$\dfrac\pi2$
@途中式
$x=r\cos\theta,\ y=r\sin\theta$ とおくと，この変換によって写される先が $D$ となり，内部でこの変換が1対1となるような集合 $D'$ は，$r\geqq0,\ \theta\in[0,2\pi]$ に対して
$$\begin{aligned}x^2+y^2\leqq1&\implies r^2\cos^2\theta+r^2\sin^2\theta=r^2\leqq1\\&\implies0\leqq r\leqq1\end{aligned}$$
より，
$$D'=\{(r,\theta)\in\mathbb R^2\mid0\leqq r\leqq1,\ 0\leqq\theta\leqq2\pi\}.$$
また，この変換の Jacobian は
$$\begin{aligned}\det\begin{pmatrix}\partial x/\partial r&\partial x/\partial\theta\\\partial y/\partial r&\partial y/\partial\theta\end{pmatrix}&=\det\begin{pmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{pmatrix}\\&=r\cos^2\theta-(-r\sin^2\theta)=r.\end{aligned}$$
よって，
$$\begin{aligned}\iint_Df(x,y)\,\dd x\dd y&=\iint_{D'}r^2|r|\,\dd r\dd\theta\\&=\int_0^1\left(\int_0^{2\pi}r^3\,\dd\theta\right)\dd r\\&=2\pi\int_0^1r^3\,\dd r=\frac\pi2.\end{aligned}$$

## (2)
$f(x,y)=\sqrt{x^2+y^2},\quad D=\{(x,y)\in\mathbb R^2\mid x^2+y^2\leqq2y\}$
@解答
$\dfrac{32}9$
@途中式
$x=r\cos\theta,\ y=r\sin\theta$ とおくと，この変換によって写される先が $D$ となり，内部でこの変換が1対1となるような集合 $D'$ は，$r\geqq0,\ \theta\in[0,2\pi]$ に対して
$$\begin{aligned}x^2+y^2\leqq2y&\implies r^2\cos^2\theta+r^2\sin^2\theta=r^2\leqq2r\sin\theta\\&\implies0\leqq\theta\leqq\pi\text{ かつ }r\leqq2\sin\theta\end{aligned}$$
より，
$$D'=\{(r,\theta)\in\mathbb R^2\mid0\leqq\theta\leqq\pi,\ 0\leqq r\leqq2\sin\theta\}.$$
また，この変換の Jacobian は (1) より $r$ である。よって，
$$\begin{aligned}\iint_Df(x,y)\,\dd x\dd y&=\iint_{D'}\sqrt{r^2}|r|\,\dd r\dd\theta\\&=\int_0^\pi\left(\int_0^{2\sin\theta}r^2\,\dd r\right)\dd\theta\\&=\int_0^\pi\left[\frac{r^3}3\right]_{r=0}^{r=2\sin\theta}\dd\theta=\frac83\int_0^\pi\sin^3\theta\,\dd\theta.\end{aligned}$$
ここで，$t=\cos\theta$ と置換すると，$\dd t=-\sin\theta\,\dd\theta$ であるから
$$\begin{aligned}\int_0^\pi\sin^3\theta\,\dd\theta&=\int_0^\pi\sin\theta(1-\cos^2\theta)\,\dd\theta\\&=-\int_1^{-1}(1-t^2)\,\dd t=\left[t-\frac{t^3}3\right]_{-1}^1=\frac43.\end{aligned}$$
したがって，$\displaystyle\iint_Df(x,y)\,\dd x\dd y=\frac83\cdot\frac43=\frac{32}9$。

# 問13.1 {#q1}
次の関数 $f$ と集合 $D\subset\mathbb R^2$ に対し，極座標変換を用いて重積分 $\displaystyle\iint_Df(x,y)\,\dd x\dd y$ を求めよ。

## (1)
$f(x,y)=\sqrt{x^2+y^2},\quad D=\{(x,y)\in\mathbb R^2\mid x^2+y^2\leqq1\}$
@解答
$\dfrac{2\pi}3$
@途中式
$x=r\cos\theta,\ y=r\sin\theta$ とおくと，$|J|=r$。$0\le r\le1,\ 0\le\theta\le2\pi$。
$$\iint_D\sqrt{x^2+y^2}\,\dd x\,\dd y=\int_0^{2\pi}\int_0^1r^2\,\dd r\,\dd\theta=\frac{2\pi}3$$

## (2)
$f(x,y)=\dfrac1{x^2+y^2},\quad D=\{(x,y)\in\mathbb R^2\mid1\leqq x^2+y^2\leqq4\}$
@解答
$2\pi\log2$
@途中式
$1\le r\le2,\ 0\le\theta\le2\pi$。
$$\iint_D\frac1{x^2+y^2}\,\dd x\,\dd y=\int_0^{2\pi}\int_1^2\frac1r\,\dd r\,\dd\theta=2\pi\log2$$

## (3)
$f(x,y)=x^2+y^2,\quad D=\{(x,y)\in\mathbb R^2\mid x^2+y^2\leqq2x\}$
@解答
$\dfrac{3\pi}2$
@途中式
$x^2+y^2\le2x$ より $r^2\le2r\cos\theta$。よって原点を除くと $-\pi/2\le\theta\le\pi/2,\ 0<r\le2\cos\theta$。
$$\begin{aligned}\iint_D(x^2+y^2)\,\dd x\,\dd y&=\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}r^3\,\dd r\,\dd\theta\\&=4\int_{-\pi/2}^{\pi/2}\cos^4\theta\,\dd\theta=\frac{3\pi}2\end{aligned}$$
ただし $\cos^4\theta=(3+4\cos2\theta+\cos4\theta)/8$ を利用した。

# 例題13.2 {#ex2}
次の $f$ と $V\subset\mathbb R^3$ に対し，極座標変換を用いて重積分 $\displaystyle\iiint_Vf(x,y,z)\,\dd x\dd y\dd z$ を求めよ。
$$\begin{gathered}f(x,y,z)=1-(x^2+y^2+z^2),\\V=\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2\leqq1\}\end{gathered}$$
@参考 空間の極座標
$x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$ とおくと，この変換 $\Phi_3$ による Jacobian は
$$\begin{aligned}J\Phi_3&=\det\begin{pmatrix}\partial x/\partial r&\partial x/\partial\theta&\partial x/\partial\phi\\\partial y/\partial r&\partial y/\partial\theta&\partial y/\partial\phi\\\partial z/\partial r&\partial z/\partial\theta&\partial z/\partial\phi\end{pmatrix}\\&=\det\begin{pmatrix}\sin\theta\cos\phi&r\cos\theta\cos\phi&-r\sin\theta\sin\phi\\\sin\theta\sin\phi&r\cos\theta\sin\phi&r\sin\theta\cos\phi\\\cos\theta&-r\sin\theta&0\end{pmatrix}\\&=\cos\theta\cdot\det\begin{pmatrix}r\cos\theta\cos\phi&-r\sin\theta\sin\phi\\r\cos\theta\sin\phi&r\sin\theta\cos\phi\end{pmatrix}\\&\quad-(-r\sin\theta)\det\begin{pmatrix}\sin\theta\cos\phi&-r\sin\theta\sin\phi\\\sin\theta\sin\phi&r\sin\theta\cos\phi\end{pmatrix}\\&=r^2\sin\theta\cos^2\theta+r^2\sin^3\theta=r^2\sin\theta.\end{aligned}$$
よって，重積分 $\displaystyle\iiint_Vf(x,y,z)\,\dd x\dd y\dd z\ (V=\Phi_3(\Omega))$ は次のように変換できる：
$$\begin{gathered}\iiint_Vf(x,y,z)\,\dd x\dd y\dd z=\\\iiint_\Omega f(r\sin\theta\cos\phi,r\sin\theta\sin\phi,r\cos\theta)\,r^2|\sin\theta|\,\dd r\dd\theta\dd\phi,\end{gathered}$$
$$\begin{aligned}\Phi_3(\Omega)=\{(x,y,z)\in\mathbb R^3\mid{}&x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\\&z=r\cos\theta,\ (r,\theta,\phi)\in\Omega\}.\end{aligned}$$
@解答
$\dfrac{8\pi}{15}$
@途中式
$x=r\sin\theta\cos\phi,\ y=r\sin\theta\sin\phi,\ z=r\cos\theta$ とおくと，この変換によって写される先が $V$ となり，内部でこの変換が1対1となるような集合 $V'$ は，$r\geqq0,\ \theta\in[0,\pi],\ \phi\in[0,2\pi]$ に対して
$$x^2+y^2+z^2\leqq1\implies r^2\leqq1\implies0\leqq r\leqq1$$
より，
$$V'=\{(r,\theta,\phi)\in\mathbb R^3\mid0\leqq r\leqq1,\ 0\leqq\theta\leqq\pi,\ 0\leqq\phi\leqq2\pi\}.$$
また，この変換の Jacobian は $r^2\sin\theta$ である。よって，
$$\begin{aligned}&\iiint_Vf(x,y,z)\,\dd x\dd y\dd z\\&=\iiint_{V'}(1-r^2)r^2|\sin\theta|\,\dd r\dd\theta\dd\phi\\&=\int_0^1\left\{\int_0^\pi\left(\int_0^{2\pi}(r^2-r^4)\sin\theta\,\dd\phi\right)\dd\theta\right\}\dd r\\&=2\pi\int_0^1\left(\int_0^\pi(r^2-r^4)\sin\theta\,\dd\theta\right)\dd r\\&=2\pi\int_0^1\left[-(r^2-r^4)\cos\theta\right]_{\theta=0}^{\theta=\pi}\dd r\\&=4\pi\int_0^1(r^2-r^4)\,\dd r=\frac{8\pi}{15}.\end{aligned}$$

# 問13.2 {#q2}
次の $f$ と $V\subset\mathbb R^3$ に対し，極座標変換を用いて重積分 $\displaystyle\iiint_Vf(x,y,z)\,\dd x\dd y\dd z$ を求めよ。
$$\begin{gathered}f(x,y,z)=\sqrt{x^2+y^2+z^2},\\V=\{(x,y,z)\in\mathbb R^3\mid x^2+y^2+z^2\leqq4\}\end{gathered}$$
@解答
$16\pi$
@途中式
球座標 $x=r\sin\theta\cos\varphi,\ y=r\sin\theta\sin\varphi,\ z=r\cos\theta$ とおく。ヤコビアンの絶対値は $r^2\sin\theta$。積分範囲は $0\le r\le2,\ 0\le\theta\le\pi,\ 0\le\varphi\le2\pi$。
$$\begin{aligned}\iiint_V\sqrt{x^2+y^2+z^2}\,\dd x\,\dd y\,\dd z&=\int_0^{2\pi}\int_0^\pi\int_0^2r^3\sin\theta\,\dd r\,\dd\theta\,\dd\varphi\\&=(2\pi)\cdot2\cdot\left[\frac{r^4}4\right]_0^2=16\pi\end{aligned}$$
