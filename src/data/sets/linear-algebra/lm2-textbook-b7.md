---
subject: linear-algebra
category: exercise
kind: 授業演習
unit: 内積空間
course: 教科書演習B
title: 第VII章 内積空間
pdf: 問題 | linear-algebra/lm2-textbook-b.pdf | 3-4
pdf: 解答 | linear-algebra/lm2-textbook-b.pdf | 9-12
answers: pdf
important: q2
---

ベクトル空間は有限次元とする。$\mathbb R[x]_n$ は次数 $n$ 以下の実係数多項式の空間、$\langle \cdots\rangle $ は生成する部分空間を表す。

# VII.8 | 2次曲線の標準形
次の2次曲線の標準形を求めよ。
@途中式
二次の部分を固有ベクトルで直交変換し、一次の部分を平行移動で整理する。

## (i)
$52x^2+73y^2+72xy-160x-130y+100=0$
@解答
$4X^2+Y^2-1=0$（楕円）
@途中式
二次形式の行列は $\begin{bmatrix}52&36\\36&73\end{bmatrix}$。固有値は $100,25$。中心は $(7/5,1/5)$ である。
$$\begin{gathered}u=x-\frac75,\ v=y-\frac15,\\X=\frac{3u+4v}5,\ Y=\frac{-4u+3v}5.\end{gathered}$$
代入すると $100X^2+25Y^2-25=0$。

## (ii)
$161x^2-161y^2-480xy+816x+1530y-2890=0$
@解答
$X^2-Y^2+1=0$（双曲線）
@途中式
二次形式の行列は $\begin{bmatrix}161&-240\\-240&-161\end{bmatrix}$。固有値は $\pm289$。中心は $(24/17,45/17)$。
$$\begin{gathered}u=x-\frac{24}{17},\ v=y-\frac{45}{17},\\X=\frac{8u+15v}{17},\ Y=\frac{15u-8v}{17}.\end{gathered}$$
すると $-289X^2+289Y^2-289=0$。

## (iii)
$25x^2+144y^2-120xy+26x+377y+338=0$
@解答
$X+Y^2+1=0$（放物線）
さらに $X'=X+1$ とすれば $X'+Y^2=0$。
@途中式
二次形式の行列は $\begin{bmatrix}25&-60\\-60&144\end{bmatrix}$。固有値 $0,169$。
$u=(12x+5y)/13,\ v=(-5x+12y)/13$ とすると、$169v^2+169u+338v+338=0$。$X=u,\ Y=v+1$ とおく。

# VII.9 | 多項式の正規直交基底
$\mathbb R[x]_3$ の基底 $(1,x,x^2,x^3)$ から、内積 $\displaystyle(f,g)=\int_{-1}^1f(x)g(x)\,dx$ に関する正規直交基底をグラム・シュミットの直交化法で構成せよ。
@解答
$$\left(\frac1{\sqrt2},\ \frac{\sqrt6}2x,\ \frac{3\sqrt{10}}4\left(x^2-\frac13\right),\ \frac{5\sqrt{14}}4\left(x^3-\frac35x\right)\right)$$
@途中式
内積 $\int_{-1}^1f(x)g(x)\,dx$ では奇関数と偶関数は直交する。グラム・シュミット法で
$$u_0=1,\quad u_1=x,\quad u_2=x^2-\frac13,\quad u_3=x^3-\frac35x.$$
ノルムの二乗は順に $2,\ 2/3,\ 8/45,\ 8/175$ なので、上の正規直交基底を得る。

# VII.10 | 行列式 −1 の直交行列
$A$ は行列式が $-1$ の2次直交行列とする。

## (i)
$A=\begin{bmatrix}\cos\theta&\sin\theta\\\sin\theta&-\cos\theta\end{bmatrix}$ と書けることを示せ。ただし $0\le\theta<2\pi$ とする。
@解答
第1列は長さ1なので $(\cos\theta,\sin\theta)^{\mathsf T}$ と書ける。これに直交する単位ベクトルは $\pm(-\sin\theta,\cos\theta)^{\mathsf T}$。行列式が $-1$ になるものを選べば第2列は $(\sin\theta,-\cos\theta)^{\mathsf T}$。

