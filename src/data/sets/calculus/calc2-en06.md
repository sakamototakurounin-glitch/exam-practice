---
subject: calculus
category: exercise
kind: 授業演習
session: 6
course: 微積演習
title: 第6回 偏導関数・調和関数
pdf: 問題 | calculus/calc2-enshu.pdf | 11@0-19.7, 11@46.5-57.3, 12@0-32.6, 12@52.9-62.2
pdf: 解答 | calculus/calc2-enshu.pdf | 例題6.1=11@19.7-46.5, 例題6.2=12@32.6-52.9, 34-35
answers: pdf
important: ex1 q1
---

# 例題6.1 {#ex1}
関数 $f(x,y)=x^3+5xy+x^2y^3$ の2階までの偏導関数をすべて求めよ。
@参考 ポイント
偏微分は「微分する文字以外はすべて定数とみなす」のがポイント。また，$f_{xy}=(f_x)_y$ を求めてその関数が定義域上で連続であれば，Schwarz の定理より $f_{yx}=f_{xy}$ なので計算量が減らせる。
@解答
すべての $(x,y)\in\mathbb R^2$ に対して
$$\begin{aligned}f_x(x,y)&=3x^2+5y+2xy^3,\\f_y(x,y)&=5x+3x^2y^2,\\f_{xx}(x,y)&=6x+2y^3,\\f_{xy}(x,y)&=f_{yx}(x,y)=5+6xy^2,\\f_{yy}(x,y)&=6x^2y\end{aligned}$$
@途中式
$$\begin{aligned}f_x&=\frac\partial{\partial x}(x^3+5xy+x^2y^3),\\f_y&=\frac\partial{\partial y}(x^3+5xy+x^2y^3),\\f_{xx}&=(f_x)_x=\frac\partial{\partial x}(3x^2+5y+2xy^3),\\f_{xy}&=(f_x)_y=\frac\partial{\partial y}(3x^2+5y+2xy^3),\\f_{yy}&=(f_y)_y=\frac\partial{\partial y}(5x+3x^2y^2)\end{aligned}$$

# 問6.1 {#q1}
次の関数の2階までの偏導関数をすべて求めよ。

## (1)
$f(x,y)=2x^2y^2-xy^3$
@解答
$$\begin{aligned}f_x&=4xy^2-y^3,&f_y&=4x^2y-3xy^2,\\f_{xx}&=4y^2,&f_{yy}&=4x^2-6xy,\\f_{xy}&=f_{yx}=8xy-3y^2\end{aligned}$$

## (2)
$f(x,y)=\dfrac xy$
@解答
$y\ne0$ で
$$\begin{aligned}f_x&=\frac1y,&f_y&=-\frac x{y^2},\\f_{xx}&=0,&f_{yy}&=\frac{2x}{y^3},\\f_{xy}&=f_{yx}=-\frac1{y^2}\end{aligned}$$

## (3)
$f(x,y)=e^{-x}\sin(y^2)$
@解答
$$\begin{aligned}f_x&=-e^{-x}\sin(y^2),\\f_y&=2ye^{-x}\cos(y^2),\\f_{xx}&=e^{-x}\sin(y^2),\\f_{xy}&=f_{yx}=-2ye^{-x}\cos(y^2),\\f_{yy}&=e^{-x}\{2\cos(y^2)-4y^2\sin(y^2)\}\end{aligned}$$

## (4)
$f(x,y)=xy^2e^{3xy}$
@解答
$E=e^{3xy}$ とおくと
$$\begin{aligned}f_x&=y^2(1+3xy)E,\\f_y&=xy(2+3xy)E,\\f_{xx}&=3y^3(2+3xy)E,\\f_{xy}&=f_{yx}=y(2+12xy+9x^2y^2)E,\\f_{yy}&=x(2+12xy+9x^2y^2)E\end{aligned}$$

