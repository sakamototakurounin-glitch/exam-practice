---
subject: calculus
category: exercise
kind: 授業演習
session: 5
course: 微積演習
title: 第5回 多変数関数の極限・連続性
pdf: 問題 | calculus/calc2-enshu.pdf | 9@0-16.1, 9@44.4-49.2, 10@0-15.9, 10@51.4-63.1
pdf: 解答 | calculus/calc2-enshu.pdf | 例題5.1=9@16.1-44.4, 例題5.2=10@15.9-51.4, 34
answers: pdf
---

# 例題5.1 {#ex1}
次の2変数関数が $(0,0)$ において極限値をもつかどうか調べよ。

## (1)
$\dfrac{xy}{\sqrt{x^2+y^2}}$
@解答
極限値 $0$ をもつ。
@途中式
$(x,y)\ne(0,0)$ とし，$x=r\cos\theta,\ y=r\sin\theta\ (r>0,\ 0\leqq\theta<2\pi)$ と表すと，$(x,y)\to(0,0)$ のとき $r\to0$ である。このとき，
$$\begin{aligned}\left|\frac{xy}{\sqrt{x^2+y^2}}\right|&=\left|\frac{r^2\cos\theta\sin\theta}r\right|\\&=r|\cos\theta|\cdot|\sin\theta|\leqq r\to0\quad(r\to0)\end{aligned}$$
であるから，はさみうちの原理により $\displaystyle\lim_{(x,y)\to(0,0)}\frac{xy}{\sqrt{x^2+y^2}}=0$。

## (2)
$\dfrac y{\sqrt{x^2+y^2}}$
@解答
極限値は存在しない。
@途中式
$m\in\mathbb R$ とすると，直線 $y=mx\ (x>0)$ 上では
$$\frac y{\sqrt{x^2+y^2}}=\frac{mx}{\sqrt{x^2+m^2x^2}}=\frac m{\sqrt{1+m^2}}.$$
これより特に，直線 $y=mx\ (x>0)$ 上を点 $(x,y)$ が $(0,0)$ に近付くときの関数 $\dfrac y{\sqrt{x^2+y^2}}$ の値は $m\in\mathbb R$ によって変わるので，$(0,0)$ における極限値は存在しない。

# 問5.1 {#q1}
2変数関数 $\dfrac y{\sqrt{x^4+y^2}}$ が $(0,0)$ において極限値をもつかどうか調べよ。
@解答
極限は存在しない。
@途中式
$y=0\ (x\ne0)$ に沿うと $y/\sqrt{x^4+y^2}=0$。一方，$x=0,\ y>0$ に沿うと
$$\frac y{\sqrt{x^4+y^2}}=\frac y{|y|}=1.$$
原点に近づく経路によって値が異なるため，極限は存在しない。

# 例題5.2 {#ex2}
次の2変数関数の点 $(0,0)$ における連続性を調べよ。

## (1)
$$f(x,y)=\begin{cases}\dfrac{xy^2}{x^2+y^2}&((x,y)\ne(0,0))\\0&((x,y)=(0,0))\end{cases}$$
@解答
$(0,0)$ において連続である。
@途中式
$(x,y)\ne(0,0)$ とし，$x=r\cos\theta,\ y=r\sin\theta\ (r>0,\ 0\leqq\theta<2\pi)$ と表すと，$(x,y)\to(0,0)$ のとき $r\to0$ である。このとき，
$$\begin{aligned}\left|\frac{xy^2}{x^2+y^2}\right|&=\left|\frac{r^3\cos\theta\sin^2\theta}{r^2}\right|\\&=r|\cos\theta|\cdot|\sin\theta|^2\leqq r\to0\quad(r\to0)\end{aligned}$$
であるから，はさみうちの原理により
$$\lim_{(x,y)\to(0,0)}f(x,y)=\lim_{(x,y)\to(0,0)}\frac{xy^2}{x^2+y^2}=0=f(0,0).$$

## (2)
$$f(x,y)=\begin{cases}\dfrac{xy}{x^2+y^2}&((x,y)\ne(0,0))\\0&((x,y)=(0,0))\end{cases}$$
@解答
$(0,0)$ において連続でない。
@途中式
$m\in\mathbb R$ とすると，直線 $y=mx\ (x\in\mathbb R,\ x\ne0)$ 上では
$$f(x,y)=\frac{xy}{x^2+y^2}=\frac{mx^2}{x^2+m^2x^2}=\frac m{1+m^2}.$$
これより特に，直線 $y=mx$ 上を点 $(x,y)$ が $(0,0)$ に近付くときの $f$ の値は $m\in\mathbb R$ によって変わるので，$f$ は $(0,0)$ において極限値をもたない。

# 問5.2 {#q2}
次の2変数関数の点 $(0,0)$ における連続性を調べよ。

## (1)
$$f(x,y)=\begin{cases}\dfrac{x^3}{x^2+y^2}&((x,y)\ne(0,0))\\0&((x,y)=(0,0))\end{cases}$$
@解答
原点で連続。
@途中式
$(x,y)\ne(0,0)$ では
$$0\le\left|\frac{x^3}{x^2+y^2}\right|\le|x|\le\sqrt{x^2+y^2}\longrightarrow0.$$
はさみうちの原理により極限は $0=f(0,0)$。

## (2)
$$f(x,y)=\begin{cases}\dfrac{x^2-y^2}{x^2+y^2}&((x,y)\ne(0,0))\\0&((x,y)=(0,0))\end{cases}$$
@解答
原点で不連続。
@途中式
$f(x,0)=1\ (x\ne0)$，$f(0,y)=-1\ (y\ne0)$ なので原点での極限は存在しない。
