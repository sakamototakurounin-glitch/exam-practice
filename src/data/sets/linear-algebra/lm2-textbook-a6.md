---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: 線形写像
course: 教科書演習A
title: 第VI章 線形写像
pdf: 問題 | linear-algebra/lm2-textbook-a.pdf | 3-5
pdf: 解答 | linear-algebra/lm2-textbook-a.pdf | 9-11
answers: pdf
important: q7 q8 q9 q10
---

ベクトルは特に断らなければ列ベクトルとし、$\langle a_1,\dots,a_r\rangle $ はそれらの張る部分空間を表す。ベクトル空間は有限次元とする。

# VI.1 | 線形写像の判定
次の写像のうち線形写像であるものを選べ。$\mathbb R[x]_n$ は次数 $n$ 以下の実係数多項式の空間を表す。
(i) $f:\mathbb R\to\mathbb R,\ x\mapsto3x$
(ii) $f:\mathbb R\to\mathbb R,\ x\mapsto-2x+1$
(iii) $f:\mathbb R^2\to\mathbb R,\ (x,y)^{\mathsf T}\mapsto x+2y$
(iv) $f:\mathbb R^2\to\mathbb R,\ (x,y)^{\mathsf T}\mapsto-xy$
(v) $f:\mathbb R\to\mathbb R^2,\ x\mapsto(2,x)^{\mathsf T}$
(vi) $f:\mathbb R^2\to\mathbb R^2,\ (x,y)^{\mathsf T}\mapsto(x,3x)^{\mathsf T}$
(vii) $f:\mathbb R[x]_2\to\mathbb R[x]_2,\ g(x)\mapsto2g'(x)-g(x)$
(viii) $f:\mathbb R[x]_2\to\mathbb R[x]_4,\ g(x)\mapsto g(x^2+1)$
(ix) $f:\mathbb R[x]_2\to\mathbb R[x]_2,\ a_0+a_1x+a_2x^2\mapsto a_0+1+a_1x+a_2x^2$
(x) $f:\mathbb R[x]_2\to\mathbb R^3,\ a_0+a_1x+a_2x^2\mapsto(a_2-a_1,a_0,a_1+a_0)^{\mathsf T}$
(xi) $f:\mathbb R[x]_2\to\mathbb R,\ a_0+a_1x+a_2x^2\mapsto a_1^2-4a_0a_2$
@解答
線形写像は (i)、(iii)、(vi)、(vii)、(viii)、(x)。
@途中式
これらは成分の一次結合、微分、固定多項式への代入から構成され、線形性を満たす。
(ii)、(v)、(ix) は $f(0)\ne0$。
(iv) は $v=(1,1)^{\mathsf T}$ に対して $f(2v)=-4\ne2f(v)$。
(xi) は $g=x$ とすると $f(2g)=4\ne2f(g)$。
したがってこれらは線形でない。

# VI.2 | 表現行列
VI.1のうち線形写像であったものについて、$\mathbb R^n$ には標準基底、$\mathbb R[x]_n$ には基底 $(1,x,\dots,x^n)$ をとったときの表現行列を求めよ。
@解答
$$\begin{gathered}\text{(i)}\ \begin{bmatrix}3\end{bmatrix}\quad\text{(iii)}\ \begin{bmatrix}1&2\end{bmatrix}\quad\text{(vi)}\ \begin{bmatrix}1&0\\3&0\end{bmatrix}\\\text{(vii)}\ \begin{bmatrix}-1&2&0\\0&-1&4\\0&0&-1\end{bmatrix}\quad\text{(viii)}\ \begin{bmatrix}1&1&1\\0&0&0\\0&1&2\\0&0&0\\0&0&1\end{bmatrix}\\\text{(x)}\ \begin{bmatrix}0&-1&1\\1&0&0\\1&1&0\end{bmatrix}\end{gathered}$$
@途中式
各基底ベクトルの像を列に並べる。
例：(viii) は $1\mapsto1,\ x\mapsto1+x^2,\ x^2\mapsto1+2x^2+x^4$。

