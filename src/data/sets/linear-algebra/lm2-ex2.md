---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: 一次変換と固有値（表現行列・対角化）
unitOrder: 2
session: 2
course: 線形数学2（物理学科）
title: 演習2
pdf: 問題 | linear-algebra/lm2-exercises-1-3.pdf | 2
pdf: 解答 | linear-algebra/lm2-exercises-1-3.pdf | 6
pdf: 訂正・確認記録 | linear-algebra/lm2-exercises-1-3.pdf | 11
answers: pdf
---

# 問題1 | 表現行列
$\mathbb R^3$ の標準基底 $(\bm e_1,\bm e_2,\bm e_3)$ に対して定義される一次変換
$$\begin{aligned}f(x_1\bm e_1&+x_2\bm e_2+x_3\bm e_3)=(4x_1+x_2+3x_3)\bm e_1\\&+(7x_1+3x_2+4x_3)\bm e_2+(2x_1-2x_2)\bm e_3\end{aligned}$$
の標準基底に関する表現行列（標準行列）を求めなさい。
@解答
$$\begin{bmatrix}4&1&3\\7&3&4\\2&-2&0\end{bmatrix}$$
@途中式
標準行列の第 $j$ 列は $f(\bm e_j)$ の座標であるから、
$$\begin{aligned}f(\bm e_1)&=4\bm e_1+7\bm e_2+2\bm e_3,\\f(\bm e_2)&=\bm e_1+3\bm e_2-2\bm e_3,\\f(\bm e_3)&=3\bm e_1+4\bm e_2.\end{aligned}$$

# 問題2 | 正射影と折り返し
次の各問に答えなさい。

## (1)
$(\bm e_1,\bm e_2)$ を $\mathbb R^2$ の標準基底とし、原点を通り $\bm e_1-\bm e_2$ に平行な直線を $\ell$ とする。$\mathbb R^2$ のベクトル $\bm a$ の直線 $\ell$ への正射影を $g(\bm a)$ とするとき、一次変換 $g$ の標準行列を求めなさい。
@注記
資料の訂正：標準「行列」を標準「基底」に訂正。
@解答
$$\frac12\begin{bmatrix}1&-1\\-1&1\end{bmatrix}$$
@途中式
直線の方向の単位ベクトルを $\bm u=\frac1{\sqrt2}\begin{bmatrix}1\\-1\end{bmatrix}$ とおく。正射影は
$$g(\bm a)=(\bm a\cdot\bm u)\bm u=\bm u\bm u^T\bm a.$$

## (2)
$(\bm e_1,\bm e_2,\bm e_3)$ を $\mathbb R^3$ の標準基底とし、原点を通り $\bm e_1+\bm e_2+\bm e_3$ を法線ベクトルとする平面を $\mathcal P$ とする。$\mathbb R^3$ のベクトル $\bm a$ を平面 $\mathcal P$ に関して折り返したベクトルを $f(\bm a)$ とするとき、一次変換 $f$ の標準行列を求めなさい。
@解答
$$\frac13\begin{bmatrix}1&-2&-2\\-2&1&-2\\-2&-2&1\end{bmatrix}$$
@途中式
法線ベクトルを $\bm n=\begin{bmatrix}1\\1\\1\end{bmatrix}$ とすると、平面に垂直な成分は $\displaystyle\frac{\bm a\cdot\bm n}{\bm n\cdot\bm n}\bm n$ である。折り返しでは、この成分だけが符号反転する。
$$f(\bm a)=\bm a-2\frac{\bm a\cdot\bm n}3\bm n=\left(I-\frac23\bm n\bm n^T\right)\bm a.$$

