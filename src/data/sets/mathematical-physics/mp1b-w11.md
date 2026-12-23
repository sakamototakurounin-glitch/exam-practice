---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: グリーン・ガウス・ストークスの定理
session: 11
course: 物理数学1B
title: 第11週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=6@59.8-95.1, 宿題=7@4.8-29.3
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=18@4.5-93.8, 宿題=19@4.8-49.6
answers: pdf
important: q3 q7
---

# 大問1 | グリーンの定理
閉曲線 $C$ は $(0,0)$ から $(1,1)$ まで曲線 $y=x^2$ を進み、続いて直線 $y=x$ を通って $(0,0)$ に戻る。次の線積分に関してグリーンの定理を確かめよ。
$$I=\oint_C\{(xy-y^2)\,\dd x+x^2\,\dd y\}.$$
@解答
両辺とも $\displaystyle\frac{13}{60}$ で一致する。
@途中式
$P=xy-y^2,\ Q=x^2$ なので $\partial_xQ-\partial_yP=2x-(x-2y)=x+2y$。領域は $D=\{0\le x\le1,\ x^2\le y\le x\}$、境界は反時計回り。グリーンの右辺は
$$\begin{aligned}&\iint_D(x+2y)\,\dd x\,\dd y\\&=\int_0^1\int_{x^2}^x(x+2y)\,\dd y\,\dd x=\frac{13}{60}.\end{aligned}$$
左辺も経路を2つに分ける。下側 $y=x^2$ を $(0,0)\to(1,1)$ の順に積分すれば
$$\begin{aligned}&I_1=\int_0^1\{(x^3-x^4)+x^2(2x)\}\,\dd x\\&=\int_0^1(3x^3-x^4)\,\dd x=\frac{11}{20}.\end{aligned}$$
上側 $y=x$ は $(1,1)\to(0,0)$ なので
$$I_2=\int_1^0\{(x^2-x^2)+x^2\}\,\dd x=-\frac13.$$
したがって $I=11/20-1/3=13/60$ で一致する。

# 大問2 | 面積の公式
閉曲線 $C$ に囲まれた平面領域 $D$ の面積 $|D|$ が
$$|D|=\frac12\oint_C(x\,\dd y-y\,\dd x)$$
で表されることを示せ（$C$ は正向き）。
@解答
$$|D|=\iint_D1\,\dd x\,\dd y=\frac12\oint_C(x\,\dd y-y\,\dd x)$$
@途中式
グリーンの定理で $P=-y/2,\ Q=x/2$ と選べば
$$\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=\frac12-(-\frac12)=1.$$

# 大問3 | ガウスの定理
辺の長さ1の立方体 $V:0\le x,y,z\le1$ の表面を閉曲面 $S$ とする。ベクトル場
$$\bm A=2xz\,\ih+xy\,\jh-xz^2\,\kh$$
について、$\displaystyle I=\iint_S\bm A\cdot\bm n\,\dd S$ を直接計算し、ガウスの定理を確かめよ。$\bm n$ は外向き単位法線とする。
@解答
$\displaystyle\iint_S\bm A\cdot\bm n\,\dd S=1$、$\displaystyle\iiint_V\nabla\cdot\bm A\,\dd V=1$ で一致する。
@途中式
各面の外向き法線を用いれば、面積分は $x=1$ の面が $1$、$y=1$ が $1/2$、$z=1$ が $-1/2$、$x=0,y=0,z=0$ がいずれも $0$。例として $x=1$ では
$$\iint_{x=1}\bm A\cdot\bm n\,\dd S=\int_0^1\int_0^12z\,\dd y\,\dd z=1.$$
したがって左辺は $\displaystyle\iint_S\bm A\cdot\bm n\,\dd S=1$。一方、発散は $\nabla\cdot\bm A=2z+x-2xz$。よって
$$\begin{aligned}&\iiint_V(2z+x-2xz)\,\dd V\\&=\int_0^1\int_0^1\int_0^1(2z+x-2xz)\,\dd x\,\dd y\,\dd z=1.\end{aligned}$$
両辺が一致し、ガウスの定理を確認できる。

# 大問4 | 体積の公式
閉曲面 $S$ に囲まれる立体領域 $V$ の体積が
$$|V|=\frac13\iint_S\bm r\cdot\bm n\,\dd S$$
で与えられることを示せ。
@解答
$$|V|=\frac13\iint_S\bm r\cdot\bm n\,\dd S$$
@途中式
位置ベクトル $\bm r=(x,y,z)$ の発散は $\nabla\cdot\bm r=3$。ガウスの定理から
$$\iint_S\bm r\cdot\bm n\,\dd S=\iiint_V3\,\dd V=3|V|.$$

