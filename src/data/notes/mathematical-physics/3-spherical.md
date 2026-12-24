---
title: 球座標
summary: 空間の点を距離と2つの角で表し、微小要素と運動の表式を導く
sets: mp1b-w04, mp1b-2023-final
---
空間の点は、原点からの距離と2つの角によって表すことができる。このような座標を**球座標**（3次元極座標）という。球座標は、点電荷の作る電場や質点の作る重力場など、原点からの距離だけに依存する現象の記述に適している。

## 球座標の定義

球座標 $(r,\theta,\varphi)$ を、次のように定義する。

- $r$：原点からの距離（$r\ge0$）
- $\theta$：$z$ 軸の正の向きから測った角（$0\le\theta\le\pi$）
- $\varphi$：$xy$ 平面への射影を、$x$ 軸の正の向きから反時計回りに測った角（$0\le\varphi<2\pi$）

地球上の位置にたとえると、$\varphi$ は経度に対応する。緯度は赤道から測るのに対し、$\theta$ は北極から測ることに注意する。

![球座標。θ は z 軸からの角度、φ は xy 平面での角度](mathematical-physics/mp1b-spherical.png)

点から $z$ 軸までの距離は $r\sin\theta$ であり、これは位置ベクトルの $xy$ 平面への射影の長さに等しい。したがって、直交座標との関係は次のようになる。
$$x=r\sin\theta\cos\varphi,\qquad y=r\sin\theta\sin\varphi,\qquad z=r\cos\theta$$

## 基底ベクトル

各座標に対応する基底ベクトルは、その座標だけを増加させたときに点が移動する向きの単位ベクトルである。よって、$\bm r$ を各座標で偏微分し、大きさを $1$ にすることによって得られる。
$$\frac{\partial\bm r}{\partial r}=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)=\eh_r$$
$$\frac{\partial\bm r}{\partial\theta}=r(\cos\theta\cos\varphi,\ \cos\theta\sin\varphi,\ -\sin\theta)=r\eh_\theta$$
$$\frac{\partial\bm r}{\partial\varphi}=r\sin\theta(-\sin\varphi,\ \cos\varphi,\ 0)=r\sin\theta\,\eh_\varphi$$

地球の表面では、$\eh_r$ は鉛直上向き、$\eh_\theta$ は南向き、$\eh_\varphi$ は東向きに対応する。これらは互いに直交し、$\eh_r\times\eh_\theta=\eh_\varphi$ を満たす。

偏微分に現れた係数 $1,\ r,\ r\sin\theta$ は、座標の変化と実際の移動距離との比を表す。すなわち、各座標が $\dd r,\dd\theta,\dd\varphi$ だけ変化したときの移動距離は、次のとおりである。
$$\dd r,\qquad r\,\dd\theta,\qquad r\sin\theta\,\dd\varphi$$

$\varphi$ だけを変化させると、点は半径 $r\sin\theta$ の円周上を移動する。第3の長さに $r\sin\theta$ が現れるのは、このためである。

## 体積要素と面積要素

3つの方向は互いに直交するから、体積要素はそれぞれの長さの積となる。
$$\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$$

半径 $R$ の球面上の面積要素は、$\theta$ 方向と $\varphi$ 方向の長さの積である。
$$\dd S=R^2\sin\theta\,\dd\theta\,\dd\varphi$$

因子 $\sin\theta$ は、極に近いほど緯線の長さが短くなることに対応する。

:::例題 球の表面積と体積
半径 $R$ の球の表面積 $S$ と体積 $V$ を求めよ。

**解。** 表面積は、面積要素を全球面にわたって積分して得られる。体積は、半径 $r$ の球面の面積を $r$ について積分して得られる。
$$\begin{aligned}S&=\int_0^{2\pi}\!\!\int_0^\pi R^2\sin\theta\,\dd\theta\,\dd\varphi=R^2\cdot2\cdot2\pi=4\pi R^2\\V&=\int_0^R4\pi r^2\,\dd r=\frac43\pi R^3\end{aligned}$$

