---
subject: calculus
category: past
exam: 試験区分不明
course: 微分積分学2
title: 微分積分学2 過去問（復元版）
pdf: 問題 | calculus/calc2-past-restored.pdf | 1
pdf: 解答 | calculus/calc2-past-restored.pdf | 3
pdf: 復元に関する注記 | calculus/calc2-past-restored.pdf | 7
answers: pdf
---

手書きの試験メモに基づく復元（出題年度・原問題番号は不明）。試験の原文を完全に再現したものではない。メモに大問番号がなかったため，内容別に問1～7とした。

数式の判読に基づいて解答を新規作成した。メモからは出題年度，配点，試験時間は確認できないため記載していない。

# 問1 | 収束半径
次のべき級数の収束半径 $R$ をそれぞれ求めよ。
@途中式
各級数の $x^n$ の係数を $a_n$ とする。$r=\lim_{n\to\infty}|a_{n+1}/a_n|$ とすれば，$r>0$ のとき収束半径は $R=1/r$，$r=0$ のときは $R=\infty$ である。

## (1)
$$\sum_{n=0}^{\infty}\frac{x^n}{(n+1)!}$$
@解答
$R=\infty$
@途中式
$$r=\lim_{n\to\infty}\frac{1/(n+2)!}{1/(n+1)!}=\lim_{n\to\infty}\frac1{n+2}=0$$

## (2)
$$\sum_{n=1}^{\infty}\frac{2^n}{2n}x^n$$
@解答
$R=\dfrac12$
@途中式
$$r=\lim_{n\to\infty}\frac{2^{n+1}}{2(n+1)}\frac{2n}{2^n}=\lim_{n\to\infty}\frac{2n}{n+1}=2$$

## (3)
$$\sum_{n=1}^{\infty}\frac{x^n}{3^n+5^n}$$
@解答
$R=5$
@途中式
$$r=\lim_{n\to\infty}\frac{3^n+5^n}{3^{n+1}+5^{n+1}}=\lim_{n\to\infty}\frac{(3/5)^n+1}{3(3/5)^n+5}=\frac15$$

# 問2 | 級数の収束判定
次の級数が収束するか発散するかを判定せよ。

## (1)
$$\sum_{n=1}^{\infty}\left(1+\frac1n\right)^{-n^2}$$
@注記
資料の注：メモでは総和の下端が $n=0$ だが，$1/n$ は $n=0$ で定義されないため $n=1$ に訂正した。
@解答
収束する。
@途中式
$a_n=(1+1/n)^{-n^2}$ とおく。root test より，
$$\lim_{n\to\infty}\sqrt[n]{a_n}=\lim_{n\to\infty}\left(1+\frac1n\right)^{-n}=\frac1e<1.$$

## (2)
$$\sum_{n=0}^{\infty}\frac{(2n)!}{2^n(n!)^2}$$
@解答
発散する。
@途中式
$a_n=(2n)!/[2^n(n!)^2]$ とおく。ratio test より，
$$\begin{aligned}\lim_{n\to\infty}\frac{a_{n+1}}{a_n}&=\lim_{n\to\infty}\frac{(2n+2)(2n+1)}{2(n+1)^2}\\&=\lim_{n\to\infty}\frac{2n+1}{n+1}=2>1.\end{aligned}$$

# 問3 | 偏微分
次の各関数について，1階偏導関数 $f_x(x,y),\ f_y(x,y)$ を求めよ。

## (1)
$f(x,y)=x^4+xy^3+2y^4$
@解答
$$\begin{aligned}f_x(x,y)&=4x^3+y^3,\\f_y(x,y)&=3xy^2+8y^3.\end{aligned}$$

## (2)
$f(x,y)=\dfrac{y}{x^2+y}\quad(x^2+y\ne0)$
@注記
資料の注：分母は $x^2+y$ と読み取り，定義域の条件を補った。
@解答
$$\begin{aligned}f_x(x,y)&=-\frac{2xy}{(x^2+y)^2},\\f_y(x,y)&=\frac{x^2}{(x^2+y)^2}.\end{aligned}$$
@途中式
商の微分法より，
$$f_y(x,y)=\frac{(x^2+y)-y}{(x^2+y)^2}=\frac{x^2}{(x^2+y)^2}.$$

# 問4 | 極値と鞍点
関数
$$f(x,y)=x^4-4xy+\frac12y^2$$
について，次の問いに答えよ。

## (1)
1階偏導関数 $f_x,f_y$ および2階偏導関数 $f_{xx},f_{xy},f_{yx},f_{yy}$ を求めよ。
@解答
$$\begin{aligned}f_x(x,y)&=4x^3-4y,&f_y(x,y)&=-4x+y,\\f_{xx}(x,y)&=12x^2,&f_{xy}(x,y)&=-4,\\f_{yx}(x,y)&=-4,&f_{yy}(x,y)&=1.\end{aligned}$$

## (2)
$D(x,y)=\{f_{xy}(x,y)\}^2-f_{xx}(x,y)f_{yy}(x,y)$ を求めよ。
@解答
$D(x,y)=16-12x^2$
@途中式
$$D(x,y)=(-4)^2-12x^2\cdot1=16-12x^2$$