## (5)
$f(x,y)=\sqrt{x^2+y^2}$
@解答
$r=\sqrt{x^2+y^2}>0$ で
$$\begin{aligned}f_x&=\frac xr,&f_y&=\frac yr,\\f_{xx}&=\frac{y^2}{r^3},&f_{yy}&=\frac{x^2}{r^3},\\f_{xy}&=f_{yx}=-\frac{xy}{r^3}\end{aligned}$$
@解説
原点では $f(h,0)=|h|$ なので $f_x(0,0)$ が存在しない。同様に $f_y(0,0)$ も存在しない。

## (6)
$f(x,y)=\tan^{-1}(xy)$
@解答
$q=1+x^2y^2$ とおくと
$$\begin{aligned}f_x&=\frac yq,&f_y&=\frac xq,\\f_{xx}&=-\frac{2xy^3}{q^2},&f_{yy}&=-\frac{2x^3y}{q^2},\\f_{xy}&=f_{yx}=\frac{1-x^2y^2}{q^2}\end{aligned}$$

# 例題6.2 {#ex2}
2変数関数 $f(x,y)=x^2-y^2$ が調和関数であることを示せ。
@参考 Laplacian と調和関数
$(x,y)$ 平面（resp. $(x,y,z)$ 空間）において，
$$\Delta=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}\quad\left(\text{resp. }\Delta=\frac{\partial^2}{\partial x^2}+\frac{\partial^2}{\partial y^2}+\frac{\partial^2}{\partial z^2}\right)$$
で定まる $\Delta$ を **Laplacian** とよぶ。このとき，2変数関数 $f=f(x,y)$，3変数関数 $g=g(x,y,z)$ に対し，
$$\Delta f=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2},\quad\Delta g=\frac{\partial^2g}{\partial x^2}+\frac{\partial^2g}{\partial y^2}+\frac{\partial^2g}{\partial z^2}.$$
また，$\Delta h=0$ を満たす $C^2$ 級関数 $h$ を調和関数とよぶ。
@途中式
2階までの偏導関数をすべて求める。すべての $(x,y)\in\mathbb R^2$ に対して
$$\begin{aligned}f_x&=2x,&f_{xx}&=2,&f_{xy}&=0,\\f_y&=-2y,&f_{yx}&=0,&f_{yy}&=-2.\end{aligned}$$
特に $f$ とこれらの偏導関数はすべて $\mathbb R^2$ 上で連続である。すなわち $f$ は $\mathbb R^2$ 上で $C^2$ 級である。さらに，すべての $(x,y)\in\mathbb R^2$ に対して
$$\Delta f(x,y)=f_{xx}(x,y)+f_{yy}(x,y)=2+(-2)=0.$$
よって，$f$ は調和関数である。

# 問6.2 {#q2}
2変数関数 $f(x,y)=\log(x^2+y^2)\ ((x,y)\ne(0,0))$ が調和関数であることを示せ。
@途中式
$r^2=x^2+y^2>0$ とおくと
$$\begin{gathered}f_x=\frac{2x}{r^2},\quad f_y=\frac{2y}{r^2},\\f_{xx}=\frac2{r^2}-\frac{4x^2}{r^4},\quad f_{yy}=\frac2{r^2}-\frac{4y^2}{r^4}.\end{gathered}$$
$f$ は原点を除いて $C^2$ 級であり，
$$\Delta f=f_{xx}+f_{yy}=\frac4{r^2}-\frac{4(x^2+y^2)}{r^4}=0.$$
よって $\mathbb R^2\setminus\{(0,0)\}$ 上で調和関数である。

# 問6.3（おまけ） {#q3}
3変数関数 $g(x,y,z)=\dfrac1{\sqrt{x^2+y^2+z^2}}\ ((x,y,z)\ne(0,0,0))$ が調和関数であることを示せ。
@途中式
$r=\sqrt{x^2+y^2+z^2}>0$ とおく。$g=1/r$ は原点を除いて $C^2$ 級であり，
$$g_x=-\frac x{r^3},\quad g_{xx}=-\frac1{r^3}+\frac{3x^2}{r^5}.$$
$y,z$ に関しても同様に計算すると，
$$\Delta g=-\frac3{r^3}+\frac{3(x^2+y^2+z^2)}{r^5}=0.$$
よって $\mathbb R^3\setminus\{(0,0,0)\}$ 上で調和関数である。
