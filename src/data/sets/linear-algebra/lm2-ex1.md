---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: ベクトル空間（一次独立・基底・零空間・和空間）
unitOrder: 1
session: 1
course: 線形数学2（物理学科）
title: 演習1
pdf: 問題 | linear-algebra/lm2-exercises-1-3.pdf | 1
pdf: 解答 | linear-algebra/lm2-exercises-1-3.pdf | 4
pdf: 訂正・確認記録 | linear-algebra/lm2-exercises-1-3.pdf | 11
answers: pdf
---

# 問題1 | 一次独立
次のベクトルの集合が一次独立か否かを判定しなさい。
@注記
資料の訂正：(i) の2本目のベクトルの添字を $\bm a_2$ に訂正。

## (i)
$$\bm a_1=\begin{bmatrix}3\\3\\4\end{bmatrix},\quad\bm a_2=\begin{bmatrix}3\\-9\\2\end{bmatrix}.$$
@解答
一次独立。
@途中式
$c_1\bm a_1+c_2\bm a_2=\bm0$ の解を求めるため、係数行列を行基本変形する。
$$\begin{bmatrix}3&3\\3&-9\\4&2\end{bmatrix}\longrightarrow\begin{bmatrix}1&1\\0&-12\\0&-2\end{bmatrix}\longrightarrow\begin{bmatrix}1&0\\0&1\\0&0\end{bmatrix}.$$
主成分が2個あり、$c_1=c_2=0$ のみである。よって一次独立。
@解説
資料の訂正・確認記録：元の解答の係数行列では第1成分が $9$ になっていたが、問題文の $3$ に合わせて計算し直した。どちらの場合も一次独立である。

## (ii)
$$\bm a_1=\begin{bmatrix}1\\2\\0\\3\end{bmatrix},\quad\bm a_2=\begin{bmatrix}0\\1\\2\\1\end{bmatrix},\quad\bm a_3=\begin{bmatrix}2\\-3\\6\\0\end{bmatrix}.$$
@解答
一次独立。
@途中式
同様に $c_1\bm a_1+c_2\bm a_2+c_3\bm a_3=\bm0$ を解く。
$$\begin{aligned}&\begin{bmatrix}1&0&2\\2&1&-3\\0&2&6\\3&1&0\end{bmatrix}\longrightarrow\begin{bmatrix}1&0&2\\0&1&-7\\0&2&6\\0&1&-6\end{bmatrix}\\&\longrightarrow\begin{bmatrix}1&0&2\\0&1&-7\\0&0&20\\0&0&1\end{bmatrix}\longrightarrow\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\\0&0&0\end{bmatrix}.\end{aligned}$$
$c_1=c_2=c_3=0$ のみである。よって一次独立。

# 問題2 | 基底と座標
$\mathbb R^4$ のベクトルの順序付き集合 $\mathcal B=(\bm a_1,\bm a_2,\bm a_3,\bm a_4)$ について以下の問に答えなさい。
$$\bm a_1=\begin{bmatrix}1\\2\\1\\0\end{bmatrix},\quad\bm a_2=\begin{bmatrix}0\\1\\2\\1\end{bmatrix},\quad\bm a_3=\begin{bmatrix}-1\\1\\5\\2\end{bmatrix},\quad\bm a_4=\begin{bmatrix}1\\1\\6\\2\end{bmatrix}.$$
@注記
資料の訂正：4本目のベクトルの添字を $\bm a_4$ に訂正。

## (i)
$\mathcal B$ が $\mathbb R^4$ の基底であることを示しなさい。
@解答
$\det A=7\ne0$ より $A=[\bm a_1\ \bm a_2\ \bm a_3\ \bm a_4]$ は正則であり、4つの列ベクトルは $\mathbb R^4$ の基底である。
@途中式
$A=[\bm a_1\ \bm a_2\ \bm a_3\ \bm a_4]$ とおく。行列式を計算すると、
$$\begin{aligned}\det A&=\begin{vmatrix}1&0&-1&1\\2&1&1&1\\1&2&5&6\\0&1&2&2\end{vmatrix}=\begin{vmatrix}1&3&-1\\2&6&5\\1&2&2\end{vmatrix}\\&=\begin{vmatrix}1&3&-1\\0&0&7\\0&-1&3\end{vmatrix}=7\ne0.\end{aligned}$$

## (ii)
$\bm a=\begin{bmatrix}5\\8\\22\\7\end{bmatrix}$ の基底 $\mathcal B$ に関する座標 $[\bm a]_{\mathcal B}$ を求めなさい。
@解答
$$[\bm a]_{\mathcal B}=\begin{bmatrix}2\\1\\0\\3\end{bmatrix}$$
@途中式
$\bm a=c_1\bm a_1+c_2\bm a_2+c_3\bm a_3+c_4\bm a_4$ を満たす係数を求める。
$$\begin{aligned}&\left[\begin{array}{rrrr|r}1&0&-1&1&5\\2&1&1&1&8\\1&2&5&6&22\\0&1&2&2&7\end{array}\right]\\&\longrightarrow\left[\begin{array}{rrrr|r}1&0&-1&1&5\\0&1&3&-1&-2\\0&0&0&7&21\\0&0&-1&3&9\end{array}\right]\\&\longrightarrow\left[\begin{array}{rrrr|r}1&0&-1&1&5\\0&1&3&-1&-2\\0&0&1&-3&-9\\0&0&0&1&3\end{array}\right]\\&\longrightarrow\left[\begin{array}{rrrr|r}1&0&0&0&2\\0&1&0&0&1\\0&0&1&0&0\\0&0&0&1&3\end{array}\right].\end{aligned}$$
従って $\bm a=2\bm a_1+\bm a_2+3\bm a_4$ である。