# VI.3 | 線形性による像の計算
線形写像 $f:\mathbb R^3\to\mathbb R^2$ が $f(e_1)=(2,2)^{\mathsf T},\ f(e_2)=(4,-3)^{\mathsf T},\ f(e_3)=(0,3)^{\mathsf T}$ を満たす。次を求めよ。
@途中式
線形性より $f((x,y,z)^{\mathsf T})=xf(e_1)+yf(e_2)+zf(e_3)$。

## (i)
$$f\left(\begin{bmatrix}3\\7\\-2\end{bmatrix}\right)$$
@解答
$$\begin{bmatrix}34\\-21\end{bmatrix}$$

## (ii)
$$f\left(\begin{bmatrix}x\\y\\z\end{bmatrix}\right)$$
@解答
$$\begin{bmatrix}2x+4y\\2x-3y+3z\end{bmatrix}$$

# VI.4 | 線形変換の像と逆像
次の行列で定まる $\mathbb R^3$ の線形変換 $f$ について以下を求めよ。
$$A=\begin{bmatrix}1&1&1\\-4&-3&-7\\2&1&5\end{bmatrix}$$
@途中式
像は $A$ を掛け、逆像は $A\bm x=\bm y$ を解く。$A$ の行には $2R_1+R_2+R_3=0$ の関係がある。

## (i)
$(-1,2,0)^{\mathsf T}$ の像
@解答
$(1,-2,0)^{\mathsf T}$

## (ii)
直線 $\bm x=t(2,2,1)^{\mathsf T}$ の像
@解答
$\{t(5,-21,11)^{\mathsf T}\mid t\in\mathbb R\}$

## (iii)
直線 $\dfrac{x-1}4=\dfrac{y-1}{-3}=\dfrac{z-1}{-1}$ の像
@解答
一点 $(3,-14,8)^{\mathsf T}$
@途中式
方向ベクトル $(4,-3,-1)^{\mathsf T}$ は核に入る。

## (iv)
平面 $\bm x=s(-2,3,1)^{\mathsf T}+t(-1,0,2)^{\mathsf T}$ の像
@解答
$\{s(2,-8,4)^{\mathsf T}+t(1,-10,8)^{\mathsf T}\mid s,t\in\mathbb R\}$

## (v)
平面 $x+y+z=0$ の像
@解答
$\{t(0,1,-1)^{\mathsf T}\mid t\in\mathbb R\}$

## (vi)
$(1,1,2)^{\mathsf T}$ の逆像
@解答
空集合
@途中式
像は $2u+v+w=0$ を満たすが $(1,1,2)^{\mathsf T}$ は満たさない。

## (vii)
$(2,2,-6)^{\mathsf T}$ の逆像
@解答
$\{(-8,10,0)^{\mathsf T}+t(-4,3,1)^{\mathsf T}\mid t\in\mathbb R\}$

## (viii)
平面 $2x+y+z=0$ の逆像
@解答
$\mathbb R^3$
@途中式
すべての像が平面 $2u+v+w=0$ に含まれる。

## (ix)
$\operatorname{Ker}f$ の基底
@解答
$\{(-4,3,1)^{\mathsf T}\}$

## (x)
$\operatorname{Im}f$ の基底
@解答
$\{(1,0,-2)^{\mathsf T},(0,1,-1)^{\mathsf T}\}$

# VI.5 | 像に属するベクトルと逆像
次の行列 $A$ が定める線形写像 $f_A:\mathbb R^2\to\mathbb R^3$ を考える。$a,b,c,d$ のうち $\operatorname{Im}f_A$ に属するものを選び、その逆像を求めよ。
$$A=\begin{bmatrix}1&2\\4&8\\2&3\end{bmatrix}$$
$$a=\begin{bmatrix}1\\1\\1\end{bmatrix},\quad b=\begin{bmatrix}1\\4\\-1\end{bmatrix},\quad c=\begin{bmatrix}0\\0\\-1\end{bmatrix},\quad d=\begin{bmatrix}3\\4\\1\end{bmatrix}.$$
@解答
$b,c$ が属する。
$$f_A^{-1}(b)=\{(-5,3)^{\mathsf T}\},\qquad f_A^{-1}(c)=\{(-2,1)^{\mathsf T}\}.$$
@途中式
$A(x,y)^{\mathsf T}=(x+2y,4(x+2y),2x+3y)^{\mathsf T}$ より、像は第2成分が第1成分の4倍である平面。

