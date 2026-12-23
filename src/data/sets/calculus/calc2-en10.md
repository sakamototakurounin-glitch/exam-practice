---
subject: calculus
category: exercise
kind: 授業演習
session: 10
course: 微積演習
title: 第10回 条件付き極値
pdf: 問題 | calculus/calc2-enshu.pdf | 19@0-10.9, 20@20.6-28.8
pdf: 解答 | calculus/calc2-enshu.pdf | 例題10.1=19@10.9-96.1, 例題10.1=20@0-20.6, 38
answers: pdf
---

# 例題10.1 {#ex1}
$x^2+y^2+z^2=1$ という条件下で $x^2+2yz$ の最大値と最小値を求めよ。
@解答
最大値 $1$，最小値 $-1$
@途中式
$f(x,y,z)=x^2+2yz,\ g(x,y,z)=x^2+y^2+z^2-1$ とおく。
$S=\{(x,y,z)\mid g(x,y,z)=0\}$ は（原点を中心とする半径 $1$ の球面なので）有界閉集合で，$f$ は連続であるから，最大値・最小値定理により $f$ は $S$ 上で最大値と最小値をとる。よって，$f$ の極値の中で最大のものと最小のものを求めればよい。
また，$g_x=2x,\ g_y=2y,\ g_z=2z$ より
$$g_x=g_y=g_z=0\iff(x,y,z)=(0,0,0)$$
だが，$g(0,0,0)=-1\ne0$ より $(0,0,0)\notin S$ であるため，$S$ 上で $g_x=g_y=g_z=0$ となることはない。よって，Lagrange の未定乗数法から $f$ のすべての極値が求まる。
未定乗数を $\lambda$ とする。$f_x=2x,\ f_y=2z,\ f_z=2y$ であるから，
$$\begin{aligned}&\begin{cases}g=0\\f_x-\lambda g_x=0\\f_y-\lambda g_y=0\\f_z-\lambda g_z=0\end{cases}\iff\begin{cases}x^2+y^2+z^2-1=0\\2x-2\lambda x=0\\2z-2\lambda y=0\\2y-2\lambda z=0\end{cases}\\&\iff\begin{cases}x^2+y^2+z^2-1=0&\cdots\text{(i)}\\x(1-\lambda)=0&\cdots\text{(ii)}\\z=\lambda y&\cdots\text{(iii)}\\y=\lambda z&\cdots\text{(iv)}\end{cases}\end{aligned}$$
(ii) より $x=0$ または $\lambda=1$ である。

**$x=0$ のとき**
(iv) を (iii) に代入すると $z=\lambda^2z$ より $\lambda=\pm1$ または $z=0$ である。$z=0$ のときは (i) より $y=\pm1$ となるが，(iv) より $\pm1=0$ となってしまい不適。したがって $\lambda=\pm1$。これより $\lambda=1$ のときは (iii) より $z=y$ であるから，(i) より
$$2y^2-1=0\iff y^2=\frac12\iff y=\pm\frac1{\sqrt2}.$$
$\lambda=-1$ のときは (iii) から $z=-y$ であるが，同様に (i) より $y=\pm\dfrac1{\sqrt2}$。したがって，連立方程式の解は（複号同順）
$$(x,y,z)=\left(0,\pm\frac1{\sqrt2},\pm\frac1{\sqrt2}\right),\ \left(0,\pm\frac1{\sqrt2},\mp\frac1{\sqrt2}\right).$$
このとき，$f(x,y,z)=x^2+2yz$ の値は
$$\begin{aligned}f\left(0,\pm\tfrac1{\sqrt2},\pm\tfrac1{\sqrt2}\right)&=0^2+2\cdot\left(\tfrac1{\sqrt2}\right)^2=1,\\f\left(0,\pm\tfrac1{\sqrt2},\mp\tfrac1{\sqrt2}\right)&=0^2-2\cdot\left(\tfrac1{\sqrt2}\right)^2=-1.\end{aligned}$$

**$\lambda=1$ のとき**
(iii) より $z=y$ であるから，(i) より $x^2+2y^2-1=0$。よって常に
$$f(x,y,z)=x^2+2yz=x^2+2y^2=1$$
が成り立つ。
これより，$f$ の極値の候補は $1,-1$ の2つであり，これらの中に最大値と最小値が含まれるので，最大値は $1$，最小値は $-1$ となる。

# 問10.1 {#q1}
$x^2+y^2+z^2=1$ という条件下で $xy+yz+zx$ の最大値と最小値を求めよ。
@解答
最大値 $1$，最小値 $-\dfrac12$
@途中式
制約集合はコンパクトで，等式制約の勾配はその上で消えない。よって最大・最小は存在し，Lagrange の未定乗数法を適用できる。
$$L=xy+yz+zx-\lambda(x^2+y^2+z^2-1).$$
$L_x=L_y=L_z=0$ より $y+z=2\lambda x,\ z+x=2\lambda y,\ x+y=2\lambda z$。3式の和から $(1-\lambda)(x+y+z)=0$。
・$x+y+z=0$ のとき，$xy+yz+zx=-1/2$。
・$\lambda=1$ のとき，3式より $x=y=z=\pm1/\sqrt3$。$xy+yz+zx=1$。
最小は球面上の $x+y+z=0$ 全体で達成する。

# 問10.2（おまけ） {#q2}
$x^2+y^2+2z^2=2$ という条件下で $xy$ の最大値と最小値を求めよ。
@解答
最大値 $1$：$(1,1,0),\ (-1,-1,0)$
最小値 $-1$：$(1,-1,0),\ (-1,1,0)$
@途中式
$2|xy|\le x^2+y^2=2-2z^2\le2$ より $-1\le xy\le1$。等号条件は $z=0,\ |x|=|y|=1$。
