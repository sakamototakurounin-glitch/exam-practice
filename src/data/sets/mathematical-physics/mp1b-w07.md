---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 重積分・線積分・面積分
session: 7
course: 物理数学1B
title: 第7週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=4@78.3-90.0, 宿題=5@4.8-48.7
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=14@19.4-95.7, 宿題=15@4.9-44.7
answers: pdf
important: q5 q8
---

# 大問1 | 線積分
始点 $(0,0)$、終点 $(1,1)$ を結ぶ3つの経路 $C_1,C_2,C_3$ に沿って
$$I=\int_C(x\,\dd x+x\,\dd y)$$
を求めよ。$C_1:(0,0)\to(1,0)\to(1,1)$、$C_2$：2点を結ぶ直線、$C_3:(0,0)\to(0,1)\to(1,1)$ とする。
@解答
$$I_1=\frac32,\quad I_2=1,\quad I_3=\frac12$$
@途中式
各経路を区間に分けて積分する。

$C_1:(0,0)\to(1,0)\to(1,1)$、
$$I_1=\int_0^1x\,\dd x+\int_0^11\,\dd y=\frac32$$
$C_2:(x,y)=(t,t)$、
$$I_2=\int_0^1(t+t)\,\dd t=1$$
$C_3:(0,0)\to(0,1)\to(1,1)$、
$$I_3=0+\int_0^1x\,\dd x=\frac12$$
@解説
同じ始点と終点でも一般には線積分が経路によって異なる。

# 大問2 | 線積分
曲線 $C$ が $\bm r(t)=(t,t^2+1)$（$0\le t\le1$）で表されるとき、線積分
$$\int_C\left[2(x^2-y)\,\dd x+(y^2+x)\,\dd y\right]$$
を計算せよ。
@解答
$1$
@途中式
$x=t,\ y=t^2+1$ から $\dd x=\dd t,\ \dd y=2t\,\dd t$。
$$\begin{aligned}I&=\int_0^1\{2[t^2-(t^2+1)]+[(t^2+1)^2+t]2t\}\,\dd t\\&=\int_0^1(2t^5+4t^3+2t^2+2t-2)\,\dd t=1\end{aligned}$$

# 大問3 | 弧長による線積分
$\bm r(t)=(\cos t,\sin t)$（$0\le t\le\pi/2$）で表される4分円 $C$ に沿って $\displaystyle\int_Cxy^3\,\dd s$ を計算せよ。
@解答
$\displaystyle\frac14$
@途中式
$x=\cos t,\ y=\sin t$、速さは $\sqrt{\sin^2t+\cos^2t}=1$ なので $\dd s=\dd t$。
$$\int_Cxy^3\,\dd s=\int_0^{\pi/2}\cos t\sin^3t\,\dd t=\left[\frac{\sin^4t}4\right]_0^{\pi/2}=\frac14$$

# 大問4 | 面積分
平面 $2x+2y+z=2$ が3つの座標軸と交わる点を結ぶ三角形を $S$ とする。$\phi(x,y,z)=4x+2y+z$ について $\displaystyle\iint_S\phi\,\dd S$ を求めよ。
@解答
$4$
@途中式
斜平面を $z=2-2x-2y$ とする。射影領域は $D=\{x,y\ge0,\ x+y\le1\}$。
$$\sqrt{1+z_x^2+z_y^2}=3,\quad\phi(x,y,2-2x-2y)=2x+2.$$
したがって
$$\iint_S\phi\,\dd S=3\int_0^1\int_0^{1-x}(2x+2)\,\dd y\,\dd x=4$$

# 大問5 | 弧長による線積分
曲線 $C:y=2\sqrt x$ に沿って、$x=0$ から $x=3$ まで $\displaystyle\int_Cy\,\dd s$ を求めよ。
@解答
$\displaystyle\frac{28}3$
@途中式
$y=2\sqrt x$ から $y'=1/\sqrt x$（$x>0$）。よって
$$\begin{aligned}\int_Cy\,\dd s&=\int_0^32\sqrt x\sqrt{1+\frac1x}\,\dd x=2\int_0^3\sqrt{x+1}\,\dd x\\&=\frac43(4^{3/2}-1)=\frac{28}3\end{aligned}$$
@解説
$x=0$ は広義積分として極限をとればよく、変形後の被積分関数は連続である。

