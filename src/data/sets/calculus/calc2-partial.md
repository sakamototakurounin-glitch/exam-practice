---
subject: calculus
category: exercise
kind: 授業演習
unit: 多変数関数の微分
course: 微分積分学2
title: 多変数関数の連続性と偏微分
pdf: 問題 | calculus/calc2-exercises.pdf | 1-3
pdf: 解答 | calculus/calc2-exercises-answers.pdf | 2-4
answers: pdf
important: q5 q8 q9
---

# 大問4 | 2変数関数の連続性 | 10/14 出題 {#q4}
次の関数が $(x,y)=(0,0)$ で連続かどうか調べよ。

## (1)
$$f(x,y)=\begin{cases}\dfrac{x^3+y^3}{x^2+y^2}&(x,y)\ne(0,0),\\0&(x,y)=(0,0).\end{cases}$$
（$x=r\cos\theta,\ y=r\sin\theta$ とおく。）
@解答
原点で連続である。
@途中式
$x=r\cos\theta,\ y=r\sin\theta$ とおくと，
$$\begin{aligned}|f(r\cos\theta,r\sin\theta)|&=\left|\frac{r^3\cos^3\theta+r^3\sin^3\theta}{r^2\cos^2\theta+r^2\sin^2\theta}\right|\\&=|r\cos^3\theta+r\sin^3\theta|\\&\le r|\cos^3\theta|+r|\sin^3\theta|\\&\le2r\longrightarrow0\quad(r\to0).\end{aligned}$$
したがって $\displaystyle\lim_{(x,y)\to(0,0)}f(x,y)=0=f(0,0)$ なので，原点で連続である。

## (2)
$$g(x,y)=\begin{cases}\dfrac{x^2+y^3}{x^2+y^2}&(x,y)\ne(0,0),\\0&(x,y)=(0,0).\end{cases}$$
（$y=mx$ とおく。）
@解答
原点で連続でない。
@途中式
$y=mx\ (m\ne0)$ とおくと，$x\ne0$ のとき，
$$\begin{aligned}g(x,mx)&=\frac{x^2+(mx)^3}{x^2+(mx)^2}=\frac{x^2+m^3x^3}{(1+m^2)x^2}\\&=\frac{1+m^3x}{1+m^2}\longrightarrow\frac1{1+m^2}\quad(x\to0).\end{aligned}$$
この極限は $m$ に依存する（例えば $m=1$ なら $1/2$，$m=2$ なら $1/5$）。したがって $\displaystyle\lim_{(x,y)\to(0,0)}g(x,y)$ は存在しないので，原点で連続でない。

# 大問5 | 偏導関数 | 10/21 出題 {#q5}
次の関数 $f(x,y)$ について，以下の偏導関数を求めよ。
(a) $f_x(x,y),f_y(x,y)$
(b) $f_{xx}(x,y),f_{xy}(x,y),f_{yx}(x,y),f_{yy}(x,y)$

## (1)
$f(x,y)=x^2+3xy+y^2$
@解答
$$\begin{aligned}f_x&=2x+3y,&f_y&=3x+2y,\\f_{xx}&=2,&f_{xy}&=3,\\f_{yx}&=3,&f_{yy}&=2\end{aligned}$$

## (2)
$f(x,y)=\log(x+y^2)$
@解答
$$\begin{aligned}f_x&=\frac1{x+y^2},&f_y&=\frac{2y}{x+y^2},\\f_{xx}&=-\frac1{(x+y^2)^2},&f_{xy}&=-\frac{2y}{(x+y^2)^2},\\f_{yx}&=-\frac{2y}{(x+y^2)^2},&f_{yy}&=\frac{2x-2y^2}{(x+y^2)^2}\end{aligned}$$

# 大問6 | 全微分と接平面 | 10/28 出題 {#q6}
関数 $\displaystyle z=f(x,y)=\frac yx\ (x\ne0)$ について，次の問いに答えよ。

## (1)
全微分 $\dd z$ を求めよ。
@解答
$$\dd z=-\frac y{x^2}\,\dd x+\frac1x\,\dd y$$
@途中式
$f_x=-y/x^2,\ f_y=1/x$ を用いる。

## (2)
$(x,y)=(1,1)$ における接平面の方程式を求めよ。
（$ax+by+cz=d$ の形で答えよ。）
@解答
$x-y+z=1$
@途中式
$f(1,1)=1$ なので，(1) の結果より，
$$z-1=-\frac1{1^2}(x-1)+\frac11(y-1).$$

# 大問7 | マクローリン展開 | 11/4 出題 {#q7}
関数 $f(x,y)=e^{x+y^2}$ について次の問いに答えよ。

## (1)
$f_x(x,y),f_y(x,y)$ を求めよ。
@解答
$f_x=e^{x+y^2},\quad f_y=2ye^{x+y^2}$

## (2)
$f_{xx}(x,y),f_{xy}(x,y),f_{yx}(x,y),f_{yy}(x,y)$ を求めよ。
@解答
$$\begin{aligned}f_{xx}&=e^{x+y^2},&f_{xy}&=2ye^{x+y^2},\\f_{yx}&=2ye^{x+y^2},&f_{yy}&=(2+4y^2)e^{x+y^2}\end{aligned}$$

