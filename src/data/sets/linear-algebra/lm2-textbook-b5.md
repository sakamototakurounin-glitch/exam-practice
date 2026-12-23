---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: ベクトル空間
course: 教科書演習B
title: 第V章 ベクトル空間
pdf: 問題 | linear-algebra/lm2-textbook-b.pdf | 1
pdf: 解答 | linear-algebra/lm2-textbook-b.pdf | 5-6
answers: pdf
---

ベクトル空間は有限次元とする。$\mathbb R[x]_n$ は次数 $n$ 以下の実係数多項式の空間、$\langle \cdots\rangle $ は生成する部分空間を表す。

# V.12 | 多項式の部分空間
次の $\mathbb R[x]_3$ の部分集合 $W$ が部分空間であるか、理由をつけて判定せよ。

## (i)
$W=\{f(x)\in\mathbb R[x]_3\mid f(0)=0,\ f(2)=2\}$
@解答
部分空間でない。
@途中式
零多項式は $f(2)=2$ を満たさない。

## (ii)
$W=\{f(x)\in\mathbb R[x]_3\mid f(x)\text{ の }x^2\text{ の係数は }0\}$
@解答
部分空間。
@途中式
$W=\langle 1,x,x^3\rangle $。

## (iii)
$W=\{f(x)\in\mathbb R[x]_3\mid f(x)+2f'(x)=0\}$
@解答
部分空間。
@途中式
零多項式を含み、$f+2f'=0,\ g+2g'=0$ ならば任意の $\alpha,\beta$ について $(\alpha f+\beta g)+2(\alpha f+\beta g)'=0$。
実際、非零多項式では $f$ の最高次項を $2f'$ が打ち消せないため、$W=\{0\}$。

## (iv)
$W=\{f(x)\in\mathbb R[x]_3\mid f(0)\ge0\}$
@解答
部分空間でない。
@途中式
$f(x)=1$ は含まれるが $-f(x)=-1$ は含まれない。

## (v)
$W=\{xf(x)\in\mathbb R[x]_3\mid f(x)\in\mathbb R[x]_2\}$
@解答
部分空間。
@途中式
$W=\langle x,x^2,x^3\rangle $。

# V.13 | 多項式の一次関係と基底
$f_1(x)=1-x,\ f_2(x)=1+x,\ f_3(x)=1+x+x^2,\ f_4(x)=1+x^2\in\mathbb R[x]_2$ とする。
@途中式
基底 $(1,x,x^2)$ に関する各多項式の座標を列に並べると
$$M=\begin{bmatrix}1&1&1&1\\-1&1&1&0\\0&0&1&1\end{bmatrix}.$$

## (i)
$f_1,f_2,f_3,f_4$ の満たす非自明な一次関係式を求めよ。
@解答
$-\frac12f_1+\frac12f_2-f_3+f_4=0$

## (ii)
$\mathbb R[x]_2$ の基底をこの中から選べ。
@解答
$(f_1,f_2,f_3)$（他の適切な選び方も可）
@途中式
最初の3列の行列式は2なので、$(f_1,f_2,f_3)$ は基底である。

## (iii)
(ii) で選んだ基底の一次結合で $g(x)=1-x+x^2$ を表せ。
@解答
$g=f_1-f_2+f_3$

# V.14 | べき零行列と一次独立
$A\ne O$ をべき零行列とする。$A^n=O,\ A^{n-1}\ne O$ を満たす自然数を $n$ とし、$A^{n-1}a\ne0$ となるベクトル $a$ に対し、$a,Aa,\dots,A^{n-1}a$ が一次独立であることを示せ。
@解答
$c_0a+c_1Aa+\cdots+c_{n-1}A^{n-1}a=0$ とする。両辺に $A^{n-1}$ を掛けると $A^n=O$ より $c_0A^{n-1}a=0$。$A^{n-1}a\ne0$ なので $c_0=0$。次に $A^{n-2}$ を掛けると $c_1A^{n-1}a=0$ から $c_1=0$。以下同様に $c_2=\cdots=c_{n-1}=0$。よって一次独立。

# V.15 | 一次独立の判定
$a_1,\dots,a_r$ が一次独立であるとき、次のベクトルの組が一次独立であるか判定せよ。

## (i)
$a_1,a_1+a_2,\dots,a_1+\cdots+a_r$
@解答
一次独立。
@途中式
$b_j=a_1+\cdots+a_j$ とおく。各 $b_j$ を $a_i$ の一次結合で表した係数行列は上三角行列で、対角成分はすべて1。よって行列式は1であり、一次独立である。

## (ii)
$a_1+a_2,a_2+a_3,\dots,a_r+a_1$
@解答
$r$ が奇数なら一次独立、偶数なら一次従属。
@途中式
$b_j=a_j+a_{j+1}$（添字は循環）とおく。$\sum c_jb_j=0$ とすれば、$a_j$ の一次独立性から $c_{j-1}+c_j=0$（$c_0=c_r$）。つまり係数が交互に符号を変える。$r$ が奇数なら $c_j=0$ しかなく一次独立、偶数なら $b_1-b_2+\cdots-b_r=0$ が非自明な関係式なので一次従属。

# V.16 | 零空間の共通部分
$A$ を $m\times n$ 行列、$B$ を $\ell\times n$ 行列とする。次を証明せよ。
$$N(A)\cap N(B)=N\left(\begin{bmatrix}A\\B\end{bmatrix}\right)$$
@解答
任意の $x\in\mathbb R^n$ について
$$\begin{aligned}x\in N(A)\cap N(B)&\iff Ax=0\text{ かつ }Bx=0\\&\iff\begin{bmatrix}A\\B\end{bmatrix}x=0\\&\iff x\in N\left(\begin{bmatrix}A\\B\end{bmatrix}\right).\end{aligned}$$

# V.17 | 行列のベクトル空間
2次実正方行列全体を次のように表す。
$$M_2(\mathbb R)=\left\{\begin{bmatrix}a&b\\c&d\end{bmatrix}\ \middle|\ a,b,c,d\in\mathbb R\right\}$$

## (i)
$M_2(\mathbb R)$ が行列の加法とスカラー倍に関してベクトル空間になることを示せ。
@解答
$\begin{bmatrix}a&b\\c&d\end{bmatrix}\mapsto(a,b,c,d)^{\mathsf T}$ は加法とスカラー倍を保つ一対一対応である。$\mathbb R^4$ のベクトル空間の公理が行列の成分ごとに成り立つため、$M_2(\mathbb R)$ はベクトル空間である。

## (ii)
次の対角行列の集合が $M_2(\mathbb R)$ の部分空間であることを示せ。
$$W=\left\{\begin{bmatrix}a&0\\0&d\end{bmatrix}\ \middle|\ a,d\in\mathbb R\right\}$$
@解答
対角行列は零行列を含み、対角行列の任意の一次結合も対角行列になる。よって部分空間。

## (iii)
$M_2(\mathbb R)$ および $W$ の基底と次元を求めよ。
@解答
$M_2(\mathbb R)$ の基底と次元：
$$\begin{gathered}\left(\begin{bmatrix}1&0\\0&0\end{bmatrix},\begin{bmatrix}0&1\\0&0\end{bmatrix},\begin{bmatrix}0&0\\1&0\end{bmatrix},\begin{bmatrix}0&0\\0&1\end{bmatrix}\right),\\\dim M_2(\mathbb R)=4.\end{gathered}$$
$W$ の基底と次元：
$$\left(\begin{bmatrix}1&0\\0&0\end{bmatrix},\begin{bmatrix}0&0\\0&1\end{bmatrix}\right),\quad\dim W=2.$$

# V.18 | 積の階数
積 $AB$ が定義される行列 $A,B$ について次を証明せよ。

## (i)
$\operatorname{rank}(AB)\le\operatorname{rank}A$。また $B$ が正則ならば等号が成立することを示せ。
@解答
$AB$ の各列は $A$ の列ベクトルの一次結合だから $C(AB)\subset C(A)$。よって $\operatorname{rank}(AB)\le\operatorname{rank}A$。$B$ が正則なら $A=(AB)B^{-1}$ なので逆向きの不等式も成立し、等号が成り立つ。

## (ii)
$\operatorname{rank}(AB)\le\operatorname{rank}B$。また $A$ が正則ならば等号が成立することを示せ。
@解答
$\operatorname{rank}(AB)=\operatorname{rank}(B^{\mathsf T}A^{\mathsf T})\le\operatorname{rank}B^{\mathsf T}=\operatorname{rank}B$。$A$ が正則なら $B=A^{-1}(AB)$ に同じ不等式を適用し、$\operatorname{rank}B\le\operatorname{rank}(AB)$。よって等号。

# V.19 | 直和の条件
$W_1,\dots,W_r$ を $V$ の部分空間とし、$V=W_1+\cdots+W_r$ とする。次の条件が同値であることを示せ。
(i) $V=W_1\oplus\cdots\oplus W_r$（各元の和による表示が一意）
(ii) 任意の $i$ で $W_i\cap(W_1+\cdots+W_{i-1}+W_{i+1}+\cdots+W_r)=\{0\}$
(iii) $\dim V=\dim W_1+\cdots+\dim W_r$
@解答
**(i)⇒(ii)**：$w\in W_i\cap\sum_{j\ne i}W_j$ とする。$w$ は $W_i$ の元として、また他の $W_j$ の元の和として表せる。一意性から $w=0$。

**(ii)⇒(i)**：同じ $v\in V$ が $v=\sum w_i=\sum w_i'$ と表されたとする。すると $w_i-w_i'=-\sum_{j\ne i}(w_j-w_j')\in W_i\cap\sum_{j\ne i}W_j$。ゆえに各 $w_i=w_i'$ となり、表示は一意。

**(i)⇒(iii)**：各 $W_i$ の基底を合わせると、$V$ を生成し、和表示の一意性から一次独立でもある。したがって $V$ の基底になり、次元は各次元の和。

**(iii)⇒(i)**：各 $W_i$ の基底を合わせた組は $V$ を生成する。元の個数が $\dim V$ なので基底となり、表示が一意である。以上より3条件は同値。