# VI.6 | 部分空間への制限と表現行列
次の行列が定める $\mathbb R^3$ の線形変換 $f$ と、$W=\langle a_1=(3,3,2)^{\mathsf T},\ a_2=(1,2,1)^{\mathsf T}\rangle $ を考える。
$$A=\begin{bmatrix}-7&-4&22\\-3&0&8\\-3&-1&9\end{bmatrix}$$

## (i)
$f(W)\subset W$ を示し、$f$ を $W$ の線形変換と考えたときの $(a_1,a_2)$ に関する表現行列を求めよ。
@解答
$$M=\begin{bmatrix}5&3\\-4&-2\end{bmatrix}$$
@途中式
$Aa_1=5a_1-4a_2,\ Aa_2=3a_1-2a_2$ なので、生成ベクトルの像がともに $W$ に属し、線形性から $f(W)\subset W$。

## (ii)
$(a_1,a_2)$ に関する座標が $(2,1)^{\mathsf T}$ となるベクトル $a\in W$ に対して、$f(a)$ の $(a_1,a_2)$ に関する座標と $\mathbb R^3$ の標準基底に関する座標を求めよ。
@解答
$(a_1,a_2)$ に関する座標は $(13,-10)^{\mathsf T}$、標準基底に関する座標は $(29,19,16)^{\mathsf T}$。
@途中式
$[f(a)]_{(a_1,a_2)}=M(2,1)^{\mathsf T}=(13,-10)^{\mathsf T}$。よって $f(a)=13a_1-10a_2=(29,19,16)^{\mathsf T}$。

# VI.7 | 核と像・単射と全射
次の行列で定まる線形写像を考える。
$$\begin{gathered}A=\begin{bmatrix}-4&-2\\2&1\end{bmatrix},\quad B=\begin{bmatrix}1&-3&0\\4&-9&-1\\1&-2&0\end{bmatrix},\\C=\begin{bmatrix}-5&-5&-2\\-2&-2&-1\\13&13&5\end{bmatrix},\quad D=\begin{bmatrix}1&1&0\\2&3&1\\2&2&1\\4&4&2\end{bmatrix},\\F=\begin{bmatrix}1&3&7\\1&4&7\\-2&-4&-14\\0&-1&0\end{bmatrix},\quad G=\begin{bmatrix}-1&-3&-6&-2\\1&2&4&2\\0&1&2&1\end{bmatrix}.\end{gathered}$$

## (i)
核と像の基底と次元を求めよ。
@解答
$$\begin{array}{c|c|c}&\operatorname{Ker}f\ \text{の基底}&\dim\\\hline A&\{(-1,2)^{\mathsf T}\}&1\\B&\varnothing&0\\C&\{(-1,1,0)^{\mathsf T}\}&1\\D&\varnothing&0\\F&\{(-7,0,1)^{\mathsf T}\}&1\\G&\{(0,-2,1,0)^{\mathsf T}\}&1\end{array}$$
$$\begin{array}{c|c|c}&\operatorname{Im}f\ \text{の基底}&\dim\\\hline A&\{(2,-1)^{\mathsf T}\}&1\\B&\{e_1,e_2,e_3\}&3\\C&\{(1,0,-3)^{\mathsf T},(0,1,1)^{\mathsf T}\}&2\\D&\{e_1,e_2,(0,0,1,2)^{\mathsf T}\}&3\\F&\{(1,0,-4,1)^{\mathsf T},(0,1,2,-1)^{\mathsf T}\}&2\\G&\{e_1,e_2,e_3\}&3\end{array}$$
@途中式
核の基底は同次方程式から、像の基底は列空間から求める。

