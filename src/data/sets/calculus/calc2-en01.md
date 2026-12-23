---
subject: calculus
category: exercise
kind: 授業演習
session: 1
course: 微積演習
title: 第1回 級数の和・収束
pdf: 問題 | calculus/calc2-enshu.pdf | 2@0-14.1, 2@36.2-47.4, 2@53-60.9
pdf: 解答 | calculus/calc2-enshu.pdf | 例題1.1=2@14.1-36.2, 例題1.2=2@47.4-53, 31
answers: pdf
---

# 例題1.1 {#ex1}
級数 $\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)}$ の和を求めよ。
@解答
$1$
@途中式
第 $n$ 部分和を $S_n$ とすると，
$$\begin{aligned}S_n&=\sum_{k=1}^n\frac1{k(k+1)}=\sum_{k=1}^n\left(\frac1k-\frac1{k+1}\right)\\&=\left(1-\frac12\right)+\left(\frac12-\frac13\right)+\cdots+\left(\frac1n-\frac1{n+1}\right)\\&=1-\frac1{n+1}\to1\quad(n\to\infty).\end{aligned}$$
よって級数は収束し，$\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)}=\lim_{n\to\infty}S_n=1$。

# 問1.1 {#q1}
級数 $\displaystyle\sum_{n=1}^\infty\frac1{n(n+1)(n+2)}$ の和を求めよ。
@解答
$\dfrac14$
@途中式
$$\frac1{n(n+1)(n+2)}=\frac12\left(\frac1{n(n+1)}-\frac1{(n+1)(n+2)}\right)$$
したがって部分和は
$$S_N=\frac12\left(\frac12-\frac1{(N+1)(N+2)}\right)\longrightarrow\frac14.$$

# 例題1.2 {#ex2}
級数 $\displaystyle\sum_{n=1}^\infty\frac{3n+1}{2n-5}$ の収束・発散を調べよ。
@解答
発散する。
@途中式
$\displaystyle\frac{3n+1}{2n-5}=\frac{3+\frac1n}{2-\frac5n}\to\frac32\ne0\ (n\to\infty)$ より，級数は発散する。

# 問1.2 {#q2}
次の級数の収束・発散を調べよ。収束する場合はその和も求めよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\left(\frac n{n+1}\right)^n$
@解答
発散する。
@途中式
$a_n=(1+1/n)^{-n}\to e^{-1}\ne0$。一般項が $0$ に収束しないので発散。

## (2)
$\displaystyle\sum_{n=1}^\infty\left(\sqrt{n+2}-2\sqrt{n+1}+\sqrt n\right)$
@解答
収束し，和は $1-\sqrt2$
@途中式
$b_n=\sqrt{n+1}-\sqrt n$ とおくと一般項は $b_{n+1}-b_n$。
$$\begin{aligned}S_N&=b_{N+1}-b_1\\&=\frac1{\sqrt{N+2}+\sqrt{N+1}}-(\sqrt2-1)\longrightarrow1-\sqrt2.\end{aligned}$$
