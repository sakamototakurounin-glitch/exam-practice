---
subject: calculus
category: exercise
kind: 授業演習
unit: 級数
unitOrder: 1
course: 微分積分学2（2026年度後期）
title: 級数の収束（root test・M-test・収束半径）
pdf: 問題 | calculus/calc2-exercises.pdf | 1
answers: supplement
---

# 問1 | 正項級数の収束判定 | 9/16 出題 {#q1}
正項級数
$$\sum_{n=1}^\infty\left(\frac n{n+1}\right)^{n^2}$$
が収束するかどうかを root test を用いて判定せよ。
@解答
収束する。
@途中式
$a_n=\left(\frac n{n+1}\right)^{n^2}$ とおくと
$$\sqrt[n]{a_n}=\left(\frac n{n+1}\right)^n=\frac1{\left(1+\frac1n\right)^n}\to\frac1e\quad(n\to\infty).$$
@解説
root test では、極限が $1$ より小さければ収束する。ここでは $\frac1e<1$。

# 問2 | 一様収束と M-test | 9/30 出題 {#q2}
関数項級数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n(n+1)}\sin nx$ が一様収束することを示すために M-test を用いたい。

## (1)
$\displaystyle\left|\frac{(-1)^{n-1}}{n(n+1)}\sin nx\right|\le M_n$ となる数列 $M_n$ を求めよ。
@解答
$\displaystyle M_n=\frac1{n(n+1)}$
@途中式
すべての実数 $x$ で $|\sin nx|\le1$ だから
$$\left|\frac{(-1)^{n-1}}{n(n+1)}\sin nx\right|=\frac{|\sin nx|}{n(n+1)}\le\frac1{n(n+1)}.$$
@解説
$M_n$ は $x$ によらない数列でなければならない。条件を満たす $M_n$ は1つではない。

## (2)
自身で設定した $M_n$ に対し，$\displaystyle\sum_{n=1}^\infty M_n$ を求めよ。

（$\displaystyle\sum_{n=1}^\infty M_n$ が収束すれば，M-test により関数項級数の一様収束が示される。）
@解答
$1$（$M_n=\frac1{n(n+1)}$ とした場合）
@途中式
$$\begin{aligned}\sum_{n=1}^N\frac1{n(n+1)}&=\sum_{n=1}^N\left(\frac1n-\frac1{n+1}\right)\\&=1-\frac1{N+1}\to1\quad(N\to\infty)\end{aligned}$$
@解説
$\sum M_n$ が収束するので、M-test により関数項級数は実数全体で一様収束する。

# 問3 | 収束半径 | 10/7 出題 {#q3}
次の級数の収束半径 $R$ を求めよ。

## (1)
$$\sum_{n=0}^\infty\frac{2^n}{n!}x^n$$
@解答
$R=\infty$
@途中式
$a_n=\frac{2^n}{n!}$ とおくと
$$\left|\frac{a_{n+1}}{a_n}\right|=\frac2{n+1}\to0\quad(n\to\infty).$$
@解説
極限が $0$ なので、すべての $x$ で収束する。和は $e^{2x}$。

## (2)
$$\sum_{n=0}^\infty\frac{3^n}{2n+1}x^{2n}$$
@解答
$\displaystyle R=\frac1{\sqrt3}$
@途中式
$x\ne0$ のとき、隣り合う項の比は
$$\left|\frac{3^{n+1}x^{2n+2}}{2n+3}\cdot\frac{2n+1}{3^nx^{2n}}\right|=\frac{2n+1}{2n+3}\cdot3x^2\to3x^2\quad(n\to\infty).$$
$3x^2<1$、すなわち $|x|<\frac1{\sqrt3}$ で収束し、$|x|>\frac1{\sqrt3}$ で発散する。
@解説
$x^{2n}$ の級数なので、係数の比から得た $\frac13$ は $x^2$ についての値である。$R$ はその平方根になる。
