---
subject: calculus
category: exercise
kind: 授業演習
session: 9
course: 微積演習
title: 第9回 極値
pdf: 問題 | calculus/calc2-en09-problems.pdf | 1
pdf: 解答 | calculus/calc2-en09-answers.pdf | 1-3
answers: pdf
important: ex1 q1
---

# 例題9.1 | D ≠ 0 の場合 {#ex1}
関数 $f(x,y)=x^2+xy+y^2-4x-2y$ の極値を求めよ。
@解答
$(2,0)$ で極小値 $-4$ をとる。
@途中式
$f$ が極値をとる点の候補を求める。
$$f_x(x,y)=2x+y-4,\quad f_y(x,y)=x+2y-2$$
であるから，
$$\begin{aligned}f_x=f_y=0&\iff\begin{cases}2x+y-4=0\\x+2y-2=0\end{cases}\\&\iff\begin{cases}2(2-2y)+y-4=0\\x=2-2y\end{cases}\\&\iff(x,y)=(2,0).\end{aligned}$$
$f$ が $(2,0)$ で極値をとるかどうか調べる。$D(x,y)=f_{xy}^2(x,y)-f_{xx}(x,y)f_{yy}(x,y)$ とする。
$$f_{xy}(x,y)=1,\quad f_{xx}(x,y)=2,\quad f_{yy}(x,y)=2$$
より，
$$D(2,0)=1^2-2\cdot2=-3<0,\quad f_{xx}(2,0)=2>0.$$
よって，$f$ は $(2,0)$ で極小値をとり，その値は $f(2,0)=2^2+2\cdot0+0^2-4\cdot2-2\cdot0=-4$。

# 問9.1 {#q1}
次の2変数関数の極値を求めよ。

## (1)
$f(x,y)=1-2x^2-xy-y^2+2x-3y$
@解答
$(1,-2)$ で極大値 $5$。極小値はない。
@途中式
$$\begin{gathered}f_x=-4x-y+2=0,\ f_y=-x-2y-3=0\\\iff(x,y)=(1,-2).\end{gathered}$$
$f_{xx}=-4,\ f_{xy}=-1,\ f_{yy}=-2$ より $D=f_{xy}^2-f_{xx}f_{yy}=1-8=-7<0$。$f_{xx}<0$ なので極大。

## (2)
$f(x,y)=x^2+2xy-3y^2+4x+4y$
@解答
極値なし。
@途中式
$$\begin{gathered}f_x=2x+2y+4=0,\ f_y=2x-6y+4=0\\\iff(x,y)=(-2,0).\end{gathered}$$
$f_{xx}=2,\ f_{xy}=2,\ f_{yy}=-6$ より $D=16>0$。鞍点である。

## (3)
$f(x,y)=x^3+y^2-6xy$
@解答
$(6,18)$ で極小値 $-108$。極大値はない。
@途中式
$$\begin{gathered}f_x=3x^2-6y=0,\ f_y=2y-6x=0\\\iff(x,y)=(0,0),\ (6,18).\end{gathered}$$
$f_{xx}=6x,\ f_{xy}=-6,\ f_{yy}=2$ より $D=36-12x$。
・$(0,0)$：$D=36>0$ なので鞍点。
・$(6,18)$：$D=-36<0$ かつ $f_{xx}=36>0$ なので極小。

# 例題9.2 | D = 0 の場合 {#ex2}
関数 $f(x,y)=x^4+y^4-4x^3$ の極値を求めよ。
@解答
$(3,0)$ で極小値 $-27$ をとる。$(0,0)$ では極値をとらない。
@途中式
$f$ が極値をとる点の候補を求める。
$$f_x(x,y)=4x^3-12x^2,\quad f_y(x,y)=4y^3$$
であるから，
$$\begin{aligned}f_x=f_y=0&\iff\begin{cases}4x^3-12x^2=0\\4y^3=0\end{cases}\\&\iff\begin{cases}4x^2(x-3)=0\\y=0\end{cases}\\&\iff(x,y)=(0,0)\text{ または }(3,0).\end{aligned}$$
$f$ が各点で極値をとるかどうか調べる。ここで，
$$f_{xy}=0,\quad f_{xx}=12x^2-24x,\quad f_{yy}=12y^2$$
より，$D=f_{xy}^2-f_{xx}f_{yy}$ について
$$\begin{aligned}D(0,0)&=0^2-0\cdot0=0,\\D(3,0)&=0^2-(12\cdot3^2-24\cdot3)\cdot0=0\end{aligned}$$
であるので，2点 $(0,0),(3,0)$ とも $f_{xx}$ の正負では判定できない。

**点 $(0,0)$ について**
直線 $y=0$ 上では
$$f(x,0)-f(0,0)=x^4-4x^3=x^3(x-4)\begin{cases}>0&(x<0),\\<0&(0<x<4).\end{cases}$$
よって，点 $(0,0)$ のまわりで $f$ のとる値は $f(0,0)$ より大きくも小さくもなるので，$f$ は $(0,0)$ で極値をとらない。

**点 $(3,0)$ について**
すべての点 $(x,y)\ne(3,0)$ に対して，
$$\begin{aligned}f(x,y)-f(3,0)&=x^4+y^4-4x^3-(3^4-4\cdot3^3)\\&=(x-3)^2(x^2+2x+3)+y^4\\&=(x-3)^2[(x+1)^2+2]+y^4>0.\end{aligned}$$
よって，点 $(3,0)$ のまわりで $f$ のとる値は $f(3,0)$ より大きくなるので，$f$ は $(3,0)$ で極小値をとり，その値は $f(3,0)=3^4-4\cdot3^3=-27$。

# 問9.2 {#q2}
関数 $f(x,y)=y^2-x^4$ の極値を求めよ。
@解答
極値なし。
@途中式
$f_x=-4x^3,\ f_y=2y$ より停留点は $(0,0)$ のみ。$D(0,0)=0$ なので判定法は使えない。
$$\begin{aligned}f(x,0)&=-x^4<0\ (x\ne0),\\f(0,y)&=y^2>0\ (y\ne0).\end{aligned}$$
原点の任意の近傍に $f(0,0)=0$ より大きい値と小さい値が存在するため，極値なし。