## (ii)
$A$ の固有値・固有ベクトルを求めよ。
@解答
固有値は $1,-1$。固有空間は、すべての $\theta$ に対して
$$V_1=\left\langle\begin{bmatrix}\cos(\theta/2)\\\sin(\theta/2)\end{bmatrix}\right\rangle,\quad V_{-1}=\left\langle\begin{bmatrix}-\sin(\theta/2)\\\cos(\theta/2)\end{bmatrix}\right\rangle.$$
@途中式
半角の公式を使う。

## (iii)
$A$ の線形変換は、方向角 $\varphi$ の原点を通る直線（非鉛直なら $y=(\tan\varphi)x$）に関する折り返しとなる。$\varphi$ を $\theta$ で表せ。
@解答
$\varphi=\theta/2\pmod\pi$
@途中式
$V_1$ 方向を固定し $V_{-1}$ 方向を反転させるので、固定する直線の方向角になる。

# VII.11 | 折り返しの合成と回転
$\ell,m$ を原点を通る $xy$ 平面内の2直線とする。$\ell$ に関する折り返しと $m$ に関する折り返しの合成が原点まわりの回転になることを示せ。逆に、原点まわりの回転は、原点を通り $x$ 軸に関して対称な2直線に関する折り返しの合成になることを示せ。
@解答
方向角 $\alpha$ の直線に関する折り返しの行列は
$$S(\alpha)=\begin{bmatrix}\cos2\alpha&\sin2\alpha\\\sin2\alpha&-\cos2\alpha\end{bmatrix}.$$
方向角 $\alpha$ の直線で折り返した後、方向角 $\beta$ の直線で折り返すと
$$\begin{aligned}S(\beta)S(\alpha)&=\begin{bmatrix}\cos2(\beta-\alpha)&-\sin2(\beta-\alpha)\\\sin2(\beta-\alpha)&\cos2(\beta-\alpha)\end{bmatrix}\\&=R(2(\beta-\alpha)).\end{aligned}$$
逆に任意の回転角 $\gamma$ に対して $\alpha=-\gamma/4,\ \beta=\gamma/4$ とすれば、2直線は $x$ 軸に関して対称であり、合成は $R(\gamma)$ となる。
@解説
先に作用する変換が積の右側である。

# VII.12 | 直交補空間の直交補空間
内積空間 $V$ の部分空間 $W$ について $(W^\perp)^\perp=W$ を示せ。
@解答
$w\in W$ は $W^\perp$ の任意の元と直交するので $W\subset(W^\perp)^\perp$。
逆に $v\in(W^\perp)^\perp$ を $v=w+u$（$w\in W,\ u\in W^\perp$）と直交分解する。$0=(v,u)=(w,u)+(u,u)=\|u\|^2$ より $u=0$。したがって $v=w\in W$。

# VII.13 | 包含関係と直交補空間
$W_1,W_2$ を内積空間 $V$ の部分空間とする。$W_1\subset W_2\iff W_1^\perp\supset W_2^\perp$ を示せ。
@解答
$W_1\subset W_2$ なら、$W_2$ のすべての元と直交するベクトルは $W_1$ のすべての元とも直交する。したがって $W_2^\perp\subset W_1^\perp$。
逆にこの包含関係が成り立てば、同じ議論とVII.12より $W_1=(W_1^\perp)^\perp\subset(W_2^\perp)^\perp=W_2$。

# VII.14 | 鏡映変換
$V$ を実内積空間とし、$a\in V,\ a\ne0$ とする。線形変換 $f:x\mapsto x-\dfrac{2(x,a)}{(a,a)}a$ を考える。

## (i)
$f$ が直交変換であることを示せ。
@解答
任意の $x\in V$ を $x=u+ta$（$u\perp a$）と直交分解すると、$t=(x,a)/(a,a)$ なので $f(x)=u-ta$。したがって $a$ 方向を反転させるだけであり、$x=u+ta,\ y=v+sa$ と書けば、
$$\begin{aligned}(f(x),f(y))&=(u-ta,v-sa)\\&=(u,v)+ts(a,a)=(x,y).\end{aligned}$$
ゆえに直交変換である。