## (3)
公式を利用して，$f(x,y)$ のマクローリン展開を2次の項まで求めよ。
@解答
$$f(x,y)=1+x+\frac12x^2+y^2+\cdots$$
@途中式
(1)，(2) より，
$$\begin{gathered}f(0,0)=1,\quad f_x(0,0)=1,\quad f_y(0,0)=0,\\f_{xx}(0,0)=1,\quad f_{xy}(0,0)=f_{yx}(0,0)=0,\quad f_{yy}(0,0)=2.\end{gathered}$$
よって，マクローリン展開は
$$\begin{aligned}f(x,y)&=f(0,0)+\frac1{1!}(f_x(0,0)x+f_y(0,0)y)\\&\quad+\frac1{2!}\bigl(f_{xx}(0,0)x^2+2f_{xy}(0,0)xy\\&\qquad\quad+f_{yy}(0,0)y^2\bigr)+\cdots\\&=1+(1\cdot x+0\cdot y)\\&\quad+\tfrac12(1\cdot x^2+2\cdot0\cdot xy+2\cdot y^2)+\cdots.\end{aligned}$$

## （おまけ） {#q7-extra}
3次の項まで求めよ。
@解答
$$f(x,y)=1+x+\frac12x^2+y^2+\frac16x^3+xy^2+\cdots$$
@途中式
3次偏導関数の原点での値は，
$$\begin{gathered}f_{xxx}(0,0)=1,\quad f_{xxy}(0,0)=0,\\f_{xyy}(0,0)=2,\quad f_{yyy}(0,0)=0.\end{gathered}$$
3次の項は $\dfrac1{3!}(x^3+3\cdot2xy^2)=\dfrac{x^3}6+xy^2$。
@解説
別解：1変数の展開 $e^t=1+t+t^2/2+t^3/6+\cdots$ に $t=x+y^2$ を代入し，
$$\begin{aligned}e^{x+y^2}&=1+(x+y^2)+\tfrac12(x+y^2)^2\\&\quad+\tfrac16(x+y^2)^3+\cdots\end{aligned}$$
から合計次数が2以下，または3以下の項だけを残しても同じ結果を得る。

# 大問8 | 極値 | 11/11 出題 {#q8}
関数 $f(x,y)=x^3-y^3-12x+3y$ について，次の問いに答えよ。

## (1)
$f_x(x,y),f_y(x,y)$ を求めよ。（結果のみ）
@解答
$f_x=3x^2-12,\quad f_y=-3y^2+3$

## (2)
$f_{xx}(x,y),f_{xy}(x,y),f_{yx}(x,y),f_{yy}(x,y)$ を求めよ。（結果のみ）
@解答
$f_{xx}=6x,\quad f_{xy}=f_{yx}=0,\quad f_{yy}=-6y$

## (3)
$D(x,y)=f_{xy}(x,y)^2-f_{xx}(x,y)f_{yy}(x,y)$ を求めよ。（結果のみ）
@解答
$D(x,y)=0^2-6x(-6y)=36xy$

## (4)
$f(x,y)$ の停留点 $(x,y)$ をすべて求めよ。（結果のみ）
@解答
$(2,1),\ (2,-1),\ (-2,1),\ (-2,-1)$
@途中式
$f_x=f_y=0$ より $x=\pm2,\ y=\pm1$。

## (5)
(4) で求めた各停留点が，極大点・極小点・鞍点のいずれか判定せよ。
@解答
判定式 $D=f_{xy}^2-f_{xx}f_{yy}$ を用いる。
$$\begin{array}{c|r|r|c}(x,y)&D&f_{xx}&\text{判定}\\\hline(2,1)&72&12&\text{鞍点}\\(2,-1)&-72&12&\text{極小点}\\(-2,1)&-72&-12&\text{極大点}\\(-2,-1)&72&-12&\text{鞍点}\end{array}$$

## (6)
極大値・極小値をすべて求めよ。
@解答
極小値 $f(2,-1)=8+1-24-3=-18$
極大値 $f(-2,1)=-8-1+24+3=18$

# 大問9 | ラグランジュの未定乗数法 | 11/18 出題 {#q9}
制約条件 $g(x,y)=3x^2+y^2-48=0$ のもとでの
$f(x,y)=x-y$ の最大値・最小値を求めたい。
$$L(x,y)=f(x,y)-\lambda g(x,y)$$
とし，次の設問に答えよ。（なお，ラグランジュの未定乗数法を使うための前提条件は確認済み。）

## (1)
$L_x(x,y),L_y(x,y)$ を求めよ。
@解答
$L_x=1-6x\lambda,\quad L_y=-1-2y\lambda$
@途中式
$L(x,y)=x-y-\lambda(3x^2+y^2-48)$ を偏微分する。

## (2)
$L_x(x,y)=0,L_y(x,y)=0$ から $\lambda$ を消去し，$x,y$ の関係式を作れ。
@解答
$y=-3x$
@途中式
$yL_x-3xL_y=0$ を作ると，$\lambda$ が消去でき，$y+3x=0$。

## (3)
(2) で求めた関係式と $g(x,y)=0$ を連立して得られる $(x,y)$ をすべて求めよ。
@解答
$(2,-6),\ (-2,6)$
@途中式
$g(x,y)=0$ に $y=-3x$ を代入すると，
$$3x^2+9x^2-48=0\quad\therefore\quad x=\pm2.$$
$y=-3x$ より $y=\mp6$。

## (4)
$g(x,y)=0$ のもとでの $f(x,y)=x-y$ の最大値・最小値を求めよ。
@解答
最大値 $8$（$(2,-6)$），最小値 $-8$（$(-2,6)$）
@途中式
$f(2,-6)=2-(-6)=8,\quad f(-2,6)=-2-6=-8$。
@解説
制約集合は閉かつ有界な楕円であり，$f$ は連続なので，最大値・最小値は存在する。
