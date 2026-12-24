---
title: 変数変換と広義重積分
summary: ヤコビアンを用いて変数を変換し、非有界な領域での積分を求める
sets: calc2-en13, calc2-en14, calc2-multiple, calc2-past-restored
---
円形の領域における重積分を直交座標で計算すると、積分範囲に平方根が現れ、計算が複雑になる。このような場合には、領域や被積分関数に適した座標を選ぶとよい。

この章では、1変数の置換積分を拡張した、重積分の**変数変換**を扱う。

## ヤコビアン

1変数の置換 $x=x(u)$ では、$\dd x=\frac{\dd x}{\dd u}\dd u$ という長さの倍率が現れた。2変数の変換では、これに代わって**面積の倍率**が現れる。

$x=x(u,v)$、$y=y(u,v)$ とする。$u$ が $\dd u$ だけ変化すると、対応する点は $xy$ 平面上で $(x_u,y_u)\dd u$ だけ移動する。同様に、$v$ が $\dd v$ だけ変化すると $(x_v,y_v)\dd v$ だけ移動する。

したがって、$uv$ 平面上の微小な長方形は、$xy$ 平面上では、これら2つのベクトルが作る平行四辺形に対応する。その面積は行列式で表される。
$$\dd x\,\dd y=\left|\det\begin{bmatrix}x_u&x_v\\y_u&y_v\end{bmatrix}\right|\dd u\,\dd v$$