# 大問5 | 連続の式
流体の密度 $\rho(x,y,z,t)$、速度 $\bm v(x,y,z,t)$ とする。質量のわき出し・吸い込みがないとき、連続の式（質量保存則）
$$\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\bm v)=0$$
が成立することを示せ。
@解答
$$\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\bm v)=0$$
@途中式
時間に依存しない任意の領域 $V$ の質量は $\displaystyle M(t)=\iiint_V\rho\,\dd V$。領域から単位時間に出る質量は $\displaystyle\iint_{\partial V}\rho\bm v\cdot\bm n\,\dd S$。湧き出し・吸い込みがなければ
$$\frac{\dd M}{\dd t}=-\iint_{\partial V}\rho\bm v\cdot\bm n\,\dd S.$$
ガウスの定理で右辺を体積積分に変えると
$$\iiint_V\left(\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\bm v)\right)\dd V=0.$$
任意の領域で成立するので被積分関数は零、すなわち連続の式が成り立つ。

# 大問6 | ストークスからグリーンへ
ストークスの定理を $xy$ 平面上で考えることにより、平面におけるグリーンの定理を導け。
@解答
$$\oint_C(P\,\dd x+Q\,\dd y)=\iint_D(\partial_xQ-\partial_yP)\,\dd x\,\dd y$$
@途中式
$xy$ 平面上の領域 $D$ と、その正向きの境界 $C$ を考える。$\bm A=(P,Q,0)$、$\bm n=(0,0,1)$ をストークスの定理に入れる。
$$\begin{aligned}&\oint_C\bm A\cdot\dd\bm r=\oint_C(P\,\dd x+Q\,\dd y),\quad\\&(\nabla\times\bm A)\cdot\bm n=\partial_xQ-\partial_yP.\end{aligned}$$
これより上の式を得る。これがグリーンの定理。

# 大問7 | ストークスの定理
半球 $S:x^2+y^2+z^2=1,\ z\ge0$ と、その縁の円 $C:x^2+y^2=1,z=0$ を考える。ベクトル場
$$\bm A=(2x-y)\ih-yz^2\jh-y^2z\kh$$
についてストークスの定理を確かめよ。
@解答
面積分・線積分とも $\pi$ で一致する。
@途中式
$\bm A=(2x-y,-yz^2,-y^2z)$ から
$$\nabla\times\bm A=(0,0,1).$$
球面の外向き法線に対応する面積分は $xy$ 平面への射影面積 $\pi$：
$$\iint_S(\nabla\times\bm A)\cdot\bm n\,\dd S=\iint_{x^2+y^2\le1}1\,\dd x\,\dd y=\pi.$$
境界を $\bm r(t)=(\cos t,\sin t,0)$（$0\le t\le2\pi$、上から見て反時計回り）とすると
$$\oint_C\bm A\cdot\dd\bm r=\int_0^{2\pi}(2\cos t-\sin t)(-\sin t)\,\dd t=\pi.$$
両者は一致する。

# 大問8 | 保存力
次の問いに答えよ。

## (i)
保存力の定義を述べよ。
@解答
保存力とは、そのする仕事が始点・終点だけで決まり、経路に依存しない力をいう。通常、あるスカラーポテンシャル $U$ を用いて $\bm F=-\nabla U$ と書ける（定義域の条件に注意）。

## (ii)
$\bm F=(4x^3y^2+2xz^2)\ih+(2x^4y+z^3)\jh+(3yz^2+2x^2z)\kh$ は保存力であるか調べよ。
@解答
保存力である。
@途中式
$\Psi(x,y,z)=x^4y^2+x^2z^2+yz^3$ とおくと
$$\begin{aligned}\nabla\Psi&=(4x^3y^2+2xz^2,\ 2x^4y+z^3,\\&\qquad3yz^2+2x^2z)=\bm F.\end{aligned}$$
したがって $\bm F=\nabla\Psi=-\nabla(-\Psi)$ だから保存力である。ポテンシャルは $U=-\Psi+\text{定数}$。

## (iii)
中心力 $\bm F=\bm rf(r)$ が保存力であることを示せ。
@解答
保存力である（$f$ が定義される領域で）。
@途中式
$\bm F=\bm rf(r)=rf(r)\eh_r$。$\displaystyle\Phi(r)=\int^rsf(s)\,\dd s$ とおくと $\nabla\Phi=\Phi'(r)\eh_r=rf(r)\eh_r=\bm F$。よってポテンシャル $U=-\Phi$ を持つ。
