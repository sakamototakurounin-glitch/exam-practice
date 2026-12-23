---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: 線形写像
course: 教科書演習B
title: 第VI章 線形写像
pdf: 問題 | linear-algebra/lm2-textbook-b.pdf | 2
pdf: 解答 | linear-algebra/lm2-textbook-b.pdf | 7-8
answers: pdf
important: q1
---

ベクトル空間は有限次元とする。$\mathbb R[x]_n$ は次数 $n$ 以下の実係数多項式の空間、$\langle \cdots\rangle $ は生成する部分空間を表す。

# VI.13 | 多項式の基底変換と表現行列
$\mathbb R[x]_2$ の2つの基底 $\mathcal A=(1,x,x^2),\ \mathcal B=(1,1-x,(1-x)^2)$ を考える。

## (i)
$\mathcal A$ から $\mathcal B$ への基底変換行列を求めよ。
@解答
$$P=\begin{bmatrix}1&1&1\\0&-1&-2\\0&0&1\end{bmatrix}$$
@途中式
$1,\ 1-x,\ (1-x)^2=1-2x+x^2$ の $\mathcal A$ 座標を列に並べる。

## (ii)
$4+3x-12x^2$ の $\mathcal B$ に関する座標を求めよ。
@解答
$P^{-1}(4,3,-12)^{\mathsf T}=(-5,21,-12)^{\mathsf T}$

## (iii)
$g(x)\mapsto3g'(x)-2g(x)$ で与えられる $\mathbb R[x]_2$ の線形変換を $f$ とする。$f$ の $\mathcal B$ に関する表現行列を求めよ。
@解答
$$M=\begin{bmatrix}-2&-3&0\\0&-2&-6\\0&0&-2\end{bmatrix}$$
@途中式
$t=1-x$ とおくと $f(1)=-2,\ f(t)=-3-2t,\ f(t^2)=-6t-2t^2$。

## (iv)
求めた表現行列を利用して $f(a+b(1-x)+c(1-x)^2)$ を計算し、$\mathcal B$ の一次結合で表せ。
@解答
$$\begin{aligned}&f(a+b(1-x)+c(1-x)^2)\\&=-(2a+3b)-(2b+6c)(1-x)-2c(1-x)^2\end{aligned}$$
@途中式
$M(a,b,c)^{\mathsf T}=(-2a-3b,-2b-6c,-2c)^{\mathsf T}$ より。

# VI.14 | 対角行列になる基底
次の $\mathbb R[x]_2$ の線形変換について、表現行列が対角行列になるような基底をそれぞれ求めよ。
@途中式
基底 $(1,x,x^2)$ での表現行列を求め、固有ベクトルを多項式に戻す。

## (i)
$g(x)\mapsto3g'(1-x)+g(1+2x)$
@解答
基底は $(1,\ 4+x,\ 1-x+x^2)$ で、表現行列は $\operatorname{diag}(1,2,4)$。
@途中式
$f(1)=1,\ f(x)=4+2x,\ f(x^2)=7-2x+4x^2$ より
$$A=\begin{bmatrix}1&4&7\\0&2&-2\\0&0&4\end{bmatrix}.$$
固有値 $1,2,4$ に対する固有多項式は順に $1,\ 4+x,\ 1-x+x^2$。

## (ii)
$a_0+a_1x+a_2x^2$
$\mapsto(3a_0-8a_1+16a_2)+(a_0-a_1+2a_2)x+(a_1-2a_2)x^2$
@解答
基底は $(-2+x+x^2,\ 2x+x^2,\ 4+3x+x^2)$ で、表現行列は $\operatorname{diag}(-1,0,1)$。
@途中式
$$A=\begin{bmatrix}3&-8&16\\1&-1&2\\0&1&-2\end{bmatrix}.$$
固有値 $-1,0,1$ に対する固有多項式は順に $-2+x+x^2,\ 2x+x^2,\ 4+3x+x^2$。

# VI.15 | 表現行列と核・像
$V,W$ の基底を $\mathcal A=(a_1,a_2,a_3),\ \mathcal B=(b_1,b_2,b_3,b_4)$ とする。以下の線形写像 $f_i:V\to W$ について、$\mathcal A,\mathcal B$ に関する表現行列と $\operatorname{Ker}f_i,\operatorname{Im}f_i$ の基底を求めよ。
@途中式
$a_j$ の像の $\mathcal B$ 座標を第 $j$ 列に並べる。核は表現行列の零空間、像は列空間に対応する。

## (i)
$f_1(a_1)=b_1+b_4,\ f_1(a_2)=2b_1+b_2+3b_4,\ f_1(a_3)=-b_1+b_2+b_3$
@解答
$$M_1=\begin{bmatrix}1&2&-1\\0&1&1\\0&0&1\\1&3&0\end{bmatrix}$$
核の基底は空集合（次元0）、像の基底は $(b_1+b_4,\ b_2+b_4,\ b_3)$。
@途中式
階数3。

## (ii)
$f_2(a_1)=-b_1-b_3+b_4,\ f_2(a_2)=3b_1+3b_3-3b_4,$
$f_2(a_3)=-2b_1+b_2-2b_3+2b_4$
@解答
$$M_2=\begin{bmatrix}-1&3&-2\\0&0&1\\-1&3&-2\\1&-3&2\end{bmatrix}$$
核の基底は $(3a_1+a_2)$、像の基底は $(b_1+b_3-b_4,\ b_2)$。
@途中式
階数2。

