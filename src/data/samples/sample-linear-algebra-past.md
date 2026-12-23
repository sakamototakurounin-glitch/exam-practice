---
sample: true
subject: linear-algebra
category: past
year: 2000
exam: サンプル試験
title: 表示確認用サンプル（過去問の形式）
pdf: 問題 | sample/sample.pdf | 1
answers: supplement
---

これは画面の動作を確かめるための見本です。実際の試験問題ではありません。


# 大問1 | 固有値と対角化 | 30点
行列 $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ について、次の問いに答えよ。


## (1)
$A$ の固有値と固有ベクトルをすべて求めよ。
@解答
$\lambda=1$ の固有ベクトルは $c\begin{pmatrix}1\\-1\end{pmatrix}$、$\lambda=3$ の固有ベクトルは $c\begin{pmatrix}1\\1\end{pmatrix}$（$c\ne0$）
@途中式
$$\det(A-\lambda I)=(2-\lambda)^2-1=(\lambda-1)(\lambda-3)=0$$
$\lambda=1$ のとき $x+y=0$、$\lambda=3$ のとき $x-y=0$ を得る。
@解説
$A$ は実対称行列なので、2つの固有ベクトルは直交する。検算に使える。


## (2)
$A^n$ を求めよ。ただし $n$ は正の整数とする。
@解答
$$A^n=\frac12\begin{pmatrix}3^n+1&3^n-1\\3^n-1&3^n+1\end{pmatrix}$$
@途中式
$P=\begin{pmatrix}1&1\\-1&1\end{pmatrix}$ とおくと $P^{-1}AP=\begin{pmatrix}1&0\\0&3\end{pmatrix}$ だから
$$A^n=P\begin{pmatrix}1&0\\0&3^n\end{pmatrix}P^{-1},\qquad P^{-1}=\frac12\begin{pmatrix}1&-1\\1&1\end{pmatrix}$$
@解説
$n=1$ を代入すると $A$ に戻る。


# 大問2 | 連立1次方程式 | 20点
次の連立1次方程式を解け。
$$\begin{cases}x+2y=5\\3x-y=1\end{cases}$$
[[判読不能:この行は読めない箇所の表示見本]]
@解答
$x=1,\ y=2$
@途中式
第2式から $y=3x-1$。第1式に代入して $x+2(3x-1)=5$、よって $7x=7$。


# 大問3 | 階数
この問題は、解答が登録されていないときの表示見本である。
$\operatorname{rank}\begin{pmatrix}1&2&3\\2&4&6\end{pmatrix}$ を求めよ。
