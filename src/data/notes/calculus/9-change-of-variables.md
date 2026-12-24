---
title: 変数変換と広義重積分
summary: マス目の形を変えて積分し、無限に広がる領域にも挑む
sets: calc2-en13, calc2-en14, calc2-multiple, calc2-past-restored
---
丸い領域を、縦と横のマス目で切るのは面倒です。円には円に合ったマス目を使いたくなります。1変数の置換積分にあたるこの方法が、重積分の**変数変換**です。

## マス目の面積が変わる

1変数で $x=x(u)$ と置換すると、$\dd x=\frac{\dd x}{\dd u}\dd u$ という倍率がつきました。2変数では、**面積の倍率**がつきます。

$x=x(u,v)$、$y=y(u,v)$ とします。$u$ を $\dd u$ だけ動かすと、$xy$ 平面の点は $(x_u,y_u)\dd u$ だけ動きます。$v$ を $\dd v$ だけ動かすと $(x_v,y_v)\dd v$ だけ動きます。ですから、$uv$ 平面の小さな長方形は、$xy$ 平面ではこの2つのベクトルが作る平行四辺形になります。その面積は行列式で
$$\dd x\,\dd y=\left|\det\begin{bmatrix}x_u&x_v\\y_u&y_v\end{bmatrix}\right|\dd u\,\dd v$$
です。この行列式を**ヤコビアン**といい、$\frac{\partial(x,y)}{\partial(u,v)}$ と書きます。面積の倍率なので、**絶対値**をつけます。
$$\iint_Df(x,y)\,\dd x\,\dd y=\iint_Ef(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\dd u\,\dd v$$

変えるものは3つあります。領域 $D$、関数 $f$、そして $\dd x\,\dd y$ です。3つ目を忘れる間違いが一番多いので、先に書いてしまうとよいでしょう。

## 極座標

$x=r\cos\theta$、$y=r\sin\theta$ のヤコビアンは
$$\det\begin{bmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{bmatrix}=r(\cos^2\theta+\sin^2\theta)=r$$
なので、
$$\dd x\,\dd y=r\,\dd r\,\dd\theta$$
です。

![極座標のマス目。中心から遠いほど大きく、面積は r dr dθ になる](notes/polar-cell.svg)

図で見ると、マス目は幅 $\dd r$、長さ $r\,\dd\theta$ のほぼ長方形です。外側のマス目ほど大きいので、$r$ がつくのは当然だとわかります。

:::例題 円の内側での積分
$D:x^2+y^2\le a^2$ で $\iint_D(x^2+y^2)\,\dd x\,\dd y$ を求めます。$0\le r\le a$、$0\le\theta\le2\pi$ なので
$$\int_0^{2\pi}\!\!\int_0^ar^2\cdot r\,\dd r\,\dd\theta=2\pi\cdot\frac{a^4}4=\frac{\pi a^4}2$$
です。$r^2$ に、倍率の $r$ がかかって $r^3$ になっています。
:::

$x^2+y^2$ が式や領域に現れたら、極座標を考えるのが合図です。$x^2+y^2\le x$ のような中心のずれた円では、$r^2\le r\cos\theta$ から $0\le r\le\cos\theta$、$-\frac\pi2\le\theta\le\frac\pi2$ のように、$r$ の範囲が $\theta$ によって変わります。

## 1次式の変換

領域の境界が $x+y=$ 一定、$x-y=$ 一定などの直線なら、それを新しい変数にします。

:::例題 ななめの正方形
$D:|x+y|\le1,\ |x-y|\le1$ で $\iint_D(x+y)^2\,\dd x\,\dd y$ を求めます。$u=x+y$、$v=x-y$ とすると、$x=\frac{u+v}2$、$y=\frac{u-v}2$ なので
$$\frac{\partial(x,y)}{\partial(u,v)}=\det\begin{bmatrix}\frac12&\frac12\\[1ex]\frac12&-\frac12\end{bmatrix}=-\frac12$$
です。絶対値をとって $\frac12$ を使います。領域は $-1\le u\le1$、$-1\le v\le1$ の正方形になります。
$$\frac12\int_{-1}^1u^2\,\dd u\int_{-1}^1\dd v=\frac12\cdot\frac23\cdot2=\frac23$$
:::

$u,v$ が $x,y$ の式で与えられているときは、逆に解かなくても $\frac{\partial(x,y)}{\partial(u,v)}=1\Big/\frac{\partial(u,v)}{\partial(x,y)}$ が使えます。

## 広義重積分

領域が無限に広がっていたり、関数が無限に大きくなる点があったりするときは、まず安全な範囲 $K_n$ で積分し、$K_n$ を $D$ 全体に広げた極限をとります。
$$\iint_Df\,\dd x\,\dd y=\lim_{n\to\infty}\iint_{K_n}f\,\dd x\,\dd y$$
$f\ge0$ なら、広げ方によらず同じ値になります。計算しやすい形（円や正方形）で広げてよい、ということです。

:::例題 原点で無限大になる関数
$D:0<x^2+y^2\le1$ で $\dfrac1{(x^2+y^2)^{\alpha/2}}$ を積分します。$\varepsilon\le r\le1$ で計算すると
$$\int_0^{2\pi}\!\!\int_\varepsilon^1\frac1{r^\alpha}r\,\dd r\,\dd\theta=2\pi\int_\varepsilon^1r^{1-\alpha}\,\dd r$$
です。$\varepsilon\to0$ で収束するのは $1-\alpha>-1$、つまり $\alpha<2$ のときで、値は $\frac{2\pi}{2-\alpha}$ です。

1変数の $\int_0^1\frac{\dd x}{x^\alpha}$ が収束するのは $\alpha<1$ でした。平面では、原点の近くの面積がとても小さい（倍率 $r$ がつく）ので、少し余裕ができて、境目が $2$ になります。

反対に、円の外側 $x^2+y^2\ge1$ で収束するのは $\alpha>2$ のときです。
:::

## ガウス積分

最後に、変数変換の一番美しい応用を紹介します。
$$I=\int_{-\infty}^\infty e^{-x^2}\,\dd x$$
は、原始関数が求められません。ところが、2乗すると解けます。
$$\begin{aligned}I^2&=\int_{-\infty}^\infty e^{-x^2}\dd x\int_{-\infty}^\infty e^{-y^2}\dd y=\iint_{\mathbb R^2}e^{-(x^2+y^2)}\,\dd x\,\dd y\\&=\int_0^{2\pi}\!\!\int_0^\infty e^{-r^2}r\,\dd r\,\dd\theta=2\pi\cdot\frac12=\pi\end{aligned}$$
倍率の $r$ のおかげで $e^{-r^2}r$ となり、原始関数 $-\frac12e^{-r^2}$ が見つかるのです。$I>0$ なので
$$\int_{-\infty}^\infty e^{-x^2}\,\dd x=\sqrt\pi$$
です。$x$ を $\sqrt a\,x$ に置きかえれば、$\int_{-\infty}^\infty e^{-ax^2}\,\dd x=\sqrt{\pi/a}$ となります。統計の正規分布にも、物理にも、何度も出てくる式です。

:::まとめ
- 変数変換では、領域・関数・$\dd x\,\dd y$ の3つを変える。
- 倍率はヤコビアンの絶対値。極座標では $r\,\dd r\,\dd\theta$。
- 広義重積分は、安全な範囲で積分してから極限をとる。
- 平面では $1/r^\alpha$ が原点の近くで $\alpha<2$、遠くで $\alpha>2$ のとき収束する。
:::