# 問題3 | 基底の変換
$\mathbb R^3$ の一次変換 $f$ の標準基底に関する表現行列が
$$A=\begin{bmatrix}4&-2&0\\-2&3&-2\\0&-2&2\end{bmatrix}$$
であるとき、次の基底 $(\bm v_1,\bm v_2,\bm v_3)$ に関する表現行列 $A'$ を求めなさい。
$$\begin{aligned}\bm v_1&=\tfrac13\bm e_1+\tfrac23\bm e_2+\tfrac23\bm e_3,\\\bm v_2&=\tfrac23\bm e_1+\tfrac13\bm e_2-\tfrac23\bm e_3,\\\bm v_3&=\tfrac23\bm e_1-\tfrac23\bm e_2+\tfrac13\bm e_3.\end{aligned}$$
@注記
資料の訂正：元の問題では $\bm v_2,\bm v_3$ の成分の添字が全て $\bm e_1$ になっていたため、解答中の行列 $U$ と整合する $\bm e_1,\bm e_2,\bm e_3$ に訂正してある。出題意図と解答からの推定で、授業担当者による公式の訂正ではない。
@解答
$$A'=\begin{bmatrix}0&0&0\\0&3&0\\0&0&6\end{bmatrix}$$
@途中式
新しい基底ベクトルを列に並べた行列を
$$U=[\bm v_1\ \bm v_2\ \bm v_3]=\frac13\begin{bmatrix}1&2&2\\2&1&-2\\2&-2&1\end{bmatrix}$$
とおく。これは新基底での座標を標準基底での座標に変換する行列である。各列が正規直交しているので、
$$U^TU=I,\qquad U^{-1}=U^T=U.$$
したがって求める表現行列は
$$\begin{aligned}A'&=U^{-1}AU\\&=\frac19\begin{bmatrix}1&2&2\\2&1&-2\\2&-2&1\end{bmatrix}\begin{bmatrix}4&-2&0\\-2&3&-2\\0&-2&2\end{bmatrix}\begin{bmatrix}1&2&2\\2&1&-2\\2&-2&1\end{bmatrix}\\&=\begin{bmatrix}0&0&0\\0&3&0\\0&0&6\end{bmatrix}.\end{aligned}$$
@解説
資料の訂正・確認記録：逆行列の中央成分 $1/2$ を正しい $1/3$ に訂正。変換行列の向きも明記した。

# 問題4 | 固有値と固有ベクトル
一次変換 $f:\mathbb R^3\to\mathbb R^3$ の標準行列を
$$A=\begin{bmatrix}3&-2&-2\\-2&3&-2\\-2&-2&3\end{bmatrix}$$
とするとき、$A$ の固有値と固有ベクトルを求めなさい。
@解答
固有値は $\lambda=-1,\quad5$（重解）。
$\lambda=-1$ の固有ベクトルは
$$\bm x=c\begin{bmatrix}1\\1\\1\end{bmatrix},\quad c\ne0$$
$\lambda=5$ の固有ベクトルは
$$\bm x=s\begin{bmatrix}1\\-1\\0\end{bmatrix}+t\begin{bmatrix}1\\1\\-2\end{bmatrix},\quad(s,t)\ne(0,0)$$
@途中式
固有値は固有方程式 $\det(A-\lambda I)=0$ の解である。第2行、第3行から第1行を引き、さらに第1列に第2列、第3列を加えると、
$$\begin{aligned}\det(A-\lambda I)&=\begin{vmatrix}3-\lambda&-2&-2\\-2&3-\lambda&-2\\-2&-2&3-\lambda\end{vmatrix}\\&=\begin{vmatrix}3-\lambda&-2&-2\\\lambda-5&5-\lambda&0\\\lambda-5&0&5-\lambda\end{vmatrix}\\&=\begin{vmatrix}-1-\lambda&-2&-2\\0&5-\lambda&0\\0&0&5-\lambda\end{vmatrix}\\&=(-1-\lambda)(5-\lambda)^2.\end{aligned}$$
$\lambda=-1$ のとき、
$$\begin{aligned}&(A+I)\bm x=\bm0\\&\iff\begin{bmatrix}4&-2&-2\\-2&4&-2\\-2&-2&4\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}\\&\iff x=y=z.\end{aligned}$$
$\lambda=5$ のとき、
$$\begin{aligned}&(A-5I)\bm x=\bm0\\&\iff\begin{bmatrix}-2&-2&-2\\-2&-2&-2\\-2&-2&-2\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}0\\0\\0\end{bmatrix}\\&\iff x+y+z=0.\end{aligned}$$
@解説
資料の訂正・確認記録：固有行列の計算過程を正しい行・列操作で再導出し、固有ベクトルに不要な転置記号をつけないようにした。

# 問題5 | 対角化
問題4の行列 $A$ を対角化しなさい。
@解答
$$P^{-1}AP=\begin{bmatrix}-1&0&0\\0&5&0\\0&0&5\end{bmatrix}$$
@途中式
問題4で求めた3つの一次独立な固有ベクトルを列に並べて
$$P=\begin{bmatrix}1&1&1\\1&-1&1\\1&0&-2\end{bmatrix}$$
とおく。$\det P=6\ne0$ より $P$ は正則である。第1列は固有値 $-1$、第2・3列は固有値 $5$ に対応するから、
$$AP=P\begin{bmatrix}-1&0&0\\0&5&0\\0&0&5\end{bmatrix}.$$