# 問題3 | 零空間
行列 $A=\begin{bmatrix}1&-1&3&2\\-2&2&-6&1\\1&-1&3&-2\\3&-3&9&1\end{bmatrix}$ の零空間 $N(A)=\{\bm x\in\mathbb R^4\mid A\bm x=\bm0\}$ に関する以下の問に答えなさい。
@注記
資料の訂正：元の問題では $A$ の第2行第3列が $6$ だったが、解答に用いられている $-6$ に訂正してある。出題意図と解答からの推定で、授業担当者による公式の訂正ではない。

## (i)
$N(A)$ の基底 $\mathcal B$ と次元を求めなさい。
@解答
$$\mathcal B=\left(\begin{bmatrix}1\\1\\0\\0\end{bmatrix},\begin{bmatrix}-3\\0\\1\\0\end{bmatrix}\right),\qquad\dim N(A)=2$$
@途中式
$\bm x=(x_1,x_2,x_3,x_4)^T$ とおき、$A\bm x=\bm0$ を解く。
$$\begin{aligned}&\begin{bmatrix}1&-1&3&2\\-2&2&-6&1\\1&-1&3&-2\\3&-3&9&1\end{bmatrix}\longrightarrow\begin{bmatrix}1&-1&3&2\\0&0&0&5\\0&0&0&-4\\0&0&0&-5\end{bmatrix}\\&\longrightarrow\begin{bmatrix}1&-1&3&0\\0&0&0&1\\0&0&0&0\\0&0&0&0\end{bmatrix}.\end{aligned}$$
ゆえに $x_1-x_2+3x_3=0,\ x_4=0$。$x_2=t,\ x_3=s$ とおくと
$$\bm x=\begin{bmatrix}t-3s\\t\\s\\0\end{bmatrix}=t\begin{bmatrix}1\\1\\0\\0\end{bmatrix}+s\begin{bmatrix}-3\\0\\1\\0\end{bmatrix}\quad(t,s\in\mathbb R).$$
2つのベクトルは一次独立なので、上の基底と次元を得る。
@解説
資料の訂正・確認記録：元の $6$ のままなら $N(A)=\operatorname{span}((1,1,0,0)^T)$ で次元は1、かつ $A\bm a=(0,12,0,0)^T$ なので、(ii) の主張は成立しない。

## (ii)
$\bm a=\begin{bmatrix}0\\3\\1\\0\end{bmatrix}\in N(A)$ を示し、(i) で求めた基底 $\mathcal B$ に関する座標 $[\bm a]_{\mathcal B}$ を求めなさい。
@解答
$$[\bm a]_{\mathcal B}=\begin{bmatrix}3\\1\end{bmatrix}$$
@途中式
与えられたベクトルを代入すると、
$$A\bm a=\begin{bmatrix}1&-1&3&2\\-2&2&-6&1\\1&-1&3&-2\\3&-3&9&1\end{bmatrix}\begin{bmatrix}0\\3\\1\\0\end{bmatrix}=\begin{bmatrix}0\\0\\0\\0\end{bmatrix}.$$
従って $\bm a\in N(A)$。また $\bm a=3(1,1,0,0)^T+(-3,0,1,0)^T$ なので、上の座標を得る。
@解説
基底の選び方は一通りではないため、別の基底を選んだ場合には座標も変わる。

# 問題4 | 和空間
$\mathbb R^4$ の3つのベクトル
$$\bm a_1=\begin{bmatrix}1\\10\\1\\20\end{bmatrix},\quad\bm a_2=\begin{bmatrix}4\\41\\1\\137\end{bmatrix},\quad\bm a_3=\begin{bmatrix}3\\31\\0\\117\end{bmatrix}$$
によって定義される部分空間 $W_1=\operatorname{span}(\bm a_1)$ と $W_2=\operatorname{span}(\bm a_2,\bm a_3)$ の和空間 $W_1+W_2$ の次元と基底を求めなさい。
@解答
$$\begin{gathered}W_1+W_2=W_2,\quad\mathcal B=(\bm a_2,\bm a_3),\\\dim(W_1+W_2)=2\end{gathered}$$
@途中式
和空間は $W_1+W_2=\operatorname{span}(\bm a_1,\bm a_2,\bm a_3)$ である。
$$\begin{aligned}&\begin{bmatrix}1&4&3\\10&41&31\\1&1&0\\20&137&117\end{bmatrix}\longrightarrow\begin{bmatrix}1&4&3\\0&1&1\\0&-3&-3\\0&57&57\end{bmatrix}\\&\longrightarrow\begin{bmatrix}1&0&-1\\0&1&1\\0&0&0\\0&0&0\end{bmatrix}.\end{aligned}$$
この結果から $\bm a_1-\bm a_2+\bm a_3=\bm0$、すなわち $\bm a_1=\bm a_2-\bm a_3$ である。よって $W_1\subset W_2$ である。また、$\bm a_2,\bm a_3$ は互いに一次独立である。
@解説
資料の訂正・確認記録：元の $-20$ のままなら3本は一次独立で、和空間の次元は3、基底は $(\bm a_1,\bm a_2,\bm a_3)$ となる。また第2行の変形は第1行の10倍を引くのが正しい。
@注記
資料の訂正：元の問題では $\bm a_1$ の第4成分が $-20$ だったが、解答で使用されている $20$ に訂正してある。出題意図と解答からの推定で、授業担当者による公式の訂正ではない。
