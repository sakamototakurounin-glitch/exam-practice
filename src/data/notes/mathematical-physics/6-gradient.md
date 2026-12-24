---
title: 勾配とポテンシャル
summary: 勾配の意味を理解し、保存力とポテンシャルの関係を導く
sets: mp1b-w08, mp1b-w10, mp1b-final, mp1b-final-undated, mp1b-2023-final
---
空間の各点に数が定められているとき、これを**スカラー場**といい、ベクトルが定められているとき、これを**ベクトル場**という。温度や電位はスカラー場、流体の速度や電場はベクトル場の例である。

この章では、スカラー場からベクトル場を作る演算である**勾配**を定義し、その幾何学的な意味と、力学におけるポテンシャルとの関係を述べる。

## 勾配の定義

スカラー場 $f(x,y,z)$ の勾配を、次のように定義する。$\nabla$ は**ナブラ**と読み、$\nabla f$ を $\operatorname{grad}f$ と書くこともある。
$$\nabla f=\left(\frac{\partial f}{\partial x},\ \frac{\partial f}{\partial y},\ \frac{\partial f}{\partial z}\right)$$

位置が $\dd\bm r=(\dd x,\dd y,\dd z)$ だけ変化したときの $f$ の変化は、全微分によって次のように表される。
$$\dd f=\frac{\partial f}{\partial x}\dd x+\frac{\partial f}{\partial y}\dd y+\frac{\partial f}{\partial z}\dd z=\nabla f\cdot\dd\bm r$$

以下に述べる勾配の性質は、すべてこの関係から導かれる。

## 勾配の幾何学的意味

単位ベクトル $\bm u$ の方向に進むときの $f$ の変化率を、**方向微分**という。$\nabla f$ と $\bm u$ のなす角を $\alpha$ とすると、方向微分は次式で与えられる。
$$\nabla f\cdot\bm u=|\nabla f|\cos\alpha$$

この式から、次の2つの性質が得られる。

- 方向微分は $\alpha=0$ のとき最大となる。よって、$\nabla f$ は **$f$ の増加率が最大となる向き**を示し、その大きさは最大の増加率に等しい。
- 方向微分は $\alpha=90^\circ$ のとき $0$ となる。よって、$\nabla f$ は $f$ の等高線または等位面に**垂直**である。

![標高 f の等高線と勾配。勾配は等高線に垂直で、高いほうを向き、間隔がせまい所ほど大きい](notes/gradient.svg)

等高線を一定の値ごとに描いた場合、その間隔が狭い場所ほど、勾配は大きい。

:::注意 2変数関数の勾配は平面のベクトルである
標高 $z=f(x,y)$ の勾配 $(f_x,f_y)$ は、$xy$ 平面上のベクトルである。山の斜面に沿って上を向くベクトルではなく、水平面上で標高の増加率が最大となる方向を示す。
:::

勾配が等位面に垂直であることから、曲面 $F(x,y,z)=c$ の単位法線ベクトルは次のように求められる。
$$\bm n=\pm\frac{\nabla F}{|\nabla F|}$$

たとえば、球面 $x^2+y^2+z^2=R^2$ では $\nabla F=2(x,y,z)$ であるから、外向きの単位法線ベクトルは $\bm r/R$ となる。

## 距離だけに依存する関数の勾配

原点からの距離 $r=\sqrt{x^2+y^2+z^2}$ だけに依存する関数の勾配を求める。まず、$r$ 自身の偏微分は次のようになる。$y,z$ についても同様である。
$$\frac{\partial r}{\partial x}=\frac{2x}{2\sqrt{x^2+y^2+z^2}}=\frac xr$$

したがって、$\nabla r$ は原点から遠ざかる向きの単位ベクトルである。
$$\nabla r=\frac{\bm r}r=\eh_r$$

合成関数の微分法を用いると、一般に次の公式が成り立つ。
$$\nabla f(r)=f'(r)\frac{\bm r}r$$

とくに、次の3つの場合がよく用いられる。
$$\nabla r^n=nr^{n-2}\bm r,\qquad\nabla\frac1r=-\frac{\bm r}{r^3},\qquad\nabla\ln r=\frac{\bm r}{r^2}$$

