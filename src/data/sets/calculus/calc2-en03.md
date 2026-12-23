---
subject: calculus
category: exercise
kind: 授業演習
session: 3
course: 微積演習
title: 第3回 絶対収束・一様収束
pdf: 問題 | calculus/calc2-enshu.pdf | 5@0-16.9, 5@51.7-59.7, 6@0-11.1, 6@39.1-44.1, 6@60.6-94.1
pdf: 解答 | calculus/calc2-enshu.pdf | 例題3.1=5@16.9-51.7, 例題3.2=6@11.1-39.1, 例題3.3=6@44.1-60.6, 32-33
answers: pdf
important: q4
---

# 例題3.1 {#ex1}
次の級数は絶対収束・条件収束・発散のうちのどれかを調べよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac{\sin n}{n^2}$
@解答
絶対収束する。
@途中式
すべての $n\in\mathbb N$ に対して $|\sin n|\leqq1$ であるから，$\left|\dfrac{\sin n}{n^2}\right|\leqq\dfrac1{n^2}$。
ここで $\displaystyle\sum_{n=1}^\infty\frac1{n^2}$ は収束するので，比較判定法により $\displaystyle\sum_{n=1}^\infty\left|\frac{\sin n}{n^2}\right|$ も収束する。よって $\displaystyle\sum_{n=1}^\infty\frac{\sin n}{n^2}$ は絶対収束する。

## (2)
$\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}n$
@解答
条件収束する。
@途中式
$a_n=\dfrac{(-1)^{n-1}}n\ (n\in\mathbb N)$ とおくと $\displaystyle\sum_{n=1}^\infty a_n$ は交代級数である。ここで，$|a_n|=\dfrac1n\ (n\in\mathbb N)$ であるから，$\displaystyle\sum_{n=1}^\infty|a_n|$ は発散する。
また，$|a_n|\to0\ (n\to\infty)$ より特に $a_n\to0\ (n\to\infty)$ が成り立ち，
$$|a_n|=\frac1n\geqq\frac1{n+1}=|a_{n+1}|\quad(n\in\mathbb N)$$
より $\{|a_n|\}$ は単調減少である。よって，Leibniz の定理により $\displaystyle\sum_{n=1}^\infty a_n$ は収束する。
したがって，$\displaystyle\sum_{n=1}^\infty a_n$ は条件収束する。

# 問3.1 {#q1}
次の級数は絶対収束・条件収束・発散のうちのどれかを調べよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac{\sin n}{\sqrt{n^3+1}}$
@解答
絶対収束する。
@途中式
$\left|\dfrac{\sin n}{\sqrt{n^3+1}}\right|\le n^{-3/2}$ なので比較判定法により絶対収束。

## (2)
$\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{\sqrt{n^2+1}}$
@解答
条件収束する。
@途中式
$b_n=1/\sqrt{n^2+1}$ は単調減少して $0$ に収束するので，Leibniz の定理により交代級数は収束する。一方，$b_n\ge1/(\sqrt2\,n)$ なので絶対値の級数は発散。よって条件収束。

# 例題3.2 {#ex2}
次の関数列 $\{f_n\}$ が与えられた区間 $I$ 上で一様収束するかどうか調べよ。
$$f_n(x)=\frac n{1+nx},\quad I=[1,\infty).$$
@解答
$\{f_n\}$ は $I$ 上で $f(x)=\dfrac1x$ に一様収束する。
@途中式
すべての $x\in I$ に対して
$$f_n(x)=\frac1{\frac1n+x}\to\frac1x\quad(n\to\infty)$$
であるから，$\{f_n\}$ は $I$ 上で関数 $f(x)=\dfrac1x$ に各点収束する。また，すべての $x\in I$ と $n\in\mathbb N$ に対して，$x\geqq1$ より
$$\begin{aligned}|f_n(x)-f(x)|&=\left|\frac n{1+nx}-\frac1x\right|\\&=\frac1{(1+nx)x}\leqq\frac1{1+n}\end{aligned}$$
であるから，
$$\sup_{x\in I}|f_n(x)-f(x)|\leqq\frac1{1+n}\to0\quad(n\to\infty).$$
よって，$\{f_n\}$ は $I$ 上で $f$ に一様収束する。

# 例題3.3 {#ex3}
関数項級数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{1+n^2x^2}$ が $[1,\infty)$ 上で一様収束することを示せ。
@途中式
すべての $n\in\mathbb N$ と $x\in[1,\infty)$ に対して
$$\left|\frac{(-1)^n}{1+n^2x^2}\right|=\frac1{1+n^2x^2}\leqq\frac1{1+n^2}\leqq\frac1{n^2}$$
であり，$\displaystyle\sum_{n=1}^\infty\frac1{n^2}<\infty$ であるから，Weierstrass の M-判定法により $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n}{1+n^2x^2}$ は $[1,\infty)$ 上で一様収束する。

