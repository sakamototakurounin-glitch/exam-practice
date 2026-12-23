---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: ベクトル空間
course: 教科書演習A
title: 第V章 ベクトル空間
pdf: 問題 | linear-algebra/lm2-textbook-a.pdf | 1-2
pdf: 解答 | linear-algebra/lm2-textbook-a.pdf | 7-8
answers: pdf
important: q5 q8 q9
---

ベクトルは特に断らなければ列ベクトルとし、$\langle a_1,\dots,a_r\rangle $ はそれらの張る部分空間を表す。ベクトル空間は有限次元とする。

# V.1 | 部分空間の判定
次の $\mathbb R^3$ の部分集合 $W$ が部分空間であるか、理由をつけて判定せよ。
@途中式
部分空間は零ベクトルを含み、任意の一次結合について閉じていなければならない。

## (i)
$W=\{(x,y,z)^{\mathsf T}\in\mathbb R^3\mid x=z\}$
@解答
部分空間。
@途中式
$x-z=0$ は同次一次方程式である。

## (ii)
$W=\{(x,y,z)^{\mathsf T}\in\mathbb R^3\mid x-y\le0\}$
@解答
部分空間でない。
@途中式
$v=(0,1,0)^{\mathsf T}\in W$ だが $-v\notin W$。

## (iii)
$W=\{(x,y,z)^{\mathsf T}\in\mathbb R^3\mid y^2-x^2=1\}$
@解答
部分空間でない。
@途中式
零ベクトルが条件を満たさない。

## (iv)
$W=\{(x,y,z)^{\mathsf T}\in\mathbb R^3\mid x+2y=-y+z=3z-x\}$
@解答
部分空間。
@途中式
$x+3y-z=0,\ x+2y-3z+x=0$ という同次一次方程式系の解空間である。

## (v)
$W=\{(x,0,z)^{\mathsf T}\mid x,z\in\mathbb R\}$
@解答
部分空間。
@途中式
$W=\langle e_1,e_3\rangle $。

## (vi)
$W=\{(x,1,0)^{\mathsf T}\mid x\in\mathbb R\}$
@解答
部分空間でない。
@途中式
第2成分が1なので零ベクトルを含まない。

# V.2 | 一次結合
$W=\langle a_1,a_2,a_3\rangle \subset\mathbb R^4$ とする。ただし
$$a_1=\begin{bmatrix}0\\4\\3\\9\end{bmatrix},\quad a_2=\begin{bmatrix}1\\-1\\-5\\4\end{bmatrix},\quad a_3=\begin{bmatrix}4\\1\\4\\-2\end{bmatrix}.$$
次のうち $W$ に含まれるベクトルを選び、$a_1,a_2,a_3$ の一次結合で表せ。
$$v_1=\begin{bmatrix}0\\-5\\-24\\18\end{bmatrix},\quad v_2=\begin{bmatrix}2\\1\\0\\-6\end{bmatrix},\quad v_3=\begin{bmatrix}-5\\8\\7\\16\end{bmatrix}.$$
@解答
$v_1,v_3\in W$、$v_2\notin W$。
$$v_1=4a_2-a_3,\qquad v_3=2a_1-a_2-a_3$$
@途中式
$[a_1\ a_2\ a_3\mid v_i]$ を行基本変形して連立方程式を解く。
$v_2$ の場合は拡大係数行列に $[0\ 0\ 0\mid1]$ の行が現れ、解がない。

# V.3 | 張る空間に含まれる条件
$(-1,a,b)^{\mathsf T}\in\langle (1,2,2)^{\mathsf T},(-3,7,3)^{\mathsf T}\rangle $ となるために $a,b$ が満たす条件を求めよ。
@解答
$13b-9a+8=0$
@途中式
$\alpha-3\beta=-1,\ 2\alpha+7\beta=a,\ 2\alpha+3\beta=b$ とおく。$\alpha=3\beta-1$ より $a=13\beta-2,\ b=9\beta-2$。$\beta$ を消去すると上の式になる。

# V.4 | ベクトルの組の関係を表す行列
ベクトル空間 $V$ のベクトルの組 $(a_1,a_2,a_3),(b_1,b_2,b_3),(c_1,c_2,c_3)$ が
$$\begin{gathered}a_1=b_1+b_2,\quad a_2=b_2+b_3,\quad a_3=b_1+b_2+b_3,\\b_1=c_1+c_2-c_3,\quad b_2=c_2-c_3,\quad b_3=-c_3\end{gathered}$$
を満たす。次の関係を満たす行列 $A,B,C,D$ を一組求めよ。
@途中式
各式の係数を列ベクトルとして並べる。$(b_1,b_2,b_3)=(c_1,c_2,c_3)T$ と書けば $B=TA,\ C=T^{-1},\ D=2A-C$。
$$T=\begin{bmatrix}1&0&0\\1&1&0\\-1&-1&-1\end{bmatrix}$$
@解説
元のベクトルの組が一次独立とは限らないので、行列の一意性は要求しない。

