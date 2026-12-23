---
subject: mathematical-physics
category: past
year: 2023
exam: 期末試験
course: 物理数学1B
title: 2023年度 物理数学1B 期末試験
pdf: 問題 | mathematical-physics/mp1b-2023-final.pdf | 1
pdf: 解答 | mathematical-physics/mp1b-2023-final.pdf | 2-3
answers: pdf
---

試験時間：60分

# 大問1 | 発散・回転・ラプラシアン
3次元ベクトル場 $\bm A$ の発散と回転とラプラシアンを計算せよ。
$$\bm A=(xyz,\ x^2+y^2,\ x^2y^2+z)$$
@解答
$$\begin{aligned}\nabla\cdot\bm A&=yz+2y+1\\\nabla\times\bm A&=(2x^2y,\ xy-2xy^2,\ 2x-xz)\\\nabla^2\bm A&=(0,\ 4,\ 2x^2+2y^2)\end{aligned}$$
@途中式
発散は各成分を対応する座標で偏微分して足す。
$$\nabla\cdot\bm A=\frac{\partial(xyz)}{\partial x}+\frac{\partial(x^2+y^2)}{\partial y}+\frac{\partial(x^2y^2+z)}{\partial z}$$
回転は成分表示に代入する。
$$\nabla\times\bm A=\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z},\ \frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x},\ \frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)$$
ラプラシアンは各成分について $x,y,z$ の2階偏微分を足す。
$$\nabla^2\bm A=\bigl(\nabla^2(xyz),\ \nabla^2(x^2+y^2),\ \nabla^2(x^2y^2+z)\bigr)$$

# 大問2 | 球面の面積分
3次元ベクトル場 $\bm A$ について、次の球面 $S$ 上での面積分を求めよ。
$$\begin{gathered}\bm A=x^3\bm i+y^3\bm j+z^3\bm k,\\S:\ x^2+y^2+z^2=R^2\ (R>0)\\\iint_S\bm A\cdot\bm n\,\dd S\end{gathered}$$
ここで、$\bm n$ は閉曲面 $S$ の外向き単位法線ベクトルである。
@解答
$\dfrac{12\pi R^5}5$
@途中式
ベクトル場は球の内部と境界で滑らかなので、ガウスの定理を使う。
$$\nabla\cdot\bm A=3x^2+3y^2+3z^2=3r^2$$
$$\begin{aligned}\iint_S\bm A\cdot\bm n\,\dd S&=\iiint_V3r^2\,\dd V\\&=3\int_0^{2\pi}\int_0^\pi\int_0^Rr^4\sin\theta\,\dd r\,\dd\theta\,\dd\varphi=\frac{12\pi R^5}5\end{aligned}$$

# 大問3 | 動径の微分
次の位置ベクトル $\bm r$ とその大きさ $r$ について、以下を計算せよ。
$$\bm r=x\bm i+y\bm j+z\bm k,\qquad r=|\bm r|$$

## (1)
$\nabla r^3$
@解答
$\nabla r^3=3r\bm r$
@途中式
$r$ の偏微分は $\partial r/\partial x=x/r$ などであるから、連鎖律より（$r>0$）、
$$\nabla r^3=3r^2\frac{\bm r}r=3r\bm r$$

## (2)
$\nabla\cdot(\bm r/r)$
@解答
$\nabla\cdot\left(\dfrac{\bm r}r\right)=\dfrac2r\quad(r>0)$
@途中式
積の微分法を用いる。
$$\nabla\cdot\left(\frac{\bm r}r\right)=\frac3r-\frac{\bm r\cdot\bm r}{r^3}=\frac2r$$

## (3)
$\nabla^2r^3$
@解答
$\nabla^2r^3=12r$
@途中式
各座標で2回偏微分する。
$$\frac{\partial^2r^3}{\partial x^2}=\frac{\partial(3rx)}{\partial x}=3r+\frac{3x^2}r$$
$$\nabla^2r^3=9r+\frac{3(x^2+y^2+z^2)}r=12r$$
@解説
(1)、(3) は原点でも $0$ となる。(2) は原点で定義されない。

# 大問4 | 3次元極座標
3次元直角座標 $(x,y,z)$ と3次元極座標 $(r,\theta,\varphi)$ の正規直交基底ベクトルをそれぞれ $(\bm i,\bm j,\bm k)$、動径・極角・方位角方向の各単位ベクトル $(\hat{\bm r},\hat{\bm\theta},\hat{\bm\varphi})$ とする（$\theta$：極角、$\varphi$：方位角）。

