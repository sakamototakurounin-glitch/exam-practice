---
subject: calculus
category: exercise
kind: 授業演習
unit: 級数
course: 微分積分学2
title: 級数の収束（root test・M-test・収束半径）
pdf: 問題 | calculus/calc2-exercises.pdf | 1
pdf: 解答 | calculus/calc2-exercises-answers.pdf | 1
answers: pdf
important: q1 q3
---

# 大問1 | 正項級数の収束判定 | 9/16 出題 {#q1}
正項級数
$$\sum_{n=1}^\infty\left(\frac n{n+1}\right)^{n^2}$$
が収束するかどうかを root test を用いて判定せよ。
@解答
収束する。
@途中式
$$\begin{aligned}0\le\lim_{n\to\infty}\sqrt[n]{\left(\frac n{n+1}\right)^{n^2}}&=\lim_{n\to\infty}\left(\frac n{n+1}\right)^n\\&=\lim_{n\to\infty}\left(\frac1{1+\frac1n}\right)^n=\frac1e<1.\end{aligned}$$
したがって，root test より与えられた級数は収束する。

# 大問2 | 一様収束と M-test | 9/30 出題 {#q2}
関数項級数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n(n+1)}\sin nx$ が一様収束することを示すために M-test を用いたい。

## (1)
$\displaystyle\left|\frac{(-1)^{n-1}}{n(n+1)}\sin nx\right|\le M_n$ となる数列 $M_n$ を求めよ。
@解答
$M_n=\dfrac1{n(n+1)}$
@途中式
$$\left|\frac{(-1)^{n-1}}{n(n+1)}\sin nx\right|\le\frac1{n(n+1)}\cdot1.$$

## (2)
自身で設定した $M_n$ に対し，$\displaystyle\sum_{n=1}^\infty M_n$ を求めよ。

（$\displaystyle\sum_{n=1}^\infty M_n$ が収束すれば，M-test により関数項級数の一様収束が示される。）
@解答
$1$
@途中式
(1) より，
$$\begin{aligned}\sum_{n=1}^NM_n&=\sum_{n=1}^N\frac1{n(n+1)}=\sum_{n=1}^N\left(\frac1n-\frac1{n+1}\right)\\&=\left(1-\frac12\right)+\cdots+\left(\frac1N-\frac1{N+1}\right)\\&=1-\frac1{N+1}.\end{aligned}$$
$$\therefore\quad\sum_{n=1}^\infty M_n=\lim_{N\to\infty}\left(1-\frac1{N+1}\right)=1.$$
したがって，M-test より与えられた関数項級数は一様収束する。
@解説
$M_n$ の取り方は一意でない。例えば $M_n=1/n^2$ ととれば，$\displaystyle\sum_{n=1}^\infty M_n=\zeta(2)=\frac{\pi^2}6$ となる。

# 大問3 | 収束半径 | 10/7 出題 {#q3}
次の級数の収束半径 $R$ を求めよ。

## (1)
$$\sum_{n=0}^\infty\frac{2^n}{n!}x^n$$
@解答
$R=\infty$
@途中式
$a_n=2^n/n!$ とすると，
$$\begin{aligned}r&=\lim_{n\to\infty}\frac{a_{n+1}}{a_n}=\lim_{n\to\infty}\frac{2^{n+1}/(n+1)!}{2^n/n!}\\&=\lim_{n\to\infty}\frac2{n+1}=0.\end{aligned}$$

## (2)
$$\sum_{n=0}^\infty\frac{3^n}{2n+1}x^{2n}$$
@解答
$R=\dfrac1{\sqrt3}$
@途中式
$t=x^2$ とおき，$\displaystyle\sum_{n=0}^\infty\frac{3^n}{2n+1}t^n$ を考える。
$$r=\lim_{n\to\infty}\sqrt[n]{\frac{3^n}{2n+1}}=\lim_{n\to\infty}\frac3{\sqrt[n]{2n+1}}=3.$$
よって $t$ に関する収束半径は $R'=1/3$。したがって，$R=\sqrt{R'}=1/\sqrt3$。