## (iii)
$f_3(a_1)=2b_2-2b_3,\ f_3(a_2)=7b_1-7b_3,$
$f_3(a_3)=-b_1-3b_2-2b_3-b_4$
@解答
$$M_3=\begin{bmatrix}0&7&-1\\2&0&-3\\-2&-7&-2\\0&0&-1\end{bmatrix}$$
核の基底は空集合（次元0）、像の基底は $(6b_1+b_4,\ 6b_2+b_4,\ 6b_3+b_4)$。
@途中式
階数3。

# VI.16 | 可逆性と固有値0
線形変換 $f:V\to V$ が可逆であるための必要十分条件は、$f$ の固有値として0が現れないことであることを示せ。
@解答
有限次元の線形変換では
$$f\text{ が可逆}\iff f\text{ が単射}\iff\operatorname{Ker}f=\{0\}.$$
一方、$f(x)=0x=0$ を満たす非零ベクトル $x$ が存在することは、0が固有値であることと同値である。したがって主張が成立する。

# VI.17 | 線形写像の和とスカラー倍
ベクトル空間 $V,W$ と線形写像 $f,g:V\to W$ について、$k\in\mathbb R$ として
$$(f+g)(a)=f(a)+g(a),\qquad(kf)(a)=kf(a)$$
と定める。

## (i)
$f+g,kf$ がともに線形写像であることを示せ。
@解答
任意の $u,v\in V$ とスカラー $\alpha,\beta$ について、
$$\begin{aligned}(f+g)(\alpha u+\beta v)&=\alpha(f+g)(u)+\beta(f+g)(v),\\(kf)(\alpha u+\beta v)&=k(\alpha f(u)+\beta f(v))\\&=\alpha(kf)(u)+\beta(kf)(v).\end{aligned}$$
よってともに線形写像。

## (ii)
$\mathcal A=(a_1,\dots,a_n),\ \mathcal B=(b_1,\dots,b_m)$ を $V,W$ の基底とする。$f,g$ の表現行列を $A,B$ とするとき、$f+g,kf$ の表現行列を $A,B$ で表せ。
@解答
それぞれ $A+B,\ kA$。
@途中式
表現行列の各列は基底ベクトルの像の座標である。座標の加法とスカラー倍がそのまま対応する。

# VI.18 | 包含写像
$W$ を $V$ の部分空間とする。包含写像 $i:W\to V,\ w\mapsto w$ を考える。

## (i)
$i$ が線形写像であることを示せ。
@解答
$i(\alpha u+\beta v)=\alpha u+\beta v=\alpha i(u)+\beta i(v)$ より線形。

## (ii)
$i$ が単射であり、全射になるのは $V=W$ のときに限ることを示せ。
@解答
$i(u)=i(v)$ なら $u=v$ なので単射。像は $\operatorname{Im}i=W$ であるから、全射であることと $W=V$ は同値。

## (iii)
$W$ の基底 $\mathcal A=(a_1,\dots,a_n)$ を拡張し $V$ の基底 $\mathcal B=(a_1,\dots,a_n,\dots,a_m)$ を作る。$\mathcal A,\mathcal B$ に関する $i$ の表現行列を求めよ。
@解答
$$\begin{bmatrix}E_n\\O_{(m-n)\times n}\end{bmatrix}$$
@途中式
$i(a_j)=a_j$ であるので、各列の第 $j$ 成分が1、他は0となる。

# VI.19 | べき等変換と直和
線形変換 $f:V\to V$ が $f\circ f=f$ を満たすとき、$V=\operatorname{Im}f\oplus\operatorname{Ker}f$ を示せ。
@解答
任意の $a\in V$ に対して $a=f(a)+(a-f(a))$ と分解できる。$f(a)\in\operatorname{Im}f$、$f(a-f(a))=f(a)-f(f(a))=0$ なので $a-f(a)\in\operatorname{Ker}f$。よって $V=\operatorname{Im}f+\operatorname{Ker}f$。
さらに $x\in\operatorname{Im}f\cap\operatorname{Ker}f$ とすると $x=f(y)$ と書け、$0=f(x)=f(f(y))=f(y)=x$。したがって $V=\operatorname{Im}f\oplus\operatorname{Ker}f$。

# VI.20 | アフィン変換
$A$ を $n$ 次正方行列、$b\in\mathbb R^n$ とし、アフィン変換 $F_{A,b}:\mathbb R^n\to\mathbb R^n,\ x\mapsto Ax+b$ を考える。

## (i)
$F_{A,b}$ が線形写像であることと $b=0$ が同値であることを示せ。
@解答
線形ならば $F_{A,b}(0)=0$ なので $b=0$。逆に $b=0$ なら $F(x)=Ax$ であり線形。

## (ii)
$F_{A_2,b_2}\circ F_{A_1,b_1}$ がアフィン変換であることを示せ。
@解答
$$F_{A_2,b_2}(F_{A_1,b_1}(x))=A_2A_1x+A_2b_1+b_2.$$
したがって合成は $F_{A_2A_1,A_2b_1+b_2}$ というアフィン変換。

## (iii)
$F_{A,b}$ が可逆であることと $A$ が正則であることが同値であることを示し、可逆のとき逆写像を求めよ。
@解答
$$F_{A,b}^{-1}=F_{A^{-1},-A^{-1}b}$$
@途中式
$A$ が正則なら $y=Ax+b$ は $x=A^{-1}y-A^{-1}b$ と一意に解ける。逆に $F$ が可逆ならば、$Ax=0$ から $F(x)=F(0)$、単射性から $x=0$。よって $\operatorname{Ker}A=\{0\}$、正方行列 $A$ は正則。