## (1)
$x,y,z$ を $r,\theta,\varphi$ の関数で表せ。
@解答
$x=r\sin\theta\cos\varphi,\quad y=r\sin\theta\sin\varphi,\quad z=r\cos\theta$

## (2)
極座標の単位ベクトルを $\bm i,\bm j,\bm k$ で表せ（以下の形式で）。
$$\begin{pmatrix}\hat{\bm r}\\\hat{\bm\theta}\\\hat{\bm\varphi}\end{pmatrix}=\begin{pmatrix}\phantom{\sin\theta}&\phantom{\sin\theta}&\phantom{\sin\theta}\\&&\\&&\end{pmatrix}\begin{pmatrix}\bm i\\\bm j\\\bm k\end{pmatrix}$$
@解答
$$\begin{pmatrix}\hat{\bm r}\\\hat{\bm\theta}\\\hat{\bm\varphi}\end{pmatrix}=\begin{pmatrix}\sin\theta\cos\varphi&\sin\theta\sin\varphi&\cos\theta\\\cos\theta\cos\varphi&\cos\theta\sin\varphi&-\sin\theta\\-\sin\varphi&\cos\varphi&0\end{pmatrix}\begin{pmatrix}\bm i\\\bm j\\\bm k\end{pmatrix}$$
@途中式
位置ベクトルを各座標で偏微分した方向が単位ベクトルの方向である。偏微分をその大きさで割り、単位化する。
$$\hat{\bm r}=\frac{\partial\bm r}{\partial r},\quad\hat{\bm\theta}=\frac1r\frac{\partial\bm r}{\partial\theta},\quad\hat{\bm\varphi}=\frac1{r\sin\theta}\frac{\partial\bm r}{\partial\varphi}$$

## (3)
次の偏微分を $r,\theta,\varphi$ で表せ。
$$\frac{\partial r}{\partial y},\qquad\frac{\partial\theta}{\partial y}$$
@解答
$$\frac{\partial r}{\partial y}=\sin\theta\sin\varphi,\qquad\frac{\partial\theta}{\partial y}=\frac{\cos\theta\sin\varphi}r$$
@途中式
$r$ を $y$ で偏微分すると、$\dfrac{\partial r}{\partial y}=\dfrac yr=\sin\theta\sin\varphi$。
$z=r\cos\theta$ を $y$ で偏微分する。$z$ は $y$ と独立なので左辺は $0$ である。
$$0=\frac{\partial r}{\partial y}\cos\theta-r\sin\theta\frac{\partial\theta}{\partial y}$$

# 大問5 | 円錐面の面積と流束
円錐面
$$z=1-\sqrt{x^2+y^2}$$
の $z\geqq0$ の部分を $S$、$\bm A=(x,y,0)$、$\bm n$ を円錐面の外向き単位法線ベクトルとするとき、次の積分を計算せよ。

![底面が半径1の円で頂点が (0,0,1) の円錐。x軸・y軸・z軸と原点Oを示す](mathematical-physics/mp1b-2023-final-cone.png)

## (1)
$\displaystyle\iint_S\dd S$　円錐面の表面積（側面積）
@解答
$\sqrt2\,\pi$
@途中式
円筒座標の動径を $s$ とする。円錐面を次のように媒介変数表示する。
$$\begin{gathered}\bm r(s,\varphi)=(s\cos\varphi,\ s\sin\varphi,\ 1-s),\\0\le s\le1,\quad0\le\varphi\le2\pi\end{gathered}$$
$$\bm r_s\times\bm r_\varphi=(s\cos\varphi,\ s\sin\varphi,\ s)$$
$$\dd S=\sqrt2\,s\,\dd s\,\dd\varphi,\qquad\bm n=\frac{(\cos\varphi,\ \sin\varphi,\ 1)}{\sqrt2}$$
面積は面積要素をそのまま積分して求める。
$$\iint_S\dd S=\int_0^{2\pi}\int_0^1\sqrt2\,s\,\dd s\,\dd\varphi=\sqrt2\,\pi$$

## (2)
$\displaystyle\iint_S\bm A\cdot\bm n\,\dd S$
@解答
$\dfrac{2\pi}3$
@途中式
$\bm A=(s\cos\varphi,s\sin\varphi,0)$ なので、$\bm A$ と $\bm n$ の内積は $s/\sqrt2$ である。
$$\iint_S\bm A\cdot\bm n\,\dd S=\int_0^{2\pi}\int_0^1s^2\,\dd s\,\dd\varphi=\frac{2\pi}3$$