位置ベクトル $\bm r$、その大きさ $r$、単位ベクトル $\eh_r=\bm r/r$ の区別に注意する。たとえば、$\frac{\bm r}{r^3}$ の大きさは $\frac1{r^3}$ ではなく $\frac1{r^2}$ である。

:::例題 電気双極子の電場
電位が $\phi=k\dfrac{\bm p\cdot\bm r}{r^3}$（$k$ は定数、$\bm p$ は定ベクトル）で与えられるとき、電場 $\bm E=-\nabla\phi$ を求めよ。

**解。** 積の微分法を用いる。
$$\nabla\left(\frac{\bm p\cdot\bm r}{r^3}\right)=\frac{\nabla(\bm p\cdot\bm r)}{r^3}+(\bm p\cdot\bm r)\nabla\frac1{r^3}$$

$\bm p\cdot\bm r=p_xx+p_yy+p_zz$ であるから、$\nabla(\bm p\cdot\bm r)=\bm p$ である。また、$\nabla r^{-3}=-3r^{-5}\bm r$ である。よって、電場は次のようになる。
$$\bm E=k\left\{\frac{3(\bm p\cdot\bm r)\bm r}{r^5}-\frac{\bm p}{r^3}\right\}$$
:::

## 極座標における勾配

直交曲線座標における勾配の各成分は、その座標の方向における、単位長さあたりの $f$ の変化率である。平面極座標では、座標の変化 $\dd r,\dd\theta$ に対応する長さが $\dd r,\ r\,\dd\theta$ であるから、勾配は次のように表される。
$$\nabla f=\frac{\partial f}{\partial r}\eh_r+\frac1r\frac{\partial f}{\partial\theta}\eh_\theta$$

球座標では、対応する長さが $\dd r,\ r\,\dd\theta,\ r\sin\theta\,\dd\varphi$ であるから、次のようになる。
$$\nabla f=\frac{\partial f}{\partial r}\eh_r+\frac1r\frac{\partial f}{\partial\theta}\eh_\theta+\frac1{r\sin\theta}\frac{\partial f}{\partial\varphi}\eh_\varphi$$

## 保存力とポテンシャル

力 $\bm F$ が、あるスカラー場 $U$ によって $\bm F=-\nabla U$ と表されるとき、$\bm F$ は**保存力**であり、$U$ を**ポテンシャル**（位置エネルギー）という。点 A から点 B までの仕事は、次のように計算される。
$$\int_A^B\bm F\cdot\dd\bm r=-\int_A^B\nabla U\cdot\dd\bm r=-\int_A^B\dd U=U(A)-U(B)$$

したがって、保存力がする仕事は、途中の経路によらず、**始点と終点だけで定まる**。とくに、閉曲線に沿う仕事は $0$ である。位置エネルギーを位置の関数として定義できるのは、このためである。

負号は、保存力がポテンシャルの減少する向きにはたらくことを表している。

:::例題 ポテンシャルの計算
$\bm F=(2xy,\ x^2+3y^2)$ のポテンシャル $U$ を求めよ。

**解。** $-\frac{\partial U}{\partial x}=2xy$ を $x$ で積分する。このとき、積分定数に相当する項は $y$ の任意関数 $g(y)$ となる。
$$U=-x^2y+g(y)$$

これを $-\frac{\partial U}{\partial y}=x^2+3y^2$ に代入すると、$x^2-g'(y)=x^2+3y^2$ となる。よって $g'(y)=-3y^2$ であり、定数を除いて $g(y)=-y^3$ を得る。
$$U=-x^2y-y^3$$
:::

すべての力がポテンシャルをもつわけではない。ポテンシャルが存在するための条件は、次章で扱う**回転**を用いて表される。

:::まとめ
- 勾配は $\dd f=\nabla f\cdot\dd\bm r$ を満たす。その向きは増加率が最大となる向きであり、等位面に垂直である。
- $r$ だけの関数の勾配は $\nabla f(r)=f'(r)\,\bm r/r$ である。
- 極座標における勾配の成分は、各方向の単位長さあたりの変化率である。
- $\bm F=-\nabla U$ と表される力がする仕事は、始点と終点だけで定まる。
:::
