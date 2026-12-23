---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 重積分・線積分・面積分
session: 6
course: 物理数学1B
title: 第6週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=4@38.1-78.3
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=13@4.5-95.6, 宿題=14@4.8-19.4
answers: pdf
important: q1 q5 q6
---

# 大問1 | ヤコビアン
平面極座標と3次元球座標のヤコビアン
$$\frac{\partial(x,y)}{\partial(r,\theta)},\qquad\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}$$
をそれぞれ定義の行列式から計算せよ。
@解答
$$\frac{\partial(x,y)}{\partial(r,\theta)}=r,\qquad\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}=r^2\sin\theta$$
@途中式
平面極座標のヤコビアンを定義から計算する。
$$\frac{\partial(x,y)}{\partial(r,\theta)}=\begin{vmatrix}\cos\theta&-r\sin\theta\\\sin\theta&r\cos\theta\end{vmatrix}=r$$
球座標では $x=r\sin\theta\cos\varphi$、$y=r\sin\theta\sin\varphi$、$z=r\cos\theta$ だから
$$\begin{aligned}&\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}\\&=\begin{vmatrix}\sin\theta\cos\varphi&r\cos\theta\cos\varphi&-r\sin\theta\sin\varphi\\\sin\theta\sin\varphi&r\cos\theta\sin\varphi&r\sin\theta\cos\varphi\\\cos\theta&-r\sin\theta&0\end{vmatrix}\\&=r^2\sin\theta\end{aligned}$$

# 大問2 | 極座標での積分
原点を中心とする半径 $R$ の円板 $D$ において、$\displaystyle\iint_De^{-a(x^2+y^2)}\,\dd x\,\dd y$ を求めよ。
@解答
$$\frac\pi a\left(1-e^{-aR^2}\right)\quad(a\ne0)$$
@途中式
極座標で $x^2+y^2=r^2,\ \dd x\,\dd y=r\,\dd r\,\dd\theta$ として
$$\begin{aligned}&\iint_De^{-a(x^2+y^2)}\,\dd x\,\dd y\\&=\int_0^{2\pi}\int_0^Rre^{-ar^2}\,\dd r\,\dd\theta\\&=\frac\pi a(1-e^{-aR^2})\quad(a\ne0).\end{aligned}$$
@解説
$a=0$ では $\pi R^2$（同じ式の極限）。

# 大問3 | 球の体積
半径 $R$ の球の体積を、直交座標の三重積分と球座標の三重積分の両方で求めよ。
@解答
$\displaystyle\frac{4\pi R^3}3$（両方とも同じ）
@途中式
直交座標では、$z$ を固定した断面の面積は $\pi(R^2-z^2)$。
$$\begin{aligned}&V=\iiint_{x^2+y^2+z^2\le R^2}\dd x\,\dd y\,\dd z\\&=\int_{-R}^R\pi(R^2-z^2)\,\dd z=\frac{4\pi R^3}3\end{aligned}$$
球座標でも
$$V=\int_0^R\int_0^\pi\int_0^{2\pi}r^2\sin\theta\,\dd\varphi\,\dd\theta\,\dd r=\frac{4\pi R^3}3$$

# 大問4 | 球の表面積
半径 $R$ の球の表面積を球座標で求めよ。
@解答
$4\pi R^2$
@途中式
球面 $r=R$ で $\dd S=R^2\sin\theta\,\dd\theta\,\dd\varphi$。よって
$$S=\int_0^{2\pi}\int_0^\pi R^2\sin\theta\,\dd\theta\,\dd\varphi=4\pi R^2$$

# 大問5 | 電場の流束
電場 $\displaystyle\bm E(\bm r)=\frac{q\bm r}{4\pi\varepsilon_0r^3}$ に対して、原点中心・半径 $R$ の球面 $S$ を通る流束 $\displaystyle\iint_S\bm E\cdot\dd\bm S$ を計算せよ。$\dd\bm S=\bm n\,\dd S$、$\bm n$ は外向き単位法線とする。
@解答
$\displaystyle\frac q{\varepsilon_0}$
@途中式
球面では $\bm n=\bm r/R$、$\displaystyle\bm E\cdot\bm n=\frac q{4\pi\varepsilon_0R^2}$ が一定なので
$$\iint_S\bm E\cdot\bm n\,\dd S=\frac q{4\pi\varepsilon_0R^2}(4\pi R^2)=\frac q{\varepsilon_0}$$