## (3)
$f_x(x,y)=0,\ f_y(x,y)=0$ を同時に満たす点 $(x,y)$ をすべて求めよ。
@注記
資料の注：メモの $f_y(x,y)$ の後に $=0$ を補い，停留点の条件とした。
@解答
$(x,y)=(0,0),\ (2,8),\ (-2,-8)$
@途中式
$$\begin{cases}4x^3-4y=0,\\-4x+y=0\end{cases}\iff\begin{cases}y=x^3,\\y=4x.\end{cases}$$
よって $x^3-4x=x(x-2)(x+2)=0$。したがって，停留点は上の3点である。

## (4)
(3) で求めた各点が極大点・極小点・鞍点のいずれであるか判定せよ。
@解答
判定式 $D=f_{xy}^2-f_{xx}f_{yy}$ の符号と $f_{xx}$ の符号より，
$$\begin{array}{c|r|r|c}(x,y)&D(x,y)&f_{xx}(x,y)&\text{判定}\\\hline(0,0)&16&0&\text{鞍点}\\(2,8)&-32&48&\text{極小点}\\(-2,-8)&-32&48&\text{極小点}\end{array}$$

## (5)
極大値・極小値が存在すれば，その値をすべて求めよ。
@解答
極大点はないので，極大値は存在しない。極小値は $-16$（2点でとる）。
@途中式
$$\begin{aligned}f(2,8)&=16-64+32=-16,\\f(-2,-8)&=16-64+32=-16.\end{aligned}$$
@解説
（補足）$f(x,y)=(x^2-4)^2+\frac12(y-4x)^2-16$ なので，この極小値は最小値でもある。

# 問5 | 重積分
以下の重積分の値を求めよ。

## (1)
$$J=\left[0,\frac\pi2\right]\times\left[0,\sqrt{\frac\pi2}\right],$$
$$\iint_Jy\cos(x+y^2)\,\dd x\,\dd y.$$
@解答
$0$
@途中式
累次積分に直し，まず $x$ について積分する。
$$\begin{aligned}&\iint_Jy\cos(x+y^2)\,\dd x\,\dd y\\&=\int_0^{\sqrt{\pi/2}}\left(\int_0^{\pi/2}y\cos(x+y^2)\,\dd x\right)\dd y\\&=\int_0^{\sqrt{\pi/2}}y\left[\sin(x+y^2)\right]_0^{\pi/2}\dd y\\&=\int_0^{\sqrt{\pi/2}}y(\cos y^2-\sin y^2)\,\dd y\\&=\frac12\left[\sin y^2+\cos y^2\right]_0^{\sqrt{\pi/2}}=0.\end{aligned}$$

## (2)
$$A=\{(x,y)\mid y^2\le x\le y\},$$
$$\iint_A\frac1{1+y^2}\,\dd x\,\dd y.$$
@解答
$\dfrac12\log2-1+\dfrac\pi4$
@途中式
$y^2\le y$ より $0\le y\le1$。領域 $A$ は横線領域
$$A=\{(x,y)\mid0\le y\le1,\ y^2\le x\le y\}$$
と表せる。したがって，
$$\begin{aligned}&\iint_A\frac1{1+y^2}\,\dd x\,\dd y\\&=\int_0^1\left(\int_{y^2}^y\frac1{1+y^2}\,\dd x\right)\dd y\\&=\int_0^1\frac{y-y^2}{1+y^2}\,\dd y\\&=\int_0^1\left(\frac y{1+y^2}-1+\frac1{1+y^2}\right)\dd y\\&=\left[\frac12\log(1+y^2)-y+\arctan y\right]_0^1\\&=\frac12\log2-1+\frac\pi4.\end{aligned}$$

# 問6 | 広義重積分
$$I=\iint_D\frac{e^{-\sqrt{x^2+y^2}}}{\sqrt{x^2+y^2}}\,\dd x\,\dd y,$$
$$D=\{(x,y)\mid x^2+y^2\ge1,\ y\ge0\}$$
を求めたい。次の問いに答えよ。
@注記
資料の注：メモには領域の点が $(x,y,z)$ と書かれているが，2変数の重積分なので $(x,y)$ に訂正した。分母の根号内で $x$ の指数が不鮮明な箇所は，極座標への変換指定と領域との整合性から $x^2+y^2$ と復元した。もし $x^3+y^2$ と読む場合には，指定領域で負になる箇所があり，実数の積分問題としては成立しない。

## (1)
極座標変換 $x=r\cos\theta,\ y=r\sin\theta$ におけるヤコビアン
$$J=\frac{\partial(x,y)}{\partial(r,\theta)}$$
を求めよ。
@解答
$J=r$
@途中式
$x=r\cos\theta,\ y=r\sin\theta$ より，
$$\begin{aligned}J&=\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}\\&=r\cos^2\theta+r\sin^2\theta=r.\end{aligned}$$