## (i)
$(a_1,a_2,a_3)=(b_1,b_2,b_3)A$
@解答
$$A=\begin{bmatrix}1&0&1\\1&1&1\\0&1&1\end{bmatrix}$$

## (ii)
$(a_1,a_2,a_3)=(c_1,c_2,c_3)B$
@解答
$$B=\begin{bmatrix}1&0&1\\2&1&2\\-2&-2&-3\end{bmatrix}$$

## (iii)
$(c_1,c_2,c_3)=(b_1,b_2,b_3)C$
@解答
$$C=\begin{bmatrix}1&0&0\\-1&1&0\\0&-1&-1\end{bmatrix}$$

## (iv)
$(2a_1-c_1,2a_2-c_2,2a_3-c_3)=(b_1,b_2,b_3)D$
@解答
$$D=\begin{bmatrix}1&0&2\\3&1&2\\0&3&3\end{bmatrix}$$

# V.5 | 一次独立・一次従属
次のベクトルの組が一次独立かどうか調べよ。一次従属ならば非自明な一次関係式を求めよ。
@途中式
$M=[a_1\ a_2\ a_3]$ の階数を調べる。

## (i)
$$a_1=\begin{bmatrix}3\\3\\4\end{bmatrix},\ a_2=\begin{bmatrix}3\\-9\\2\end{bmatrix},\ a_3=\begin{bmatrix}2\\4\\3\end{bmatrix}$$
@解答
一次従属。$5a_1-a_2-6a_3=0$
@途中式
$\operatorname{rank}M=2$

## (ii)
$$a_1=\begin{bmatrix}1\\1\\0\end{bmatrix},\ a_2=\begin{bmatrix}0\\1\\1\end{bmatrix},\ a_3=\begin{bmatrix}1\\0\\1\end{bmatrix}$$
@解答
一次独立。
@途中式
$\det M=2\ne0$

## (iii)
$$a_1=\begin{bmatrix}7\\2\\2\end{bmatrix},\ a_2=\begin{bmatrix}2\\3\\1\end{bmatrix},\ a_3=\begin{bmatrix}5\\-1\\1\end{bmatrix}$$
@解答
一次従属。$-a_1+a_2+a_3=0$
@途中式
$\operatorname{rank}M=2$

## (iv)
$$a_1=\begin{bmatrix}5\\-1\\-1\\1\end{bmatrix},\ a_2=\begin{bmatrix}-3\\4\\3\\3\end{bmatrix},\ a_3=\begin{bmatrix}1\\2\\0\\6\end{bmatrix}$$
@解答
一次独立。
@途中式
$\operatorname{rank}M=3$

# V.6 | 一次従属になる条件
次の3ベクトルが一次従属になるような $a$ を求め、そのときの非自明な一次関係式を求めよ。
$$a_1=\begin{bmatrix}a\\-1\\-1\end{bmatrix},\quad a_2=\begin{bmatrix}-1\\a\\-1\end{bmatrix},\quad a_3=\begin{bmatrix}-1\\-1\\a\end{bmatrix}.$$
@解答
$a=-1,\ 2$ のときのみ従属。
$a=-1$ では $a_1-a_2=0,\ a_1-a_3=0$。
$a=2$ では $a_1+a_2+a_3=0$。
@途中式
$[a_1\ a_2\ a_3]$ の行列式は $(a+1)^2(a-2)$。

# V.7 | 基底の判定
次のベクトルの組から $\mathbb R^3$ の基底となるものを選べ。
$$\begin{gathered}\text{(i)}\ \left(\begin{bmatrix}0\\8\\0\end{bmatrix},\begin{bmatrix}-1\\0\\5\end{bmatrix},\begin{bmatrix}0\\4\\1\end{bmatrix}\right)\\\text{(ii)}\ \left(\begin{bmatrix}1\\-10\\-4\end{bmatrix},\begin{bmatrix}9\\-11\\11\end{bmatrix},\begin{bmatrix}-4\\-2\\-9\end{bmatrix}\right)\\\text{(iii)}\ \left(\begin{bmatrix}-5\\16\\-12\end{bmatrix},\begin{bmatrix}9\\0\\6\end{bmatrix},\begin{bmatrix}2\\8\\-3\end{bmatrix}\right)\end{gathered}$$
@解答
基底となるのは (i)、(ii)。
@途中式
各組の列ベクトルを並べた行列の行列式は (i) $8$、(ii) $-1$、(iii) $0$。

# V.8 | 解空間の基底と次元
次の同次連立一次方程式の解空間の基底と次元を求めよ。

