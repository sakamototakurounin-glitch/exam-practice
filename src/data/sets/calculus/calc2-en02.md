---
subject: calculus
category: exercise
kind: 授業演習
session: 2
course: 微積演習
title: 第2回 正項級数の収束判定
pdf: 問題 | calculus/calc2-enshu.pdf | 3@0-39.9, 3@64.7-73.7, 4@0-11.4, 4@39.3-48.6
pdf: 解答 | calculus/calc2-enshu.pdf | 例題2.1=3@39.9-64.7, 例題2.2=4@11.4-39.3, 31
answers: pdf
important: ex2 q2
---

# 例題2.1 {#ex1}
次の正項級数の収束・発散を調べよ。
@参考 正項級数の収束・発散の基本（証明せずに使って良い）
正項級数 $\displaystyle\sum_{n=1}^\infty\frac1{n^\alpha}$ は，$\alpha>1$ なら収束，$\alpha\leqq1$ なら発散する。
※ 証明は，次の事実から従う（積分判定法）：正項級数 $\displaystyle\sum_{n=1}^\infty a_n$ に対し，$[1,\infty)$ 上の単調減少関数 $f$ で，十分大きい $n\in\mathbb N$ に対し $f(n)=a_n$ をみたすものが存在すれば，
$$\sum_{n=1}^\infty a_n<\infty\iff\int_1^\infty f(x)\,\dd x<\infty.$$

## (1)
$\displaystyle\sum_{n=1}^\infty\frac1{\sqrt{n^2+1}}$
@解答
発散する。
@途中式
すべての $n\in\mathbb N$ に対して $n^2+1\leqq n^2+n^2=2n^2$ であるから，
$$\frac1{\sqrt{n^2+1}}\geqq\frac1{\sqrt{2n^2}}=\frac1{\sqrt2\,n}.$$
ここで $\displaystyle\sum_{n=1}^\infty\frac1n$ は発散するので，比較判定法により $\displaystyle\sum_{n=1}^\infty\frac1{\sqrt{n^2+1}}$ も発散する。

## (2)
$\displaystyle\sum_{n=1}^\infty\frac{n+1}{n^3+2}$
@解答
収束する。
@途中式
すべての $n\in\mathbb N$ に対して $n+1\leqq n+n=2n,\ n^3+2>n^3$ であるから，
$$\frac{n+1}{n^3+2}<\frac{2n}{n^3}=\frac2{n^2}.$$
ここで $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$ は収束するので，比較判定法により $\displaystyle\sum_{n=1}^\infty\frac{n+1}{n^3+2}$ も収束する。

# 問2.1 {#q1}
次の正項級数の収束・発散を調べよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac1{\sqrt{n^3+1}}$
@解答
収束する。
@途中式
$0<\dfrac1{\sqrt{n^3+1}}\le n^{-3/2}$。$p$ 級数との比較により収束。

## (2)
$\displaystyle\sum_{n=1}^\infty\frac n{\sqrt{n^3+1}}$
@解答
発散する。
@途中式
$n^3+1\le2n^3$ より $\dfrac n{\sqrt{n^3+1}}\ge\dfrac1{\sqrt{2n}}$。比較により発散。

# 例題2.2 {#ex2}
次の正項級数の収束・発散を調べよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac n{2^n}$
@解答
収束する。
@途中式
$a_n=\dfrac n{2^n}\ (n\in\mathbb N)$ とおくと，
$$\begin{aligned}\frac{a_{n+1}}{a_n}&=\frac{n+1}{2^{n+1}}\cdot\frac{2^n}n=\frac{n+1}{2n}\\&=\frac12+\frac1{2n}\to\frac12<1\quad(n\to\infty)\end{aligned}$$
であるから，D'Alembert の判定法により $\displaystyle\sum_{n=1}^\infty a_n$ は収束する。

## (2)
$\displaystyle\sum_{n=1}^\infty\frac{3^n}{2^{n^2}}$
@解答
収束する。
@途中式
$a_n=\dfrac{3^n}{2^{n^2}}\ (n\in\mathbb N)$ とおくと，
$$\sqrt[n]{a_n}=\sqrt[n]{\left(\frac3{2^n}\right)^n}=\frac3{2^n}\to0<1\quad(n\to\infty)$$
であるから，Cauchy の判定法により $\displaystyle\sum_{n=1}^\infty a_n$ は収束する。

# 問2.2 {#q2}
次の正項級数の収束・発散を調べよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac{n^n}{n!}$
@解答
発散する。
@途中式
$a_n=n^n/n!$ とすると
$$\frac{a_{n+1}}{a_n}=\left(1+\frac1n\right)^n\to e>1.$$
比の判定法より発散。

## (2)
$\displaystyle\sum_{n=1}^\infty\left(1-\frac1n\right)^{n^2}$
@解答
収束する。
@途中式
$a_n=(1-1/n)^{n^2}$ とすると
$$\sqrt[n]{a_n}=\left(1-\frac1n\right)^n\to e^{-1}<1.$$
根の判定法より収束。