この行列式を**ヤコビアン**といい、$\frac{\partial(x,y)}{\partial(u,v)}$ と書く。変換が領域 $E$ から $D$ への1対1の対応であるとき、次の変数変換の公式が成り立つ。
$$\iint_Df(x,y)\,\dd x\,\dd y=\iint_Ef(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\dd u\,\dd v$$

面積の倍率は負にならないので、ヤコビアンには**絶対値**を付ける。変数変換では、領域、被積分関数、面積要素の3つをすべて書き換えなければならない。

## 極座標

極座標 $x=r\cos\theta$、$y=r\sin\theta$ のヤコビアンを計算する。
$$\det\begin{bmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{bmatrix}=r(\cos^2\theta+\sin^2\theta)=r$$

よって、面積要素は次のようになる。
$$\dd x\,\dd y=r\,\dd r\,\dd\theta$$

![極座標のマス目。中心から遠いほど大きく、面積は r dr dθ になる](notes/polar-cell.svg)

図の微小領域は、幅 $\dd r$、長さ $r\,\dd\theta$ の長方形で近似できる。原点から遠いほど長さが大きくなることが、因子 $r$ に対応する。

:::例題 円板上の積分
$D:x^2+y^2\le a^2$ とする。$\iint_D(x^2+y^2)\,\dd x\,\dd y$ を求めよ。

**解。** 極座標に変換すると、積分範囲は $0\le r\le a$、$0\le\theta\le2\pi$ となる。
$$\int_0^{2\pi}\!\!\int_0^ar^2\cdot r\,\dd r\,\dd\theta=2\pi\cdot\frac{a^4}4=\frac{\pi a^4}2$$
:::

被積分関数や領域が $x^2+y^2$ を含むときは、極座標が有効である。中心が原点にない円では、$r$ の範囲が $\theta$ に依存することがある。たとえば $x^2+y^2\le x$ は $r^2\le r\cos\theta$ となるから、$-\frac\pi2\le\theta\le\frac\pi2$、$0\le r\le\cos\theta$ と表される。

## 1次変換

領域の境界が $x+y=$ 一定、$x-y=$ 一定のような直線であるときは、それらの1次式を新しい変数とする。

:::例題 傾いた正方形上の積分
$D:|x+y|\le1,\ |x-y|\le1$ とする。$\iint_D(x+y)^2\,\dd x\,\dd y$ を求めよ。

**解。** $u=x+y$、$v=x-y$ とおくと、$x=\frac{u+v}2$、$y=\frac{u-v}2$ である。ヤコビアンは次のようになる。
$$\frac{\partial(x,y)}{\partial(u,v)}=\det\begin{bmatrix}\frac12&\frac12\\[1ex]\frac12&-\frac12\end{bmatrix}=-\frac12$$

よって、面積の倍率は $\frac12$ である。領域は $-1\le u\le1$、$-1\le v\le1$ に対応するから、積分の値は次のとおりである。
$$\frac12\int_{-1}^1u^2\,\dd u\int_{-1}^1\dd v=\frac12\cdot\frac23\cdot2=\frac23$$
:::

$u,v$ が $x,y$ の式で与えられているときは、逆に解かなくても、$\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$ によってヤコビアンを求めることができる。

## 広義重積分

領域が有界でない場合や、被積分関数が有界でない場合には、重積分を極限によって定義する。$D$ に含まれる有界閉領域の増大列 $\{K_n\}$ で、$D$ 全体に広がっていくものをとり、次のように定める。
$$\iint_Df\,\dd x\,\dd y=\lim_{n\to\infty}\iint_{K_n}f\,\dd x\,\dd y$$

$f\ge0$ の場合、この極限は $\{K_n\}$ のとり方によらない。したがって、円板や正方形など、計算に都合のよい列を選んでよい。

:::例題 原点で非有界な関数の積分
$D:0<x^2+y^2\le1$ とする。$\displaystyle\iint_D\frac{\dd x\,\dd y}{(x^2+y^2)^{\alpha/2}}$ が収束する $\alpha$ の範囲と、そのときの値を求めよ。

**解。** $\varepsilon\le r\le1$ の範囲で積分し、$\varepsilon\to0$ とする。
$$\int_0^{2\pi}\!\!\int_\varepsilon^1\frac1{r^\alpha}r\,\dd r\,\dd\theta=2\pi\int_\varepsilon^1r^{1-\alpha}\,\dd r$$

これが収束するのは $1-\alpha>-1$、すなわち $\alpha<2$ のときであり、値は $\frac{2\pi}{2-\alpha}$ である。
:::

1変数の積分 $\int_0^1\frac{\dd x}{x^\alpha}$ が収束する条件は $\alpha<1$ であった。平面では面積要素に因子 $r$ が含まれるため、収束の限界は $\alpha=2$ に変わる。

逆に、円の外側 $x^2+y^2\ge1$ における積分は、$\alpha>2$ のときに限り収束する。

## ガウス積分

広義重積分の重要な応用として、次の積分を求める。
$$I=\int_{-\infty}^\infty e^{-x^2}\,\dd x$$

$e^{-x^2}$ の原始関数は初等関数では表せない。そこで、$I^2$ を平面全体における重積分とみなし、極座標に変換する。
$$\begin{aligned}I^2&=\int_{-\infty}^\infty e^{-x^2}\dd x\int_{-\infty}^\infty e^{-y^2}\dd y=\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,\dd x\,\dd y\\&=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,\dd r\,\dd\theta=2\pi\cdot\frac12=\pi\end{aligned}$$

面積要素の因子 $r$ によって、$re^{-r^2}$ の原始関数 $-\frac12e^{-r^2}$ を用いることができる。$I>0$ であるから、次の結果を得る。
$$\int_{-\infty}^\infty e^{-x^2}\,\dd x=\sqrt\pi$$

さらに $a>0$ として $x$ を $\sqrt a\,x$ に置き換えると、$\int_{-\infty}^\infty e^{-ax^2}\,\dd x=\sqrt{\pi/a}$ となる。この積分は、統計学の正規分布や物理学の多くの場面に現れる。

:::まとめ
- 変数変換では、領域、被積分関数、面積要素の3つを書き換える。
- 面積の倍率はヤコビアンの絶対値であり、極座標では $\dd x\,\dd y=r\,\dd r\,\dd\theta$ となる。
- 広義重積分は、有界閉領域における積分の極限として定義される。
- 平面における $1/r^\alpha$ の積分は、原点の近くでは $\alpha<2$、遠方では $\alpha>2$ のときに収束する。
:::
