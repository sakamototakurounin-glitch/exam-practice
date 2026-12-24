---
title: 球座標
summary: 地球の緯度・経度と同じ考え方で、空間の点を表す
sets: mp1b-w04, mp1b-2023-final
---
地球上の場所は、緯度と経度で表せます。これに中心からの距離を加えれば、空間のどんな点も表せます。これが**球座標**（3次元極座標）です。星の引力や、点電荷の電場のように、中心から同じ距離ならどこも同じ、という問題で活躍します。

## 3つの座標

- $r$：原点からの距離（$r\ge0$）
- $\theta$：$z$ 軸からの角度（$0\le\theta\le\pi$）
- $\varphi$：$xy$ 平面で $x$ 軸から測った角度（$0\le\varphi<2\pi$）

緯度は赤道から測りますが、$\theta$ は北極から測ることに注意してください。

![球座標。θ は z 軸からの角度、φ は xy 平面での角度](mathematical-physics/mp1b-spherical.png)

点から $z$ 軸に下ろした垂線の長さは $r\sin\theta$ です。これが $xy$ 平面に落とした影の長さで、あとは平面極座標と同じです。
$$x=r\sin\theta\cos\varphi,\qquad y=r\sin\theta\sin\varphi,\qquad z=r\cos\theta$$

**$r\sin\theta$ は「$z$ 軸からの距離」**。この章で一番よく使う言葉です。

## 基底の求め方

「その座標だけを少し増やしたとき、点が動く向き」が基底です。ですから、$\bm r$ をその座標で偏微分し、長さを $1$ にすれば求まります。
$$\frac{\partial\bm r}{\partial r}=(\sin\theta\cos\varphi,\ \sin\theta\sin\varphi,\ \cos\theta)=\eh_r$$
$$\frac{\partial\bm r}{\partial\theta}=r(\cos\theta\cos\varphi,\ \cos\theta\sin\varphi,\ -\sin\theta)=r\eh_\theta$$
$$\frac{\partial\bm r}{\partial\varphi}=r\sin\theta(-\sin\varphi,\ \cos\varphi,\ 0)=r\sin\theta\,\eh_\varphi$$

地球の上で言うと、$\eh_r$ は真上、$\eh_\theta$ は南、$\eh_\varphi$ は東です。3つは互いに直交し、$\eh_r\times\eh_\theta=\eh_\varphi$ となります。

前についた $1,\ r,\ r\sin\theta$ という数にも、大切な意味があります。座標を $\dd r,\dd\theta,\dd\varphi$ だけ増やしたとき、実際に動く**長さ**が
$$\dd r,\qquad r\,\dd\theta,\qquad r\sin\theta\,\dd\varphi$$
だということです。$\varphi$ を動かすと、半径 $r\sin\theta$ の円（緯線）の上を動くので、こうなります。

## 体積と面積の要素

3つの長さをかければ、小さな箱の体積になります。
$$\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$$
半径 $R$ の球面の上では、2つの長さをかけて
$$\dd S=R^2\sin\theta\,\dd\theta\,\dd\varphi$$
です。$\sin\theta$ がつくのは、北極に近いほど緯線が短く、マス目が細くなるからです。

:::例題 球の表面積と体積
$$\begin{aligned}S&=\int_0^{2\pi}\!\!\int_0^\pi R^2\sin\theta\,\dd\theta\,\dd\varphi=R^2\cdot2\cdot2\pi=4\pi R^2\\V&=\int_0^R4\pi r^2\,\dd r=\frac43\pi R^3\end{aligned}$$
中学校で覚えた公式が、すぐに出てきました。$\theta$ の範囲は $0$ から $\pi$ までです。$2\pi$ までとすると、同じ場所を2回数えてしまいます。
:::

## 基底の時間微分

点が動くと、$\theta$ も $\varphi$ も変わります。連鎖律から
$$\dot{\eh}_r=\dot\theta\frac{\partial\eh_r}{\partial\theta}+\dot\varphi\frac{\partial\eh_r}{\partial\varphi}$$
です。右辺の偏微分は、上の成分の式からすぐに計算できます。
$$\frac{\partial\eh_r}{\partial\theta}=\eh_\theta,\qquad\frac{\partial\eh_r}{\partial\varphi}=\sin\theta\,\eh_\varphi$$
ほかの基底も同じようにして、
$$\begin{aligned}\dot{\eh}_r&=\dot\theta\eh_\theta+\dot\varphi\sin\theta\,\eh_\varphi\\\dot{\eh}_\theta&=-\dot\theta\eh_r+\dot\varphi\cos\theta\,\eh_\varphi\\\dot{\eh}_\varphi&=-\dot\varphi\sin\theta\,\eh_r-\dot\varphi\cos\theta\,\eh_\theta\end{aligned}$$
となります。

検算の方法があります。係数を $3\times3$ の表に並べると、対角線の上は $0$ で、対角線をはさんで符号が逆になっています。$\eh_r\cdot\eh_\theta=0$ を微分すると $\dot{\eh}_r\cdot\eh_\theta=-\eh_r\cdot\dot{\eh}_\theta$ となるからです。$\eh_\varphi$ の式は計算しにくいので、上の2つから符号を変えて作るのも良い方法です。

## 速度と加速度

$\bm r=r\eh_r$ を微分して
$$\bm v=\dot r\eh_r+r\dot\theta\eh_\theta+r\sin\theta\,\dot\varphi\eh_\varphi$$
です。さきほどの3つの長さを $\dd t$ で割ったもの、とも読めます。

もう一度微分して整理すると、加速度の成分は
$$\begin{aligned}a_r&=\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2\\a_\theta&=r\ddot\theta+2\dot r\dot\theta-r\sin\theta\cos\theta\,\dot\varphi^2\\a_\varphi&=r\sin\theta\,\ddot\varphi+2\dot r\sin\theta\,\dot\varphi+2r\cos\theta\,\dot\theta\dot\varphi\end{aligned}$$
です。長いので、公式を丸暗記するより、基底の微分から導く練習をしておくほうが安全です。$\varphi$ が一定なら、平面極座標の式に戻ります。

:::例題 緯線に沿って回る点
半径 $R$ の球面の上で、$\theta=\theta_0$ を保ったまま、一定の角速度 $\dot\varphi=\Omega$ で回る点を考えます。$\dot r=\dot\theta=0$ なので
$$a_r=-R\sin^2\theta_0\,\Omega^2,\qquad a_\theta=-R\sin\theta_0\cos\theta_0\,\Omega^2,\qquad a_\varphi=0$$
です。大きさは
$$|\bm a|=R\sin\theta_0\,\Omega^2\sqrt{\sin^2\theta_0+\cos^2\theta_0}=R\sin\theta_0\,\Omega^2$$
となります。これは、半径 $R\sin\theta_0$ の円運動の向心加速度そのものです。球の中心ではなく、$z$ 軸のほうを水平に向いています。それを $\eh_r$ と $\eh_\theta$ に分けたので、2つの成分が出てきたのです。
:::

:::まとめ
- $\theta$ は $z$ 軸からの角度で $0\le\theta\le\pi$。$r\sin\theta$ は $z$ 軸からの距離。
- 座標を動かしたときの長さは $\dd r,\ r\,\dd\theta,\ r\sin\theta\,\dd\varphi$。
- $\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$。
- 速度・加速度は、基底の時間微分から導く。
:::