## (ii)
$f$ の固有値、固有空間を求めよ。
@解答
$V_{-1}=\langle a\rangle ,\ V_1=\langle a\rangle ^\perp$
@途中式
$a\ne0$ なので $-1$ は必ず固有値。$+1$ は直交補空間が非零（$\dim V\ge2$）のとき固有値である。

# VII.15 | エルミート行列と正規行列
次の命題を証明せよ。ただし $A^*$ は随伴行列とする。

## (i)
$H$ がエルミート行列ならば $iH$ は歪エルミート行列である。
@解答
$(iH)^*=\bar iH^*=-iH=-(iH)$。

## (ii)
$A$ を正規行列とするとき、$H_1=\frac12(A+A^*)$ はエルミート行列、$H_2=\frac12(A-A^*)$ は歪エルミート行列であり、$A=H_1+H_2$ および $H_1H_2=H_2H_1$ が成立する。
@解答
$H_1^*=H_1,\ H_2^*=-H_2$、また $H_1+H_2=A$ は定義から直ちに分かる。$A$ が正規なので $AA^*=A^*A$。展開すると
$$H_1H_2-H_2H_1=\frac12(A^*A-AA^*)=0.$$

## (iii)
$H_1$ がエルミート行列、$H_2$ が歪エルミート行列で、$H_1H_2=H_2H_1$ が成立するならば、$A=H_1+H_2$ は正規行列である。
@解答
$A^*=H_1-H_2$ より、可換性を利用すると
$$\begin{aligned}AA^*&=(H_1+H_2)(H_1-H_2)=H_1^2-H_2^2\\&=(H_1-H_2)(H_1+H_2)=A^*A.\end{aligned}$$
したがって $A$ は正規行列。

# VII.16 | 四元数の行列表示
次の実ベクトル空間を考える。
$$\begin{gathered}\mathbb H=\langle E,I,J,K\rangle _{\mathbb R},\\E=\begin{bmatrix}1&0\\0&1\end{bmatrix},\ I=\begin{bmatrix}i&0\\0&-i\end{bmatrix},\ J=\begin{bmatrix}0&1\\-1&0\end{bmatrix},\ K=\begin{bmatrix}0&i\\i&0\end{bmatrix}.\end{gathered}$$

## (i)
$\mathbb H$ の実ベクトル空間としての次元が4であることを示せ。
@解答
実数 $a,b,c,d$ に対し
$$aE+bI+cJ+dK=\begin{bmatrix}a+bi&c+di\\-c+di&a-bi\end{bmatrix}.$$
これが零行列になるのは $a=b=c=d=0$ のときのみ。ゆえに $E,I,J,K$ は一次独立で $\dim_{\mathbb R}\mathbb H=4$。

## (ii)
$A,B\in\{E,I,J,K\}$ に対して積 $AB$ を計算し、$AB\in\mathbb H$ を示せ。
@解答
行列積を計算すると以下の表を得る（行の元を左、列の元を右に掛ける）。
$$\begin{array}{c|rrrr}&E&I&J&K\\\hline E&E&I&J&K\\I&I&-E&K&-J\\J&J&-K&-E&I\\K&K&J&-I&-E\end{array}$$
すべて $\mathbb H$ の元なので、分配法則から任意の2元の積も $\mathbb H$ に属する。

## (iii)
$\mathbb H$ の零でない元が逆行列をもつことを示し、その逆行列を求めよ。
@解答
$A=aE+bI+cJ+dK$ ならば $\det A=a^2+b^2+c^2+d^2$。$A\ne O$ なら正であり逆行列をもつ。
$$A^{-1}=\frac{aE-bI-cJ-dK}{a^2+b^2+c^2+d^2}$$

