---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: グリーン・ガウス・ストークスの定理
session: 12
course: 物理数学1B
title: 第12週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=7@29.3-50.5
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=19@49.6-95.1
answers: pdf
important: q1 q2
---

# 大問1 | ガウスの定理
球面 $S:x^2+y^2+z^2=R^2$（$R>0$）と内部 $V$ を考える。$\bm A=\bm r=x\ih+y\jh+z\kh$ とし、
$$\iint_S\bm A\cdot\bm n\,\dd S=\iiint_V\nabla\cdot\bm A\,\dd V$$
を確かめよ（$\bm n$ は外向き）。
@解答
両辺とも $4\pi R^3$ で一致する。
@途中式
球面上で外向き単位法線は $\bm n=\bm r/R$。内積 $\bm r\cdot\bm n=R$ なので左辺は
$$\iint_S\bm A\cdot\bm n\,\dd S=R(4\pi R^2)=4\pi R^3.$$
右辺は $\nabla\cdot\bm A=3$、球の体積は $4\pi R^3/3$ だから
$$\iiint_V\nabla\cdot\bm A\,\dd V=3\cdot\frac{4\pi R^3}3=4\pi R^3.$$
よって一致する。

# 大問2 | ストークスの定理
ベクトル場 $\bm A=(-zy,zx,0)$ とし、放物面 $z=x^2+y^2$ の $z<R^2$ の部分を曲面 $S$ とする。$\bm n$ を $S$ 上の単位法線として
$$Q=\iint_S(\nabla\times\bm A)\cdot\bm n\,\dd S$$
を次の2つの方法で求めよ。法線の向きは選んだものを明記し、両方法で一致させよ。

## (i)
面積分を直接実行する。
@解答
$Q=2\pi R^4$（法線は上向き）
@途中式
法線を上向き（$z$ 成分正）に選ぶ。
$$\nabla\times\bm A=(-x,-y,2z),\qquad\bm n\,\dd S=(-2x,-2y,1)\,\dd x\,\dd y.$$
放物面上では $z=x^2+y^2$ なので
$$(\nabla\times\bm A)\cdot\bm n\,\dd S=4(x^2+y^2)\,\dd x\,\dd y.$$
射影領域 $x^2+y^2<R^2$ を極座標で積分して
$$Q=\int_0^{2\pi}\int_0^R4r^3\,\dd r\,\dd\theta=2\pi R^4.$$
@解説
法線を下向きに選ぶなら両方 $-2\pi R^4$ になる。

## (ii)
ストークスの定理で線積分に変換して求める。
@解答
$Q=2\pi R^4$（法線は上向き）
@途中式
次に境界円 $C$ を上から見て反時計回りに $\bm r(t)=(R\cos t,R\sin t,R^2)$、$0\le t\le2\pi$ とする。曲線上では
$$\begin{aligned}&\bm A=(-R^3\sin t,R^3\cos t,0),\quad\\&\dd\bm r=(-R\sin t,R\cos t,0)\,\dd t.\end{aligned}$$
したがってストークスの線積分でも
$$\oint_C\bm A\cdot\dd\bm r=\int_0^{2\pi}R^4\,\dd t=2\pi R^4.$$
@解説
法線を下向きに選ぶなら両方 $-2\pi R^4$ になる。