# 大問6 | 慣性モーメント
次の物体の $z$ 軸まわりの慣性モーメント $I_z$ を求めよ。

## (i)
半径 $a$ の一様な面密度の円板。
@解答
$$I_z=\frac12Ma^2,\quad M=\pi\sigma a^2$$
@途中式
$z$ 軸からの距離を $\varrho=\sqrt{x^2+y^2}$ として $I_z=\int\varrho^2\,\dd m$ を計算する。円板（面密度 $\sigma$）：
$$I_z=\sigma\int_0^{2\pi}\int_0^a\varrho^3\,\dd\varrho\,\dd\varphi=\frac{\pi\sigma a^4}2=\frac12Ma^2$$

## (ii)
半径 $a$、高さ $h$ の一様な体積密度の円筒。
@解答
$$I_z=\frac12Ma^2,\quad M=\pi\rho a^2h$$
@途中式
円筒（体積密度 $\rho$）：
$$\begin{aligned}&I_z=\rho\int_0^h\int_0^{2\pi}\int_0^a\varrho^3\,\dd\varrho\,\dd\varphi\,\dd z\\&=\frac{\pi\rho ha^4}2=\frac12Ma^2\end{aligned}$$

## (iii)
半径 $a$ の一様な体積密度の球。
@解答
$$I_z=\frac25Ma^2,\quad M=\frac43\pi\rho a^3$$
@途中式
球（体積密度 $\rho$）：球座標では軸からの距離が $r\sin\theta$ なので
$$\begin{aligned}&I_z=\rho\int_0^a\int_0^\pi\int_0^{2\pi}r^4\sin^3\theta\,\dd\varphi\,\dd\theta\,\dd r\\&=\frac{8\pi\rho a^5}{15}=\frac25Ma^2\end{aligned}$$

# 大問7 | 球の重力ポテンシャル
密度 $\rho(\bm r)$ の物体と質量 $m$ の質点との万有引力のポテンシャルは
$$U(\bm R)=-Gm\iiint_V\frac{\rho(\bm r)}{|\bm R-\bm r|}\,\dd V$$
で与えられる。一様密度 $\rho$、半径 $a$ の球についてこの積分を実行し、球の中心から距離 $R$ にある質点のポテンシャル $U(R)$ を求めよ。球対称性から質点を $z$ 軸上の点 $(0,0,R)$ に置いてよい。
@解答
$M=\frac43\pi\rho a^3$ とおくと、
外側 $R\ge a$ では
$$U(R)=-\frac{GMm}R$$
内部 $0\le R\le a$ では
$$U(R)=-\frac{GMm}{2a^3}(3a^2-R^2)$$
@途中式
球座標で積分点 $\bm r$ を $r,\theta,\varphi$ とすると、質点 $\bm R=(0,0,R)$ との距離は $\sqrt{R^2+r^2-2Rr\cos\theta}$。
$$U(R)=-2\pi Gm\rho\int_0^ar^2\,\dd r\int_0^\pi\frac{\sin\theta\,\dd\theta}{\sqrt{R^2+r^2-2Rr\cos\theta}}.$$
角度積分は $\displaystyle\frac2{\max(R,r)}$ なので
$$U(R)=-4\pi Gm\rho\int_0^a\frac{r^2}{\max(R,r)}\,\dd r.$$
内部 $0\le R\le a$ では $r=R$ で積分を分け、
$$\begin{aligned}&U(R)=-4\pi Gm\rho\left(\int_0^R\frac{r^2}R\,\dd r+\int_R^ar\,\dd r\right)\\&=-\frac{GMm}{2a^3}(3a^2-R^2).\end{aligned}$$
@解説
両式は $R=a$ で一致する（$R=0$ は極限による）。