## (iv)
$\mathbb H$ の部分空間 $\langle E,I\rangle _{\mathbb R}$ は、複素数 $a+bi$ を $aE+bI$ に対応させることで1次元の複素ベクトル空間になることを示せ。
@解答
$aE+bI\leftrightarrow a+bi$ によって $\langle E,I\rangle _{\mathbb R}$ と $\mathbb C$ を対応させ、複素スカラー倍を移す。このとき $E$ が複素基底である。通常の $M_2(\mathbb C)$ のスカラー倍に関する部分空間、という意味ではない。

## (v)
行列式が1の2次ユニタリ行列をユニタリ行列によって対角化すると、$\langle E,I\rangle _{\mathbb R}$ に含まれることを示せ。
@解答
ユニタリ行列は正規行列なのでユニタリ対角化できる。固有値 $\lambda_1,\lambda_2$ は絶対値1であり、$\lambda_1\lambda_2=1$ より $\lambda_2=\overline{\lambda_1}$。$\lambda_1=a+bi$ とすれば対角化後の行列は $\operatorname{diag}(a+bi,a-bi)=aE+bI$ である。

## (vi)
$\mathbb H$ の部分空間 $\langle E,J\rangle _{\mathbb R}$ の元で行列式が1のものは直交行列であることを示せ。
@解答
$A=aE+cJ=\begin{bmatrix}a&c\\-c&a\end{bmatrix}$ とすると $\det A=a^2+c^2=1$。したがって $A^{\mathsf T}A=(a^2+c^2)E=E$ であり直交行列。

# VII.17 | 行列式1のユニタリ行列
$U=\begin{bmatrix}a&b\\c&d\end{bmatrix}\in M_2(\mathbb C)$ を行列式1のユニタリ行列とする。

## (i)
$a=x_1+ix_2,\ b=x_3+ix_4$ と書くとき（$x_j\in\mathbb R$）、$x_1^2+x_2^2+x_3^2+x_4^2=1$ を示せ。
@解答
$\det U=1$ より $U^{-1}=\begin{bmatrix}d&-b\\-c&a\end{bmatrix}$。これが $U^*$ に等しいので $d=\bar a,\ c=-\bar b$。
$$\begin{gathered}U=\begin{bmatrix}a&b\\-\bar b&\bar a\end{bmatrix},\\1=\det U=|a|^2+|b|^2=x_1^2+x_2^2+x_3^2+x_4^2.\end{gathered}$$

## (ii)
次の条件が同値であることを示せ。
(a) $x_1=0$　(b) $\operatorname{tr}U=0$　(c) $U$ の固有値は $\pm i$　(d) $U^2=-E$
@解答
$\operatorname{tr}U=2x_1$ なので (a)⇔(b)。固有多項式は $\lambda^2-(\operatorname{tr}U)\lambda+1$ なので (b)⇔(c)。
ケーリー・ハミルトンの定理より $U^2-(\operatorname{tr}U)U+E=O$。よって $\operatorname{tr}U=0$ なら $U^2=-E$、逆も $U$ が正則なので成立する。したがって (b)⇔(d)。

## (iii)
(ii) の条件を満たす行列の集合を $S=\{A\mid A^*A=E,\ \det A=1,\ \operatorname{tr}A=0\}$ とし、$V=\{A\in M_2(\mathbb C)\mid A^*=-A,\ \operatorname{tr}A=0\}$ とする。

### (a)
$S$ の元は歪エルミート行列であることを示せ。
@解答
$A\in S$ はユニタリかつ $A^2=-E$ なので $A^*=A^{-1}=-A$。

### (b)
$V$ は基底 $\mathcal B=(I,J,K)$ をもつ実ベクトル空間であることを示せ。さらに $S$ は $V$ の単位球面であることを示せ（$I,J,K$ を正規直交基底とする内積）。
@解答
歪エルミートかつトレース0の行列はちょうど
$$\begin{aligned}A&=\begin{bmatrix}ix_2&x_3+ix_4\\-x_3+ix_4&-ix_2\end{bmatrix}\\&=x_2I+x_3J+x_4K\quad(x_2,x_3,x_4\in\mathbb R).\end{aligned}$$
$I,J,K$ は一次独立なので $V=\langle I,J,K\rangle _{\mathbb R}$ は3次元。$S$ はこのうち $x_2^2+x_3^2+x_4^2=1$ を満たす元の集合であり、単位球面である。