## (2)
$(x,y)\in D\iff(r,\theta)\in D'$ となる領域 $D'$ を極座標で表せ。
@解答
$$D'=\{(r,\theta)\mid1\le r<\infty,\ 0\le\theta\le\pi\}$$
@途中式
$x^2+y^2=r^2\ge1$ かつ $y=r\sin\theta\ge0$ だから，上の領域になる。

## (3)
広義重積分 $I$ の値を求めよ。
@解答
$I=\dfrac\pi e$
@途中式
$\sqrt{x^2+y^2}=r$，$\dd x\dd y=|J|\dd r\dd\theta=r\dd r\dd\theta$。したがって，
$$\begin{aligned}I&=\iint_{D'}\frac{e^{-r}}r\,r\,\dd r\,\dd\theta\\&=\int_0^\pi\left(\int_1^\infty e^{-r}\,\dd r\right)\dd\theta\\&=\int_0^\pi\left[-e^{-r}\right]_1^\infty\dd\theta=\int_0^\pi\frac1e\,\dd\theta=\frac\pi e.\end{aligned}$$

# 問7 | 積分と微分の順序交換
次の広義積分
$$I=\int_0^\infty\frac{\log(1+x^2)}{1+x^2}\,\dd x$$
の値を求めたい。そのために，補助関数
$$F(a)=\int_0^\infty\frac{\log(1+a^2x^2)}{1+x^2}\,\dd x\qquad(a\ge0)$$
を定める。次の問いに答え，空欄 A～D を埋めよ。
@注記
資料の注：補助関数 $F(a)$ の定義に欠けていた積分記号と上下端を補った。空欄 A～D はメモの流れに沿って整えた。

## (1)
$F(0)$ の値を求めよ。
@解答
$F(0)=0$
@途中式
$$F(0)=\int_0^\infty\frac{\log1}{1+x^2}\,\dd x=0$$

## (2)
$a>0$ に対し，積分と微分の順序を交換して
$$F'(a)=\int_0^\infty\boxed{\quad\text{A}\quad}\,\dd x$$
と表すとき，空欄 A に当てはまる式を求めよ。
@解答
$$\text{A}=\frac{2ax^2}{(1+a^2x^2)(1+x^2)}$$
@途中式
$a>0$ で積分と微分の順序を交換すると，
$$\begin{aligned}F'(a)&=\int_0^\infty\frac\partial{\partial a}\left(\frac{\log(1+a^2x^2)}{1+x^2}\right)\dd x\\&=\int_0^\infty\frac{2ax^2}{(1+a^2x^2)(1+x^2)}\,\dd x.\end{aligned}$$

## (3)
A を部分分数分解して積分し，$F'(a)=\boxed{\quad\text{B}\quad}$ を求めよ。
@解答
$\text{B}=\dfrac\pi{1+a}\quad(a>0)$
@途中式
$a>0,\ a\ne1$ のとき，部分分数分解により
$$\begin{aligned}&\frac{2ax^2}{(1+a^2x^2)(1+x^2)}\\&=\frac{2a}{a^2-1}\left(\frac1{1+x^2}-\frac1{1+a^2x^2}\right).\end{aligned}$$
よって，
$$\begin{aligned}F'(a)&=\frac{2a}{a^2-1}\left(\int_0^\infty\frac1{1+x^2}\,\dd x\right.\\&\qquad\left.-\int_0^\infty\frac1{1+a^2x^2}\,\dd x\right)\\&=\frac{2a}{a^2-1}\left(\frac\pi2-\frac\pi{2a}\right)=\frac\pi{a+1}.\end{aligned}$$
$a=1$ の場合も $x=\tan t$ と置換すれば，
$$\begin{aligned}F'(1)&=\int_0^\infty\frac{2x^2}{(1+x^2)^2}\,\dd x\\&=2\int_0^{\pi/2}\sin^2t\,\dd t=\frac\pi2.\end{aligned}$$
@解説
資料の注：部分分数分解で $a=1$ は別扱いとし，$a=0$ での連続性も補足した。

## (4)
$F(0)$ の値を用いると $F(a)=\boxed{\quad\text{C}\quad}$ であり，求める積分は $I=F(1)=\boxed{\quad\text{D}\quad}$ となる。C，D を求めよ。
@解答
$\text{C}=\pi\log(1+a)$
$I=F(1)=\text{D}=\pi\log2$
@途中式
$F'(a)$ を積分して $F(a)=\pi\log(1+a)+K$ となる。$F$ は $a=0$ で連続であり，$F(0)=0$ より $K=0$。
@解説
**補足：順序交換の根拠**
$a$ を $0<\delta\le a\le M$ に制限すると，
$$0\le\frac{2ax^2}{(1+a^2x^2)(1+x^2)}\le\frac2{\delta(1+x^2)}.$$
右辺の広義積分が収束するため，微分した関数の積分はこの区間で一様収束する。また，$0\le a\le M$ に対し元の被積分関数は $\log(1+M^2x^2)/(1+x^2)$ 以下で，その広義積分は収束する。したがって元の積分も一様収束し，$F$ は $a=0$ で連続である。
