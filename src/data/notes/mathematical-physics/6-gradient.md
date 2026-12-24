---
title: 勾配とポテンシャル
summary: 一番急な上り坂の向きを教えるベクトル
sets: mp1b-w08, mp1b-w10, mp1b-final, mp1b-final-undated, mp1b-2023-final
---
空間の各点に数が1つ決まっているものを**スカラー場**、ベクトルが1つ決まっているものを**ベクトル場**といいます。気温の分布や標高はスカラー場、風や電場はベクトル場です。

この章の主役は、スカラー場からベクトル場を作る**勾配**です。

## 勾配の定義

$$\nabla f=\left(\frac{\partial f}{\partial x},\ \frac{\partial f}{\partial y},\ \frac{\partial f}{\partial z}\right)$$
$\nabla$ は**ナブラ**と読みます。「偏微分を3つ並べたベクトル」のように扱う記号です。$\operatorname{grad}f$ とも書きます。

点が $\dd\bm r=(\dd x,\dd y,\dd z)$ だけ動いたときの $f$ の変化は、全微分の式から
$$\dd f=\frac{\partial f}{\partial x}\dd x+\frac{\partial f}{\partial y}\dd y+\frac{\partial f}{\partial z}\dd z=\nabla f\cdot\dd\bm r$$
です。勾配の性質は、すべてこの1行から出てきます。

## 勾配の意味

単位ベクトル $\bm u$ の向きに進むとき、$f$ が増える割合（方向微分）は
$$\nabla f\cdot\bm u=|\nabla f|\cos\alpha$$
です。$\alpha$ は $\nabla f$ と $\bm u$ のなす角です。

- $\alpha=0$ のとき最大。つまり $\nabla f$ は、**$f$ が一番急に増える向き**を指し、その大きさが、その向きの傾きになる
- $\alpha=90^\circ$ のとき $0$。つまり、$f$ の値が変わらない方向（等高線・等位面）は、$\nabla f$ に**垂直**である

![標高 f の等高線と勾配。勾配は等高線に垂直で、高いほうを向き、間隔がせまい所ほど大きい](notes/gradient.svg)

山の地図で言えば、等高線に直角に登るのが一番急な道で、等高線の間隔がせまい所ほど勾配は大きくなります。

:::注意 勾配は「地図の上」の矢印
標高 $z=f(x,y)$ の勾配 $(f_x,f_y)$ は、平面のベクトルです。山の斜面に沿って上を向く矢印ではなく、地図の上で「こちらに進むと一番急に登る」と示す矢印です。
:::

勾配が等位面に垂直なことを使うと、曲面 $F(x,y,z)=c$ の法線がすぐに求まります。
$$\bm n=\pm\frac{\nabla F}{|\nabla F|}$$
たとえば球面 $x^2+y^2+z^2=R^2$ なら $\nabla F=2(x,y,z)$ なので、法線は $\bm r/R$ です。

## r だけの関数の勾配

物理では、原点からの距離 $r=\sqrt{x^2+y^2+z^2}$ だけで決まる関数がよく出てきます。まず $r$ 自身を微分します。
$$\frac{\partial r}{\partial x}=\frac{2x}{2\sqrt{x^2+y^2+z^2}}=\frac xr\quad\text{なので}\quad\nabla r=\frac{\bm r}r=\eh_r$$
原点から遠ざかる向きに進むのが、$r$ を増やす一番の近道だ、ということです。すると合成関数の微分で
$$\nabla f(r)=f'(r)\frac{\bm r}r$$
です。この1つの公式で、たいていの問題が片づきます。
$$\nabla r^n=nr^{n-2}\bm r,\qquad\nabla\frac1r=-\frac{\bm r}{r^3},\qquad\nabla\ln r=\frac{\bm r}{r^2}$$

$\bm r$（位置ベクトル）、$r$（長さ）、$\eh_r=\bm r/r$（単位ベクトル）を、しっかり区別してください。$\frac{\bm r}{r^3}$ の大きさは $\frac1{r^3}$ ではなく $\frac1{r^2}$ です。

:::例題 電気双極子の電位から電場を求める
電位 $\phi=k\dfrac{\bm p\cdot\bm r}{r^3}$（$\bm p$ は一定のベクトル）から、電場 $\bm E=-\nabla\phi$ を求めます。積の微分を使います。
$$\nabla\left(\frac{\bm p\cdot\bm r}{r^3}\right)=\frac{\nabla(\bm p\cdot\bm r)}{r^3}+(\bm p\cdot\bm r)\nabla\frac1{r^3}$$
$\bm p\cdot\bm r=p_xx+p_yy+p_zz$ なので $\nabla(\bm p\cdot\bm r)=\bm p$ です。また $\nabla r^{-3}=-3r^{-5}\bm r$ なので
$$\bm E=k\left\{\frac{3(\bm p\cdot\bm r)\bm r}{r^5}-\frac{\bm p}{r^3}\right\}$$
となります。成分に分けずに計算するほうが、ずっと楽です。
:::

## 極座標での勾配

極座標では、$r$ 方向に $\dd r$、$\theta$ 方向に $r\,\dd\theta$ だけ動きます。勾配の成分は「その方向に実際に動いた長さあたりの変化」なので、
$$\nabla f=\frac{\partial f}{\partial r}\eh_r+\frac1r\frac{\partial f}{\partial\theta}\eh_\theta$$
です。角度の微分には $\frac1r$ がつきます。球座標なら、同じ考え方で
$$\nabla f=\frac{\partial f}{\partial r}\eh_r+\frac1r\frac{\partial f}{\partial\theta}\eh_\theta+\frac1{r\sin\theta}\frac{\partial f}{\partial\varphi}\eh_\varphi$$
となります。割る数は、球座標の章で見た「実際に動く長さ」の係数です。

## 保存力とポテンシャル

$\bm F=-\nabla U$ と書ける力を**保存力**、$U$ を**ポテンシャル**（位置エネルギー）といいます。点 A から点 B までの仕事は
$$\int_A^B\bm F\cdot\dd\bm r=-\int_A^B\nabla U\cdot\dd\bm r=-\int_A^B\dd U=U(A)-U(B)$$
となり、途中の道には関係なく、**出発点と終点だけで決まります**。閉じた道を1周すれば $0$ です。だからこそ、「場所ごとの位置エネルギー」という考え方が意味をもつのです。

マイナスがつくのは、力がポテンシャルの低いほうへ押すからです。ボールが坂を下るのと同じです。

:::例題 ポテンシャルを見つける
$\bm F=(2xy,\ x^2+3y^2)$ のポテンシャルを求めます。$-\frac{\partial U}{\partial x}=2xy$ を $x$ で積分すると
$$U=-x^2y+g(y)$$
です。積分「定数」は、$y$ の関数かもしれないことに注意します。$y$ で微分して2つ目の成分と比べると、$x^2-g'(y)=x^2+3y^2$ から $g(y)=-y^3$（定数は省略）です。よって
$$U=-x^2y-y^3$$
となります。
:::

すべての力にポテンシャルがあるわけではありません。あるかどうかは、次の章の**回転**を使って調べられます。

:::まとめ
- $\dd f=\nabla f\cdot\dd\bm r$。勾配は一番急に増える向きで、等位面に垂直。
- $\nabla f(r)=f'(r)\,\bm r/r$。
- 極座標では、角度の微分を「実際に動く長さ」で割る。
- $\bm F=-\nabla U$ なら、仕事は両端だけで決まる。
:::