## (ii)
単射のものを選べ。
@解答
$f_B,f_D$
@途中式
核が $\{0\}$ のものが単射。

## (iii)
全射のものを選べ。
@解答
$f_B,f_G$
@途中式
像の次元が終域の次元と一致するものが全射。

# VI.8 | 標準行列と表現行列
行列 $A,B$ と $\mathbb R^2,\mathbb R^3$ の基底の組を次のように与える。
$$A=\begin{bmatrix}3&1\\5&2\end{bmatrix},\quad((-1,3)^{\mathsf T},(2,-5)^{\mathsf T}),$$
$$B=\begin{bmatrix}1&-2&0\\0&-1&0\\1&2&1\end{bmatrix},\quad((2,0,2)^{\mathsf T},(2,1,1)^{\mathsf T},(2,0,1)^{\mathsf T}).$$
@途中式
各基底を列に並べた行列を次のようにおく。
$$P=\begin{bmatrix}-1&2\\3&-5\end{bmatrix},\quad Q=\begin{bmatrix}2&2&2\\0&1&0\\2&1&1\end{bmatrix}$$

## (i)
与えられた行列が標準行列であるとき、与えられた基底に関する表現行列を求めよ。
@解答
$$P^{-1}AP=\begin{bmatrix}2&5\\1&3\end{bmatrix},\quad Q^{-1}BQ=\begin{bmatrix}3&5&2\\0&-1&0\\-2&-4&-1\end{bmatrix}.$$
@途中式
標準行列を新基底へ移す：$P^{-1}AP,\ Q^{-1}BQ$。

## (ii)
与えられた行列が与えられた基底に関する表現行列であるとき、標準行列を求めよ。
@解答
$$PAP^{-1}=\begin{bmatrix}44&17\\-101&-39\end{bmatrix},\quad QBQ^{-1}=\begin{bmatrix}0&-4&2\\0&-1&0\\-1/2&-4&2\end{bmatrix}.$$
@途中式
新基底の表現行列を標準基底へ戻す：$PAP^{-1},\ QBQ^{-1}$。

# VI.9 | 基底変換行列
$\mathbb R^2,\mathbb R^3$ の標準基底を $\mathcal E_2,\mathcal E_3$ とする。次の基底を考える。
$$\begin{gathered}\mathcal A=((1,1)^{\mathsf T},(5,4)^{\mathsf T}),\\\mathcal B=((-1,0,4)^{\mathsf T},(0,0,-1)^{\mathsf T},(-1,-1,-5)^{\mathsf T}).\end{gathered}$$
基底変換行列の向きは教科書の定義（新しい基底を古い基底で表した列を並べる）を採用する。
@途中式
教科書の基底変換行列は $(\text{新基底})=(\text{旧基底})P$ で定める。

## (i)
次の基底変換行列を求めよ。$P_1$：$\mathcal A$ から $\mathcal E_2$、$P_2$：$\mathcal B$ から $\mathcal E_3$、$P_3$：$\mathcal E_2$ から $\mathcal A$、$P_4$：$\mathcal E_3$ から $\mathcal B$。
@解答
$$\begin{gathered}P_1=\begin{bmatrix}-4&5\\1&-1\end{bmatrix},\quad P_2=\begin{bmatrix}-1&1&0\\-4&9&-1\\0&-1&0\end{bmatrix},\\P_3=\begin{bmatrix}1&5\\1&4\end{bmatrix},\quad P_4=\begin{bmatrix}-1&0&-1\\0&0&-1\\4&-1&-5\end{bmatrix}.\end{gathered}$$

