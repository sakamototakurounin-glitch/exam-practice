---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: 内積と直交対角化（グラム・シュミット・直交補空間）
unitOrder: 3
session: 3
course: 線形数学2（物理学科）
title: 演習3
pdf: 問題 | linear-algebra/lm2-exercises-1-3.pdf | 3
pdf: 解答 | linear-algebra/lm2-exercises-1-3.pdf | 8
pdf: 訂正・確認記録 | linear-algebra/lm2-exercises-1-3.pdf | 11
answers: pdf
---

# 問題1 | グラム・シュミットの直交化
$\mathbb R^3$ のベクトル
$$\bm v_1=\begin{bmatrix}1\\1\\0\end{bmatrix},\quad\bm v_2=\begin{bmatrix}0\\1\\1\end{bmatrix},\quad\bm v_3=\begin{bmatrix}1\\0\\1\end{bmatrix}$$
に対し、グラム・シュミットの直交化法を用いて正規直交基底を求めなさい。ただし、上記の座標は $\mathbb R^3$ の標準基底に関する座標である。
@解答
$$\left(\frac1{\sqrt2}\begin{bmatrix}1\\1\\0\end{bmatrix},\quad\frac1{\sqrt6}\begin{bmatrix}-1\\1\\2\end{bmatrix},\quad\frac1{\sqrt3}\begin{bmatrix}1\\-1\\1\end{bmatrix}\right)$$
@途中式
グラム・シュミットの直交化法で、既に得た単位ベクトル方向の成分を順に引いてから正規化する。
$$\bm u_1=\frac{\bm v_1}{\|\bm v_1\|}=\frac1{\sqrt2}\begin{bmatrix}1\\1\\0\end{bmatrix}.$$

$$\begin{aligned}\widetilde{\bm u}_2&=\bm v_2-(\bm v_2\cdot\bm u_1)\bm u_1\\&=\begin{bmatrix}0\\1\\1\end{bmatrix}-\frac12\begin{bmatrix}1\\1\\0\end{bmatrix}=\frac12\begin{bmatrix}-1\\1\\2\end{bmatrix}.\end{aligned}$$

$$\bm u_2=\frac{\widetilde{\bm u}_2}{\|\widetilde{\bm u}_2\|}=\frac1{\sqrt6}\begin{bmatrix}-1\\1\\2\end{bmatrix}.$$

$$\begin{aligned}\widetilde{\bm u}_3&=\bm v_3-(\bm v_3\cdot\bm u_1)\bm u_1-(\bm v_3\cdot\bm u_2)\bm u_2\\&=\begin{bmatrix}1\\0\\1\end{bmatrix}-\frac12\begin{bmatrix}1\\1\\0\end{bmatrix}-\frac16\begin{bmatrix}-1\\1\\2\end{bmatrix}=\frac23\begin{bmatrix}1\\-1\\1\end{bmatrix}.\end{aligned}$$

$$\bm u_3=\frac{\widetilde{\bm u}_3}{\|\widetilde{\bm u}_3\|}=\frac1{\sqrt3}\begin{bmatrix}1\\-1\\1\end{bmatrix}.$$
@解説
資料の訂正・確認記録：$\widetilde{\bm u}_3$ の係数は $1/3$ ではなく $2/3$。正規化後の答えは同じ。

# 問題2 | 直交補空間
$\mathbb R^3$ の部分空間
$$V=\left\{\begin{bmatrix}x\\y\\z\end{bmatrix}\middle|\,4x-y+2z=0\right\},\quad W=\left\{\begin{bmatrix}t\\2t\\-3t\end{bmatrix}\middle|\,t\in\mathbb R\right\}$$
の直交補空間 $V^\perp$、$W^\perp$ を求めなさい。ただし、上記の座標は $\mathbb R^3$ の標準基底に関する座標である。
@解答
$$V^\perp=\left\{\begin{bmatrix}4t\\-t\\2t\end{bmatrix}\middle|\,t\in\mathbb R\right\}$$

$$W^\perp=\left\{\begin{bmatrix}x\\y\\z\end{bmatrix}\middle|\,x+2y-3z=0\right\}$$
@途中式
$V$ は法線ベクトル $(4,-1,2)^T$ をもつ原点を通る平面である。従って $V^\perp$ は上の式になる。

$W=\operatorname{span}((1,2,-3)^T)$ である。従って
$$\begin{bmatrix}x\\y\\z\end{bmatrix}\in W^\perp\iff x+2y-3z=0.$$

# 問題3 | 実対称行列の固有値
次の実対称行列の固有値と固有ベクトルを求めなさい。
$$A=\begin{bmatrix}0&-1&0\\-1&1&1\\0&1&0\end{bmatrix}$$
@解答
固有値は $\lambda=-1,\ 0,\ 2$。固有ベクトルは順に
$$\bm v_{-1}=c\begin{bmatrix}1\\1\\-1\end{bmatrix},\quad\bm v_0=c'\begin{bmatrix}1\\0\\1\end{bmatrix},\quad\bm v_2=c''\begin{bmatrix}1\\-2\\-1\end{bmatrix}$$
（$c\ne0,\ c'\ne0,\ c''\ne0$）
@途中式
固有方程式を求める。第1行で余因子展開することで、
$$\begin{aligned}\det(A-\lambda I)&=\begin{vmatrix}-\lambda&-1&0\\-1&1-\lambda&1\\0&1&-\lambda\end{vmatrix}\\&=-\lambda\{(1-\lambda)(-\lambda)-1\}+\lambda\\&=-\lambda^3+\lambda^2+2\lambda\\&=-\lambda(\lambda+1)(\lambda-2)=0.\end{aligned}$$
各固有値に対し $(A-\lambda I)\bm x=\bm0$ を解く。