## (i)
$$\begin{cases}2x-z=0\\-4x+4y+5z=0\\2x+4y+2z=0\end{cases}$$
@解答
基底は $\{(2,-3,4)^{\mathsf T}\}$、次元は1。
@途中式
$x=z/2,\ y=-3z/4$。解は $z(1/2,-3/4,1)^{\mathsf T}$。

## (ii)
$$\begin{cases}2x+y+z+w=0\\3x-y+z-w=0\end{cases}$$
@解答
基底は $\{(-2,-1,5,0)^{\mathsf T},(0,-1,0,1)^{\mathsf T}\}$、次元は2。
@途中式
加減より $5x+2z=0,\ y=-z/5-w$。
$$\bm x=z\begin{bmatrix}-2/5\\-1/5\\1\\0\end{bmatrix}+w\begin{bmatrix}0\\-1\\0\\1\end{bmatrix}.$$

# V.9 | 零空間・行空間・列空間
次の行列の零空間 $N$、行空間 $R$、列空間 $C$ の基底をそれぞれ求めよ。
$$\begin{gathered}A=\begin{bmatrix}1&3&1\\2&6&1\\0&0&3\end{bmatrix},\quad B=\begin{bmatrix}2&1&3&4\\3&2&4&6\\1&1&2&1\end{bmatrix},\\C=\begin{bmatrix}-1&3&3&1\\0&5&5&3\\1&2&2&2\\2&-1&-1&1\end{bmatrix}.\end{gathered}$$
@解答
$$\begin{aligned}N(A)&:\{(-3,1,0)^{\mathsf T}\},\\R(A)&:\{(1,3,0),(0,0,1)\},\\C(A)&:\{(1,2,0)^{\mathsf T},(1,1,3)^{\mathsf T}\}.\end{aligned}$$
$$\begin{aligned}N(B)&:\{(-4,1,1,1)^{\mathsf T}\},\\R(B)&:\{(1,0,0,4),(0,1,0,-1),(0,0,1,-1)\},\\C(B)&:\{e_1,e_2,e_3\}.\end{aligned}$$
$$\begin{aligned}N(C)&:\{(-4,-3,0,5)^{\mathsf T},(0,-1,1,0)^{\mathsf T}\},\\R(C)&:\{(1,0,0,4/5),(0,1,1,3/5)\},\\C(C)&:\{(1,0,-1,-2)^{\mathsf T},(0,1,1,1)^{\mathsf T}\}.\end{aligned}$$
@途中式
行簡約形の非零行が行空間の基底、ピボットに対応する元の行列の列が列空間の基底となる。零空間は同次方程式を解く。$A,B,C$ の簡約形は順に
$$\begin{gathered}\begin{bmatrix}1&3&0\\0&0&1\\0&0&0\end{bmatrix},\quad\begin{bmatrix}1&0&0&4\\0&1&0&-1\\0&0&1&-1\end{bmatrix},\\\begin{bmatrix}1&0&0&4/5\\0&1&1&3/5\\0&0&0&0\\0&0&0&0\end{bmatrix}.\end{gathered}$$

# V.10 | 部分空間の一致
次の $W_1,W_2$ について $W_1=W_2$ を示せ。
$$\begin{gathered}W_1=\left\langle a_1=\begin{bmatrix}-1\\1\\1\end{bmatrix},\ a_2=\begin{bmatrix}1\\1\\-1\end{bmatrix}\right\rangle,\\W_2=\left\langle b_1=\begin{bmatrix}-3\\1\\3\end{bmatrix},\ b_2=\begin{bmatrix}2\\1\\-2\end{bmatrix},\ b_3=\begin{bmatrix}1\\3\\-1\end{bmatrix}\right\rangle.\end{gathered}$$
@解答
$b_1=2a_1-a_2,\ b_2=-\frac12a_1+\frac32a_2,\ b_3=a_1+2a_2$ より $W_2\subset W_1$。
逆に $a_1=\frac35b_1+\frac25b_2,\ a_2=\frac15b_1+\frac45b_2$ より $W_1\subset W_2$。
したがって $W_1=W_2$。

# V.11 | 和空間
$W_1=\langle a_1,\dots,a_s\rangle ,\ W_2=\langle b_1,\dots,b_t\rangle $ がともにベクトル空間 $V$ の部分空間であるとき、$W_1+W_2=\langle a_1,\dots,a_s,b_1,\dots,b_t\rangle $ を示せ。
@解答
和空間の定義から
$$\begin{aligned}W_1+W_2&=\left\{\sum_{i=1}^sc_ia_i+\sum_{j=1}^td_jb_j\ \middle|\ c_i,d_j\in\mathbb R\right\}\\&=\langle a_1,\dots,a_s,b_1,\dots,b_t\rangle .\end{aligned}$$