$\theta$ の積分範囲は $0$ から $\pi$ までである。
:::

## 基底ベクトルの時間微分

球座標の基底は $\theta,\varphi$ の関数である。質点の運動に伴う時間微分は、連鎖律によって求められる。
$$\dot{\eh}_r=\dot\theta\frac{\partial\eh_r}{\partial\theta}+\dot\varphi\frac{\partial\eh_r}{\partial\varphi}$$

基底ベクトルの成分表示から、右辺の偏微分は次のようになる。
$$\frac{\partial\eh_r}{\partial\theta}=\eh_\theta,\qquad\frac{\partial\eh_r}{\partial\varphi}=\sin\theta\,\eh_\varphi$$

他の基底ベクトルについても同様に計算すると、次の結果を得る。
$$\begin{aligned}\dot{\eh}_r&=\dot\theta\eh_\theta+\dot\varphi\sin\theta\,\eh_\varphi\\\dot{\eh}_\theta&=-\dot\theta\eh_r+\dot\varphi\cos\theta\,\eh_\varphi\\\dot{\eh}_\varphi&=-\dot\varphi\sin\theta\,\eh_r-\dot\varphi\cos\theta\,\eh_\theta\end{aligned}$$

右辺の係数を並べた $3\times3$ 行列は、反対称行列になる。これは、$\eh_r\cdot\eh_\theta=0$ などの直交関係を微分すると、$\dot{\eh}_r\cdot\eh_\theta=-\eh_r\cdot\dot{\eh}_\theta$ が成り立つためである。この性質は、検算や $\dot{\eh}_\varphi$ の導出に利用できる。

## 速度と加速度

$\bm r=r\eh_r$ を時間で微分すると、速度は次のようになる。各成分は、前に求めた3つの移動距離を $\dd t$ で割ったものに等しい。
$$\bm v=\dot r\eh_r+r\dot\theta\eh_\theta+r\sin\theta\,\dot\varphi\eh_\varphi$$

さらに微分して整理すると、加速度の成分が得られる。
$$\begin{aligned}a_r&=\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2\\a_\theta&=r\ddot\theta+2\dot r\dot\theta-r\sin\theta\cos\theta\,\dot\varphi^2\\a_\varphi&=r\sin\theta\,\ddot\varphi+2\dot r\sin\theta\,\dot\varphi+2r\cos\theta\,\dot\theta\dot\varphi\end{aligned}$$

$\varphi$ が一定の場合には、平面極座標における加速度の式に一致する。これらの式は、暗記するよりも、基底の時間微分から導けるようにしておくことが望ましい。

:::例題 緯線に沿った等速円運動
半径 $R$ の球面上で、$\theta=\theta_0$ を保ちながら、一定の角速度 $\dot\varphi=\Omega$ で運動する質点の加速度を求めよ。

**解。** $\dot r=\dot\theta=0$ であり、$\dot\varphi$ は一定であるから、加速度の成分は次のようになる。
$$\begin{aligned}a_r&=-R\sin^2\theta_0\,\Omega^2\\a_\theta&=-R\sin\theta_0\cos\theta_0\,\Omega^2\\a_\varphi&=0\end{aligned}$$

その大きさは次のとおりである。
$$|\bm a|=R\sin\theta_0\,\Omega^2\sqrt{\sin^2\theta_0+\cos^2\theta_0}=R\sin\theta_0\,\Omega^2$$

これは、半径 $R\sin\theta_0$ の円運動の向心加速度に等しい。加速度は球の中心ではなく $z$ 軸に垂直に向かうため、球座標では $\eh_r$ と $\eh_\theta$ の両方の成分をもつ。
:::

:::まとめ
- $\theta$ は $z$ 軸から測った角（$0\le\theta\le\pi$）であり、$r\sin\theta$ は $z$ 軸からの距離を表す。
- 各座標の変化に対応する移動距離は $\dd r,\ r\,\dd\theta,\ r\sin\theta\,\dd\varphi$ である。
- 体積要素は $\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$ である。
- 速度と加速度は、基底ベクトルの時間微分を用いて導く。
:::