$\lambda=-1$ のとき：
$$\begin{bmatrix}1&-1&0\\-1&2&1\\0&1&1\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}\iff x=y=-z.$$
$\lambda=0$ のとき：
$$\begin{bmatrix}0&-1&0\\-1&1&1\\0&1&0\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}\iff y=0,\ x=z.$$
$\lambda=2$ のとき：
$$\begin{bmatrix}-2&-1&0\\-1&-1&1\\0&1&-2\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}\iff y=-2x,\ z=-x.$$
@解説
資料の訂正・確認記録：固有方程式の展開で $-\lambda(\lambda^2-\lambda+2)$ を $-\lambda(\lambda^2-\lambda-2)$ に訂正。$\lambda=0$ では $(A-0I)\bm x=A\bm x$ であり、余分な負号は不要。

# 問題4 | 直交行列による対角化
前問の実対称行列を直交行列で対角化しなさい。
@解答
$$U^TAU=U^{-1}AU=\begin{bmatrix}-1&0&0\\0&0&0\\0&0&2\end{bmatrix}$$
@途中式
実対称行列なので、異なる固有値に対応する固有ベクトルは互いに直交する。問題3の固有ベクトルを長さ1にして列に並べると、直交行列
$$U=\begin{bmatrix}1/\sqrt3&1/\sqrt2&1/\sqrt6\\1/\sqrt3&0&-2/\sqrt6\\-1/\sqrt3&1/\sqrt2&-1/\sqrt6\end{bmatrix}$$
を得る。$U^{-1}=U^T$ なので、上の対角化を得る。

# 問題5 | 漸化式と対角化
漸化式
$$\begin{cases}x_{n+1}=2x_n+y_n,\\y_{n+1}=x_n+2y_n\end{cases}\quad(n=1,2,3,\dots),\quad x_1=2,\quad y_1=3$$
で定義される数列 $\{x_n,y_n\}_{n=1,2,3,\dots}$ の一般項を、実対称行列の対角化を用いて求めなさい。
@解答
$$x_n=\frac{5\cdot3^{n-1}-1}2,\qquad y_n=\frac{5\cdot3^{n-1}+1}2\qquad(n\ge1)$$
@途中式
漸化式を行列で表すと、
$$\begin{bmatrix}x_{n+1}\\y_{n+1}\end{bmatrix}=A\begin{bmatrix}x_n\\y_n\end{bmatrix},\quad A=\begin{bmatrix}2&1\\1&2\end{bmatrix}.$$
従って $\begin{bmatrix}x_n\\y_n\end{bmatrix}=A^{n-1}\begin{bmatrix}2\\3\end{bmatrix}$。以下では $A^{n-1}$ を対角化によって計算する。
$$\begin{aligned}\det(\lambda I-A)&=\begin{vmatrix}\lambda-2&-1\\-1&\lambda-2\end{vmatrix}\\&=(\lambda-2)^2-1=(\lambda-1)(\lambda-3).\end{aligned}$$
よって固有値は $1,3$。対応する固有ベクトルは、それぞれ $(1,-1)^T$、$(1,1)^T$ の非零定数倍である。これらを正規化して並べる。
$$P=\frac1{\sqrt2}\begin{bmatrix}1&1\\-1&1\end{bmatrix},\quad D=\begin{bmatrix}1&0\\0&3\end{bmatrix},\quad P^TAP=D.$$
直交行列 $P$ に対して $P^{-1}=P^T$ だから、$A=PDP^T$ により
$$\begin{aligned}A^k&=PD^kP^T\\&=\frac12\begin{bmatrix}1&1\\-1&1\end{bmatrix}\begin{bmatrix}1&0\\0&3^k\end{bmatrix}\begin{bmatrix}1&-1\\1&1\end{bmatrix}\\&=\frac12\begin{bmatrix}1+3^k&3^k-1\\3^k-1&1+3^k\end{bmatrix}\quad(k=0,1,2,\dots).\end{aligned}$$
ここで $k=n-1$ として、
$$\begin{aligned}\begin{bmatrix}x_n\\y_n\end{bmatrix}&=\frac12\begin{bmatrix}1+3^{n-1}&3^{n-1}-1\\3^{n-1}-1&1+3^{n-1}\end{bmatrix}\begin{bmatrix}2\\3\end{bmatrix}\\&=\frac12\begin{bmatrix}5\cdot3^{n-1}-1\\5\cdot3^{n-1}+1\end{bmatrix}.\end{aligned}$$
@解説
検算：$n=1$ を代入すると $x_1=2,\ y_1=3$。$n=2$ では $x_2=7,\ y_2=8$ となり、元の漸化式と一致する。

資料の訂正・確認記録：$\lambda=3$ の連立方程式の第2式と転置記号を訂正。$A^n$ の非対角成分の符号および一般項を修正した。元の一般項は $n=2$ で漸化式を満たさない。
