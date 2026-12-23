---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: 内積空間
course: 教科書演習A
title: 第VII章 内積空間
pdf: 問題 | linear-algebra/lm2-textbook-a.pdf | 6
pdf: 解答 | linear-algebra/lm2-textbook-a.pdf | 12-13
answers: pdf
important: q3 q4 q5
---

ベクトルは特に断らなければ列ベクトルとし、$\langle a_1,\dots,a_r\rangle $ はそれらの張る部分空間を表す。ベクトル空間は有限次元とする。

# VII.1 | 正射影と折り返しの標準行列
$\mathbb R^3$ における次の線形変換の標準行列を求めよ。
@途中式
平面の法線ベクトル $n=(1,2,1)^{\mathsf T}$ に対して、法線方向への正射影は $nn^{\mathsf T}/(n^{\mathsf T}n)$。

## (i)
平面 $x+2y+z=0$ への正射影
@解答
$$E-\frac{nn^{\mathsf T}}6=\frac16\begin{bmatrix}5&-2&-1\\-2&2&-2\\-1&-2&5\end{bmatrix}$$

## (ii)
平面 $x+2y+z=0$ に関する折り返し
@解答
$$E-2\frac{nn^{\mathsf T}}6=\frac13\begin{bmatrix}2&-2&-1\\-2&-1&-2\\-1&-2&2\end{bmatrix}$$

# VII.2 | 部分空間への正射影
$\mathbb R^3$ のベクトル $a=(3,5,-2)^{\mathsf T}$ の次の部分空間への正射影を求めよ。

## (i)
直線 $x=\dfrac y2=-\dfrac z2$
@解答
$$\frac{a\cdot d}{d\cdot d}d=\frac{17}9(1,2,-2)^{\mathsf T}$$
@途中式
直線の方向 $d=(1,2,-2)^{\mathsf T}$。

## (ii)
平面 $2x-y=0$
@解答
$$a-\frac{a\cdot n}{n\cdot n}n=\frac15(13,26,-10)^{\mathsf T}$$
@途中式
平面の法線 $n=(2,-1,0)^{\mathsf T}$。

# VII.3 | グラム・シュミットの直交化法
次の基底から正規直交基底をグラム・シュミットの直交化法で構成せよ。
@途中式
グラム・シュミットの公式
$$u_k=a_k-\sum_{j<k}(a_k\cdot e_j)e_j,\qquad e_k=\frac{u_k}{\|u_k\|}$$
で順に直交化・正規化する。

## (i)
$$\left(\begin{bmatrix}1\\3\\0\end{bmatrix},\begin{bmatrix}0\\-10\\2\end{bmatrix},\begin{bmatrix}2\\6\\7\end{bmatrix}\right)$$
@解答
$$\left(\frac1{\sqrt{10}}\begin{bmatrix}1\\3\\0\end{bmatrix},\ \frac1{\sqrt{14}}\begin{bmatrix}3\\-1\\2\end{bmatrix},\ \frac1{\sqrt{35}}\begin{bmatrix}-3\\1\\5\end{bmatrix}\right)$$
@途中式
第一ベクトル $u_1=(1,3,0)^{\mathsf T}$、第二ベクトル $u_2=(3,-1,2)^{\mathsf T}$、第三ベクトルは $(-3,1,5)^{\mathsf T}$ の正の定数倍になる。

## (ii)
$$\left(\begin{bmatrix}2\\2\\1\end{bmatrix},\begin{bmatrix}1\\2\\3\end{bmatrix},\begin{bmatrix}-2\\-9\\4\end{bmatrix}\right)$$
@解答
$$\left(\frac13\begin{bmatrix}2\\2\\1\end{bmatrix},\ \frac1{\sqrt5}\begin{bmatrix}-1\\0\\2\end{bmatrix},\ \frac1{3\sqrt5}\begin{bmatrix}4\\-5\\2\end{bmatrix}\right)$$

## (iii)
$$\left(\begin{bmatrix}1\\1\\1\\0\end{bmatrix},\begin{bmatrix}-3\\-2\\-1\\2\end{bmatrix},\begin{bmatrix}0\\-5\\2\\5\end{bmatrix},\begin{bmatrix}2\\-4\\8\\-3\end{bmatrix}\right)$$
@解答
$$\left(\frac1{\sqrt3}\begin{bmatrix}1\\1\\1\\0\end{bmatrix},\frac1{\sqrt6}\begin{bmatrix}-1\\0\\1\\2\end{bmatrix},\frac1{3\sqrt3}\begin{bmatrix}3\\-4\\1\\1\end{bmatrix},\frac1{3\sqrt6}\begin{bmatrix}-3\\-2\\5\\-4\end{bmatrix}\right)$$