# 大問6 | 3次元の線積分
ベクトル場
$$\bm A=(x^2-yz)\ih+(y+xz)\jh+(1-xyz^2)\kh$$
について、始点 $(0,0,0)$ から終点 $(1,1,1)$ まで、次の3経路に沿う線積分 $\displaystyle\int_C\bm A\cdot\dd\bm r$ を計算せよ。

## (i)
$C_1:(x,y,z)=(t,t^2,t^3)$、$0\le t\le1$。
@解答
$\displaystyle\frac74$
@途中式
線積分は $\displaystyle I=\int_C(A_x\,\dd x+A_y\,\dd y+A_z\,\dd z)$。$\bm r(t)=(t,t^2,t^3)$ で代入すると
$$I_1=\int_0^1(-3t^{11}+t^5+2t^3+4t^2)\,\dd t=\frac74$$

## (ii)
$C_2:(0,0,0)\to(0,0,1)\to(0,1,1)\to(1,1,1)$（各区間は直線）。
@解答
$\displaystyle\frac56$
@途中式
3つの直線区間を $z$、$y$、$x$ の順に積分する。$x=y=0$ で $A_z=1$、$x=0,z=1$ で $A_y=y$、$y=z=1$ で $A_x=x^2-1$。したがって
$$\begin{aligned}&I_2=\int_0^11\,\dd z+\int_0^1y\,\dd y+\int_0^1(x^2-1)\,\dd x\\&=1+\frac12-\frac23=\frac56\end{aligned}$$

## (iii)
$C_3:(0,0,0)\to(1,1,1)$（直線）。
@解答
$\displaystyle\frac{49}{30}$
@途中式
$\bm r(t)=(t,t,t)$ とおくと $\dd\bm r=(1,1,1)\,\dd t$ だから
$$I_3=\int_0^1(-t^4+t^2+t+1)\,\dd t=\frac{49}{30}$$

# 大問7 | 面積分
平面 $2x+2y+z=4$ が座標軸と交わる点を $A,B,C$ とし、これらを結ぶ三角形を $S$ とする。

## (i)
$\phi=x^2+2y-2z+4$ について、$\displaystyle\iint_S\phi\,\dd S$ を求めよ。
@解答
$20$
@途中式
平面は $z=4-2x-2y$、射影三角形は $D=\{x,y\ge0,\ x+y\le2\}$。面積倍率は $\sqrt{1+(-2)^2+(-2)^2}=3$。

$\phi=x^2+2y-2(4-2x-2y)+4=x^2+4x+6y-4$ なので
$$\iint_S\phi\,\dd S=3\int_0^2\int_0^{2-x}(x^2+4x+6y-4)\,\dd y\,\dd x=20$$

## (ii)
$\bm A=(z,x,y)$ について、$\displaystyle\iint_S\bm A\cdot\bm n\,\dd S$ を求めよ。ただし $\bm n$ は $S$ の単位法線ベクトルである。
@解答
$\displaystyle\frac{28}3$（上向きの法線を選んだ場合）
@途中式
上向きの法線を選ぶと $\bm n\,\dd S=(2,2,1)\,\dd x\,\dd y$。したがって
$$\begin{aligned}\iint_S\bm A\cdot\bm n\,\dd S&=\int_0^2\int_0^{2-x}(2z+2x+y)\,\dd y\,\dd x\\&=\int_0^2\int_0^{2-x}(8-2x-3y)\,\dd y\,\dd x=\frac{28}3\end{aligned}$$
@解説
下向きに選ぶなら答えは $-28/3$。問題文に向きの指定がないため、向きを明記する。

# 大問8 | 曲面積
$z=2-x^2-y^2$ の $z>0$ の部分を $S$ とするとき、$\displaystyle\iint_S\dd S$ を求めよ。
@解答
$\displaystyle\frac{13\pi}3$
@途中式
$z=2-x^2-y^2$、$D:x^2+y^2<2$ より $z_x=-2x,z_y=-2y$。極座標で
$$\begin{aligned}\iint_S\dd S&=\iint_D\sqrt{1+4x^2+4y^2}\,\dd x\,\dd y\\&=2\pi\int_0^{\sqrt2}r\sqrt{1+4r^2}\,\dd r=\frac\pi6\left[(1+4r^2)^{3/2}\right]_0^{\sqrt2}\\&=\frac\pi6(27-1)=\frac{13\pi}3\end{aligned}$$