# 問3.2 {#q2}
次の関数列 $\{f_n\}$ が与えられた区間 $I$ 上で一様収束するかどうか調べよ。
$$f_n(x)=\frac n{1+n\sin x},\quad I=\left[\frac\pi4,\frac\pi2\right].$$
@解答
一様収束する。
@途中式
任意の $x\in I=[\pi/4,\pi/2]$ について
$$f_n(x)=\frac1{1/n+\sin x}\longrightarrow f(x)=\frac1{\sin x}.$$
また $\sin x\ge1/\sqrt2$ だから，
$$|f_n(x)-f(x)|=\frac1{\sin x(1+n\sin x)}\le\frac2n.$$
したがって $\sup_{x\in I}|f_n(x)-f(x)|\le2/n\to0$。よって一様収束。

# 問3.3 {#q3}
関数項級数 $\displaystyle\sum_{n=1}^\infty\frac{n\sin n}{1+n^3x^2}$ が $[1,\infty)$ 上で一様収束することを示せ。
@途中式
$x\ge1$ のとき，
$$\left|\frac{n\sin n}{1+n^3x^2}\right|\le\frac n{n^3}=\frac1{n^2}.$$
$\displaystyle\sum_{n=1}^\infty n^{-2}$ は収束するので，Weierstrass の M-判定法により $[1,\infty)$ 上で一様収束する。

# 問3.4（おまけ） {#q4}
次の正項級数の収束・発散を調べよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac1{3n+5}$
@解答
発散：$1/(3n+5)\ge1/(8n)\ (n\ge1)$ なので比較判定法より。

## (2)
$\displaystyle\sum_{n=1}^\infty\frac{3^n}n$
@解答
発散：$a_n=3^n/n$ に対して $a_{n+1}/a_n=3n/(n+1)\to3>1$。

## (3)
$\displaystyle\sum_{n=1}^\infty\left(\frac n{2n+1}\right)^n$
@解答
収束：$\sqrt[n]{a_n}=n/(2n+1)\to1/2<1$。

## (4)
$\displaystyle\sum_{n=1}^\infty\frac{\sqrt n}{n^2+1}$
@解答
収束：$\sqrt n/(n^2+1)\le1/n^{3/2}$。比較判定法より。

## (5)
$\displaystyle\sum_{n=1}^\infty\frac{3^n\cdot n!}{n^n}$
@解答
発散：$a_n=3^nn!/n^n$ に対し，比の判定法より
$$\frac{a_{n+1}}{a_n}=3\left(\frac n{n+1}\right)^n\to\frac3e>1.$$

## (6)
$\displaystyle\sum_{n=2}^\infty\frac1{(\log n)^n}$
@解答
収束：$\sqrt[n]{a_n}=1/\log n\to0<1$。

## (7)
$\displaystyle\sum_{n=1}^\infty\frac{\log n}{n^3}$
@解答
収束：$0\le\log n\le n$ より $0\le\log n/n^3\le1/n^2$。

## (8)
$\displaystyle\sum_{n=1}^\infty\frac{(n!)^2}{(2n)!}$
@解答
収束：$a_n=(n!)^2/(2n)!$ に対し，比の判定法より
$$\frac{a_{n+1}}{a_n}=\frac{(n+1)^2}{(2n+2)(2n+1)}\to\frac14<1.$$

## (9)
$\displaystyle\sum_{n=1}^\infty\frac{\sin^2n}{n^2}$
@解答
収束：$0\le\sin^2n/n^2\le1/n^2$。

## (10)
$\displaystyle\sum_{n=1}^\infty\frac{2^n+n}{3^n+n^2}$
@解答
収束：$2^n\ge n$ および $3^n+n^2\ge3^n$ より，等比級数と比較して
$$\frac{2^n+n}{3^n+n^2}\le2\left(\frac23\right)^n.$$

## (11)
$\displaystyle\sum_{n=3}^\infty\left(\frac{3n+1}{2n-5}\right)^n$
@解答
発散：$\sqrt[n]{a_n}=(3n+1)/(2n-5)\to3/2>1$。

## (12)
$\displaystyle\sum_{n=1}^\infty\left(\frac n{n+1}\right)^{n^2}$
@解答
収束：$\sqrt[n]{a_n}=(n/(n+1))^n\to e^{-1}<1$。