# VII.4 | 直交補空間
$\mathbb R^4$ のベクトルを次のように定める。
$$a_1=\begin{bmatrix}2\\1\\1\\-1\end{bmatrix},\ a_2=\begin{bmatrix}2\\2\\1\\-2\end{bmatrix},\ a_3=\begin{bmatrix}-2\\1\\-1\\-1\end{bmatrix},\ a_4=\begin{bmatrix}2\\2\\1\\0\end{bmatrix}.$$
次の直交補空間の基底を求めよ。
@途中式
各 $a_i$ との内積が0になる連立方程式を解く。基底の一例を答える。

## (i)
$\langle a_1\rangle ^\perp$
@解答
$\{(1,0,0,2)^{\mathsf T},(-1,0,2,0)^{\mathsf T},(-1,2,0,0)^{\mathsf T}\}$

## (ii)
$\langle a_1,a_2\rangle ^\perp$
@解答
$\{(0,1,0,1)^{\mathsf T},(-1,0,2,0)^{\mathsf T}\}$

## (iii)
$\langle a_1,a_2,a_3\rangle ^\perp$
@解答
$\{(0,1,0,1)^{\mathsf T},(-1,0,2,0)^{\mathsf T}\}$

## (iv)
$\langle a_1,a_2,a_3,a_4\rangle ^\perp$
@解答
$\{(-1,0,2,0)^{\mathsf T}\}$

# VII.5 | 直交行列による対角化
次の対称行列を直交行列で対角化せよ。
@途中式
各固有空間で正規直交基底をとり、それらを $P$ の列に並べる。$P^{\mathsf T}P=E$ なので $P^{-1}=P^{\mathsf T}$。解答は一例。

## (A)
$$A=\begin{bmatrix}1&0&3\\0&-1&0\\3&0&1\end{bmatrix}$$
@解答
$$\begin{gathered}P=\frac1{\sqrt2}\begin{bmatrix}-1&0&1\\0&\sqrt2&0\\1&0&1\end{bmatrix},\\P^{\mathsf T}AP=\operatorname{diag}(-2,-1,4).\end{gathered}$$

## (B)
$$B=\begin{bmatrix}7&-4&-2\\-4&1&-4\\-2&-4&7\end{bmatrix}$$
@解答
$$\begin{gathered}P=\begin{bmatrix}1/\sqrt6&-2/\sqrt5&-1/\sqrt{30}\\2/\sqrt6&1/\sqrt5&-2/\sqrt{30}\\1/\sqrt6&0&5/\sqrt{30}\end{bmatrix},\\P^{\mathsf T}BP=\operatorname{diag}(-3,9,9).\end{gathered}$$

## (C)
$$C=\begin{bmatrix}1&0&0&-3\\0&4&0&0\\0&0&4&0\\-3&0&0&1\end{bmatrix}$$
@解答
$$\begin{gathered}P=\begin{bmatrix}-1/\sqrt2&0&0&1/\sqrt2\\0&0&1&0\\0&1&0&0\\1/\sqrt2&0&0&1/\sqrt2\end{bmatrix},\\P^{\mathsf T}CP=\operatorname{diag}(4,4,4,-2).\end{gathered}$$

## (D)
$$D=\begin{bmatrix}6&-4&4&4\\-4&7&5&-2\\4&5&7&2\\4&-2&2&0\end{bmatrix}$$
@解答
$$\begin{gathered}P=\begin{bmatrix}-1/\sqrt5&-4/\sqrt{70}&2/3&4/(3\sqrt{14})\\0&-5/\sqrt{70}&-2/3&5/(3\sqrt{14})\\0&5/\sqrt{70}&0&9/(3\sqrt{14})\\2/\sqrt5&-2/\sqrt{70}&1/3&2/(3\sqrt{14})\end{bmatrix},\\P^{\mathsf T}DP=\operatorname{diag}(-2,-2,12,12).\end{gathered}$$

# VII.6 | 直交行列の性質
$A,B$ を同じ次数の直交行列とする。

## (i)
$A^{-1}$ が直交行列であることを示せ。
@解答
直交行列は $A^{-1}=A^{\mathsf T}$ を満たす。$(A^{-1})^{\mathsf T}A^{-1}=AA^{\mathsf T}=E$ なので $A^{-1}$ も直交行列。

## (ii)
$AB$ および $BA$ が直交行列であることを示せ。
@解答
$(AB)^{\mathsf T}(AB)=B^{\mathsf T}A^{\mathsf T}AB=B^{\mathsf T}B=E$。$A,B$ を入れ替えると $BA$ も直交行列となる。

# VII.7 | 直交補空間の次元
内積空間 $V$ の部分空間 $W$ について $\dim W+\dim W^\perp=\dim V$ を示せ。
@解答
$W$ の正規直交基底を $w_1,\dots,w_k$ とし、これを $V$ の正規直交基底 $(w_1,\dots,w_k,u_1,\dots,u_{n-k})$ に拡張する。各 $u_j$ は $W$ のすべての元と直交し、逆に $W$ と直交するベクトルは $w_i$ 方向の成分がすべて0である。よって $u_1,\dots,u_{n-k}$ は $W^\perp$ の基底で、
$$\dim W+\dim W^\perp=k+(n-k)=n=\dim V.$$
