---
subject: calculus
category: exercise
kind: 授業演習
session: 4
course: 微積演習
title: 第4回 整級数・項別積分
pdf: 問題 | calculus/calc2-enshu.pdf | 7@0-16.7, 7@71.9-80.8, 8@0-22, 8@70.7-90
pdf: 解答 | calculus/calc2-enshu.pdf | 例題4.1=7@16.7-71.9, 例題4.2=8@22-70.7, 33
answers: pdf
important: ex1 q1
---

# 例題4.1 {#ex1}
次の整級数の収束半径 $R$ を求めよ。

## (1)
$\displaystyle\sum_{n=1}^\infty\frac{(-2)^n}{n^2}x^n$
@解答
$R=\dfrac12$
@途中式
$a_n=\dfrac{(-2)^n}{n^2}\ (n\in\mathbb N)$ とおくと，
$$\begin{aligned}\left|\frac{a_{n+1}}{a_n}\right|&=\left|\frac{(-2)^{n+1}}{(n+1)^2}\cdot\frac{n^2}{(-2)^n}\right|=\frac{2n^2}{(n+1)^2}\\&=\frac2{(1+\frac1n)^2}\to2\quad(n\to\infty).\end{aligned}$$

## (2)
$\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{(2n)!}x^n$
@解答
$R=\infty$
@途中式
$a_n=\dfrac{(-1)^n}{(2n)!}\ (n\in\mathbb N\cup\{0\})$ とおくと，
$$\begin{aligned}\left|\frac{a_{n+1}}{a_n}\right|&=\left|\frac{(-1)^{n+1}}{(2n+2)!}\cdot\frac{(2n)!}{(-1)^n}\right|\\&=\frac1{(2n+2)(2n+1)}\to0\quad(n\to\infty).\end{aligned}$$

## (3)
$\displaystyle\sum_{n=1}^\infty(-n)^nx^n$
@解答
$R=0$
@途中式
$a_n=(-n)^n\ (n\in\mathbb N)$ とおくと，$\sqrt[n]{|a_n|}=n\to\infty\ (n\to\infty)$。

## (4)
$\displaystyle\sum_{n=1}^\infty\frac{(-2)^n}{n^2}x^{2n}$
@解答
$R=\dfrac1{\sqrt2}$
@途中式
$x^2=y$ とおいて書き換えた整級数 $\displaystyle\sum_{n=1}^\infty\frac{(-2)^n}{n^2}y^n$ の収束半径 $R'$ を求める。
$b_n=\dfrac{(-2)^n}{n^2}\ (n\in\mathbb N)$ とおくと，(1) より $\left|\dfrac{b_{n+1}}{b_n}\right|\to2\ (n\to\infty)$ であるから，$R'=\dfrac12$。
これにより，整級数 $\displaystyle\sum_{n=1}^\infty\frac{(-2)^n}{n^2}x^{2n}$ は $|y|=|x^2|<\dfrac12$，すなわち $|x|<\dfrac1{\sqrt2}$ なるすべての $x$ に対して絶対収束し，$|y|=|x^2|>\dfrac12$，すなわち $|x|>\dfrac1{\sqrt2}$ なるすべての $x$ に対して発散する。

# 問4.1 {#q1}
次の整級数の収束半径 $R$ を求めよ。

## (1)
$\displaystyle\sum_{n=0}^\infty\frac{(n!)^2}{(2n)!}x^n$
@解答
$R=4$
@途中式
$c_n=(n!)^2/(2n)!$ とおくと
$$\lim_{n\to\infty}\left|\frac{c_{n+1}x^{n+1}}{c_nx^n}\right|=\frac{|x|}4\quad(x\ne0).$$
$|x|<4$ で収束，$|x|>4$ で発散する。

## (2)
$\displaystyle\sum_{n=0}^\infty\frac{(n!)^2}{(2n)!}x^{2n+1}$
@解答
$R=2$
@途中式
$x\ne0$ として同様に比をとると
$$\lim_{n\to\infty}\left|\frac{c_{n+1}x^{2n+3}}{c_nx^{2n+1}}\right|=\frac{|x|^2}4.$$

# 例題4.2 {#ex2}
以下の問いに答えよ。

## (1)
$\displaystyle\sum_{n=0}^\infty(-1)^nx^n$ の収束半径 $R$ を求めよ。
@解答
$R=1$
@途中式
$a_n=(-1)^n\ (n\in\mathbb N\cup\{0\})$ とおくと，すべての $n\in\mathbb N\cup\{0\}$ に対して $\sqrt[n]{|a_n|}=1$ であるから，$R=\dfrac11=1$。

## (2)
(1) で項別積分することにより，$|x|<R$ を満たす $x\ne0$ に対して $\log(1+x)$ の Maclaurin 展開を求めよ。
@解答
$$\log(1+x)=\sum_{n=1}^\infty\frac{(-1)^{n-1}}nx^n$$
@途中式
$|x|<R=1$ を満たす $x\ne0$ に対して，(1) の整級数は項別積分できて
$$\begin{aligned}\int_0^x\sum_{n=0}^\infty(-1)^nt^n\,\dd t&=\sum_{n=0}^\infty\int_0^x(-1)^nt^n\,\dd t\\&=\sum_{n=0}^\infty\frac{(-1)^n}{n+1}x^{n+1}=\sum_{n=1}^\infty\frac{(-1)^{n-1}}nx^n.\end{aligned}$$
ここで，$|t|<1$ のとき（等比級数の総和の公式から）
$$\sum_{n=0}^\infty(-1)^nt^n=\lim_{n\to\infty}\frac{1-(-t)^n}{1-(-t)}=\frac1{1+t}$$
より，
$$\int_0^x\sum_{n=0}^\infty(-1)^nt^n\,\dd t=\int_0^x\frac1{1+t}\,\dd t=\log(1+x).$$

## (3)
(2) を用いて，$\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}n$ の値を求めよ。
@解答
$\log2$
@途中式
(2) で $x=1$ とした整級数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}n$ は Leibniz の定理により収束する（例題3.1 (2) を復習しよう）。よって，Abel の連続性定理と (2) より，
$$\begin{aligned}\sum_{n=1}^\infty\frac{(-1)^{n-1}}n&=\lim_{x\to1-0}\sum_{n=1}^\infty\frac{(-1)^{n-1}}nx^n\\&=\lim_{x\to1-0}\log(1+x)=\log2.\end{aligned}$$

# 問4.2 {#q2}
以下の問いに答えよ。

## (1)
$\displaystyle\sum_{n=0}^\infty(-1)^nx^{2n}$ の収束半径 $R$ を求めよ。
@解答
$R=1$（公比 $-x^2$ の等比級数）

## (2)
(1) で項別積分することにより，$|x|<R$ を満たす $x\ne0$ に対して $\tan^{-1}x$ の Maclaurin 展開を求めよ。
@解答
$$\tan^{-1}x=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}$$
@途中式
$|t|<1$ で $1/(1+t^2)=\sum_{n=0}^\infty(-1)^nt^{2n}$。$|x|<1$ では $0$ と $x$ の間で一様収束するため，項別積分して
$$\tan^{-1}x=\int_0^x\frac{\dd t}{1+t^2}=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}.$$

## (3)
(2) を用いて，$\displaystyle\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}$ の値を求めよ。
@解答
$\dfrac\pi4$
@途中式
$x=1$ で右辺は Leibniz の定理によって収束する。Abel の定理により $x\to1-$ として
$$\sum_{n=0}^\infty\frac{(-1)^n}{2n+1}=\tan^{-1}1=\frac\pi4.$$
