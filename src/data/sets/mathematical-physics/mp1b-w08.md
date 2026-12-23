---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 勾配・発散・回転・ラプラシアン
session: 8
course: 物理数学1B
title: 第8週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=5@48.7-88.2
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=15@44.7-95.1, 宿題=16@4.8-44.5
answers: pdf
important: q1 q2 q4 q6
---

# 大問1 | ベクトル場の図示
平面上の次の6つのベクトル場をそれぞれ図示せよ。
$$\begin{gathered}(x,y),\quad(y/2,x/2),\quad(x/2,-y/2),\\(y,-x),\quad(x,-1/2),\quad(xy,x^2/2).\end{gathered}$$
@解答
![6つのベクトル場の概形。上の段から順に、(x,y) と (y/2,x/2)、(x/2,-y/2) と (y,-x)、(x,-1/2) と (xy,x²/2)](mathematical-physics/mp1b-vector-fields.png)
@途中式
各点 $(x,y)$ に矢印 $(A_x,A_y)$ を配置すればよい。図は $x,y\in\{-1,0,1\}$ の格子点から描いた概形である（矢印は場の大きさに比例）。
@解説
最初は原点からの放射状、4つ目は時計回り、5つ目は全域で下向き成分を持つ。矢印の方向・長さは代入したベクトルの成分から決まる。

# 大問2 | 勾配と等高線
平面上の5つの関数
$$f(x,y)=\frac{x^2+y^2}2,\quad\frac{xy}2,\quad\frac{x^2-y^2}4,\quad\frac{x^2-y}2,\quad\frac{x^2y}2$$
の勾配 $\nabla f$ を計算せよ。また、$\nabla f$ が等高線 $f=h$ の接線に垂直で、$f$ が増加する向きを指すことを示せ。
@解答
$$\begin{gathered}\nabla f=(x,y),\quad(y/2,x/2),\quad(x/2,-y/2),\\(x,-1/2),\quad(xy,x^2/2)\end{gathered}$$
@途中式
5つの勾配を順に計算すると上の式になる。

等高線上の滑らかな曲線 $\bm r(t)$ では $f(\bm r(t))=h$（一定）。両辺を微分すると
$$\frac{\dd}{\dd t}f(\bm r(t))=\nabla f\cdot\dot{\bm r}(t)=0.$$
よって勾配は接線に垂直。単位方向 $\bm u$ への方向微分は $\nabla f\cdot\bm u\le|\nabla f|$ だから、$\nabla f\ne0$ なら最も増える向きは勾配の方向。

# 大問3 | 勾配と等位面
3次元の次の5つの関数 $F(x,y,z)$ の勾配を計算せよ。また、等位面 $F=0$ 上の曲線の接線に $\nabla F$ が垂直で、$F$ が増える向きを指すことを示せ。
$$\begin{gathered}F=\tfrac12(x^2+y^2)-z,\quad xy-z,\quad\tfrac12(x^2-y^2)-z,\\x^2-y-z,\quad x^2y-z.\end{gathered}$$
@解答
$$\begin{gathered}\nabla F=(x,y,-1),\quad(y,x,-1),\quad(x,-y,-1),\\(2x,-1,-1),\quad(2xy,x^2,-1)\end{gathered}$$
@途中式
順に偏微分すると上の式になる。

等位面上を動く曲線 $\bm r(t)$ では $F(\bm r(t))=0$。微分して $\nabla F\cdot\dot{\bm r}=0$ を得る。方向微分の最大値は $|\nabla F|$ なので、非零の勾配は増加方向を向く。

# 大問4 | r の関数の勾配
$r=\sqrt{x^2+y^2+z^2}$ のとき、$\nabla r,\ \nabla(1/r),\ \nabla f(r)$ を求めよ。
@解答
$$\nabla r=\frac{\bm r}r,\quad\nabla(1/r)=-\frac{\bm r}{r^3},\quad\nabla f(r)=f'(r)\frac{\bm r}r$$
@途中式
$\partial_xr=x/r$ などを使う。$r>0$ で上の式が成り立つ。

# 大問5 | 2つの点電荷
点 $(0,0,a)$ に電荷 $+q$、点 $(0,0,-a)$ に電荷 $-q$ がある。静電ポテンシャル $\phi$ と電場 $\bm E=-\nabla\phi$ を求めよ。
@解答
$\bm a=(0,0,a)$ と $k=1/(4\pi\varepsilon_0)$ を使う。
$$\phi(\bm r)=kq\left(\frac1{|\bm r-\bm a|}-\frac1{|\bm r+\bm a|}\right)$$

$$\bm E(\bm r)=kq\left[\frac{\bm r-\bm a}{|\bm r-\bm a|^3}-\frac{\bm r+\bm a}{|\bm r+\bm a|^3}\right]$$
@途中式
正電荷と負電荷の電位の和より $\phi$ を得る。

$\nabla_{\bm r}|\bm r\mp\bm a|^{-1}=-(\bm r\mp\bm a)|\bm r\mp\bm a|^{-3}$ から $\bm E$ を得る。
@解説
電荷の位置では式は特異になる。

# 大問6 | 電気双極子
$\bm p=(p_x,p_y,p_z)$ が定ベクトルのとき、$\displaystyle\nabla\left(\frac{\bm p\cdot\bm r}{r^3}\right)$ を $\bm p,\bm r,r$ で表せ。さらに電気双極子の電位
$$\phi=\frac1{4\pi\varepsilon_0}\frac{\bm p\cdot\rh}{r^2}$$
から電場 $\bm E=-\nabla\phi$ を $\bm p,\rh,r$ で表せ。ただし $\rh=\bm r/r$。
@解答
$$\nabla\left(\frac{\bm p\cdot\bm r}{r^3}\right)=\frac{\bm p}{r^3}-\frac{3(\bm p\cdot\bm r)\bm r}{r^5}$$

$$\bm E=\frac1{4\pi\varepsilon_0r^3}\{3(\bm p\cdot\rh)\rh-\bm p\}$$
@途中式
積の微分で $\nabla(\bm p\cdot\bm r)=\bm p$、$\nabla r^{-3}=-3\bm r/r^5$。したがって1つ目の式を得る。

$\phi=k(\bm p\cdot\bm r)/r^3$ に代入して符号を反転すると、2つ目の式を得る。