## (ii)
$f:\mathbb R^2\to\mathbb R^3$ の $\mathcal A,\mathcal B$ に関する表現行列が次の $M$ のとき、標準行列を求めよ。
$$M=\begin{bmatrix}5&6\\7&9\\3&4\end{bmatrix}$$
@解答
$$P_4MP_1=\begin{bmatrix}22&-30\\8&-11\\3&-5\end{bmatrix}$$
@途中式
標準座標を $\mathcal A$ 座標にしてから $M$ を作用させ、$\mathcal B$ 座標を標準座標へ戻す。

## (iii)
$\mathcal A,\mathcal E_3$ に関する $f$ の表現行列を求めよ。
@解答
$$P_4M=\begin{bmatrix}-8&-10\\-3&-4\\-2&-5\end{bmatrix}$$

# VI.10 | 対角化
次の行列で定まる実ベクトル空間の線形変換が対角化可能ならば対角化せよ。

## (i)
$$A=\begin{bmatrix}9&2\\-12&-1\end{bmatrix}$$
@解答
$$P=\begin{bmatrix}-1&-1\\2&3\end{bmatrix},\qquad P^{-1}AP=\begin{bmatrix}5&0\\0&3\end{bmatrix}$$
@途中式
固有多項式は $(\lambda-5)(\lambda-3)$。それぞれの固有ベクトル $(-1,2)^{\mathsf T},(-1,3)^{\mathsf T}$ を列に並べる。

## (ii)
$$B=\begin{bmatrix}-5&7&-7\\7&-5&7\\7&-7&9\end{bmatrix}$$
@解答
$$\begin{gathered}P=\begin{bmatrix}-1&1&-1\\0&1&1\\1&0&1\end{bmatrix},\\P^{-1}BP=\operatorname{diag}(2,2,-5)\end{gathered}$$
@途中式
固有多項式は $(\lambda-2)^2(\lambda+5)$。固有値2の固有空間の基底は $\{(-1,0,1)^{\mathsf T},(1,1,0)^{\mathsf T}\}$、固有値 $-5$ の固有空間の基底は $\{(-1,1,1)^{\mathsf T}\}$。

## (iii)
$$C=\begin{bmatrix}0&-3&2\\6&20&-12\\10&32&-19\end{bmatrix}$$
@解答
実数上で対角化できない。
@途中式
固有多項式は $(\lambda-1)(\lambda^2+2)$。固有値は $1,\pm\sqrt2i$。実固有値だけで3本の一次独立な固有ベクトルを得られない。

# VI.11 | 単射と一次独立
$V,W$ をベクトル空間とし、$f:V\to W$ を単射な線形写像とする。$a_1,\dots,a_r\in V$ が一次独立ならば、$f(a_1),\dots,f(a_r)\in W$ も一次独立であることを示せ。
@解答
$\sum_{j=1}^rc_jf(a_j)=0$ とすると、線形性より $f(\sum_jc_ja_j)=0$。単射なら核は零空間なので $\sum_jc_ja_j=0$。もとのベクトルの一次独立性から $c_j=0$ がすべての $j$ で成り立つ。よって像のベクトルの組も一次独立。

# VI.12 | 部分空間の像と逆像
$V,W$ をベクトル空間とし、$f:V\to W$ を線形写像とする。次を示せ。

## (i)
$T$ が $V$ の部分空間ならば $f(T)$ は $W$ の部分空間である。
@解答
$0\in T$ なので $f(0)=0\in f(T)$。$u,v\in f(T)$ を $u=f(x),v=f(y)$（$x,y\in T$）と書く。$T$ の部分空間性から $\alpha x+\beta y\in T$。したがって $\alpha u+\beta v=f(\alpha x+\beta y)\in f(T)$。

## (ii)
$U$ が $W$ の部分空間ならば $f^{-1}(U)$ は $V$ の部分空間である。
@解答
$f(0)=0\in U$ より $0\in f^{-1}(U)$。$x,y\in f^{-1}(U)$ なら $f(x),f(y)\in U$ なので $f(\alpha x+\beta y)=\alpha f(x)+\beta f(y)\in U$。ゆえに $\alpha x+\beta y\in f^{-1}(U)$。