### (c)
行列式1のユニタリ行列 $U$ に対して $f_U(A)=UAU^*$ とおくと、$f_U(S)\subset S$ であり、$f_U:V\to V$ が実線形変換となることを示せ。
@解答
$f_U(A)=UAU^*$ は $(UAU^*)^*=UA^*U^*$ および $\operatorname{tr}(UAU^*)=\operatorname{tr}A$ から $V$ を保つ。また実スカラー倍・加法を保つ。$A\in S$ なら $UAU^*$ もユニタリで、行列式1・トレース0を保つので $S$ に属する。

### (d)
$f_U$ の基底 $\mathcal B$ に関する表現行列 $C$ を求め、$C$ が直交行列で $\det C=1$ であることを示せ。
@解答
$C=[c_1\ c_2\ c_3]$ の各列は
$$\begin{gathered}c_1=\begin{bmatrix}x_1^2+x_2^2-x_3^2-x_4^2\\2x_1x_4+2x_2x_3\\-2x_1x_3+2x_2x_4\end{bmatrix},\\c_2=\begin{bmatrix}-2x_1x_4+2x_2x_3\\x_1^2-x_2^2+x_3^2-x_4^2\\2x_1x_2+2x_3x_4\end{bmatrix},\\c_3=\begin{bmatrix}2x_1x_3+2x_2x_4\\-2x_1x_2+2x_3x_4\\x_1^2-x_2^2-x_3^2+x_4^2\end{bmatrix}.\end{gathered}$$
@途中式
$U=x_1E+x_2I+x_3J+x_4K$ と書く。VII.16(ii) の積の表から $UIU^*,UJU^*,UKU^*$ を求め、それぞれの $I,J,K$ の係数を列に並べる。
直接計算で $C^{\mathsf T}C=(x_1^2+x_2^2+x_3^2+x_4^2)^2E_3=E_3$。さらに行列式を展開すると $\det C=(x_1^2+x_2^2+x_3^2+x_4^2)^3=1$ となる。

# VII.18 | 固有空間の直交分解
$f$ を複素内積空間 $V$ の線形変換とし、$\alpha_1,\dots,\alpha_r$ を相異なる固有値とする。次を満たす線形変換 $\varphi_i$ が存在すると仮定する。
$$\begin{gathered}\varphi_i\circ\varphi_j=\delta_{ij}\varphi_i,\qquad\varphi_i=\varphi_i^*,\\\mathrm{id}_V=\sum_{i=1}^r\varphi_i,\qquad f=\sum_{i=1}^r\alpha_i\varphi_i.\end{gathered}$$
このとき $V$ が固有空間の直交分解 $V=V_{\alpha_1}\oplus\cdots\oplus V_{\alpha_r}$ をもつことを示せ。
@解答
$V_i=V_{\alpha_i}$ とおく。任意の $x\in V$ について
$$f(\varphi_ix)=\sum_j\alpha_j\varphi_j\varphi_ix=\alpha_i\varphi_ix$$
なので $\operatorname{Im}\varphi_i\subset V_i$。
逆に $x\in V_i$ ならば $f(x)=\alpha_ix$ であり、両辺に $\varphi_j$ を作用させると $(\alpha_j-\alpha_i)\varphi_jx=0$。固有値が相異なるので $j\ne i$ なら $\varphi_jx=0$。ゆえに $x=\sum_j\varphi_jx=\varphi_ix\in\operatorname{Im}\varphi_i$。したがって $V_i=\operatorname{Im}\varphi_i$。

任意の $x\in V$ は $x=\sum_j\varphi_jx$ と分解される。また $i\ne j$ に対して
$$(\varphi_ix,\varphi_jy)=(x,\varphi_i^*\varphi_jy)=(x,\varphi_i\varphi_jy)=0.$$
ゆえに各固有空間は互いに直交する。直交する空間の和は直和であるから $V=V_{\alpha_1}\oplus\cdots\oplus V_{\alpha_r}$。
