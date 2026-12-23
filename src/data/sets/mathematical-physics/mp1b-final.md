---
subject: mathematical-physics
category: past
year: 2025
exam: 期末試験
course: 物理数学1B
title: 2025年度 物理数学1B 期末試験
pdf: 問題 | mathematical-physics/mp1b-final.pdf | 1
pdf: 解答 | mathematical-physics/mp1b-final.pdf | 2-3
answers: pdf
---

試験時間：60分

# 大問1 | スカラー場
次の関係を満たすスカラー場 $\phi(\bm r)$ を求めよ。
$$\nabla\phi=\bm A=xy^2\bm i+x^2y\bm j+z^3\bm k$$
@解答
$$\phi=\frac12x^2y^2+\frac14z^4+C$$
@途中式
勾配の成分を比較すると、
$$\frac{\partial\phi}{\partial x}=xy^2,\quad\frac{\partial\phi}{\partial y}=x^2y,\quad\frac{\partial\phi}{\partial z}=z^3$$
第1式を $x$ で積分すると $\phi=x^2y^2/2+f(y,z)$。第2式と比較して $f$ の $y$ 偏微分は0となるので、$f$ は $z$ のみの関数である。第3式から $f$ を積分する（$C$ は任意定数）。

# 大問2 | 発散・回転・ラプラシアン
3次元ベクトル場 $\bm A$ の発散、回転、ラプラシアンを計算せよ。
$$\bm A=(y^2z^2,\ x^2z^2,\ x^2y^2+z^2)$$
@解答
$$\begin{aligned}\nabla\cdot\bm A&=2z\\\nabla\times\bm A&=\bigl(2x^2(y-z),\ 2y^2(z-x),\ 2z^2(x-y)\bigr)\\\nabla^2\bm A&=2\bigl(y^2+z^2,\ x^2+z^2,\ x^2+y^2+1\bigr)\end{aligned}$$
@途中式
発散は各成分を対応する座標で偏微分して足す。
$$\nabla\cdot\bm A=\frac{\partial(y^2z^2)}{\partial x}+\frac{\partial(x^2z^2)}{\partial y}+\frac{\partial(x^2y^2+z^2)}{\partial z}=2z$$
回転は次の成分表示を用いる。
$$\nabla\times\bm A=\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z},\ \frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x},\ \frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)$$
ベクトル場のラプラシアンは各成分にラプラシアンを作用させればよい。
$$\nabla^2\bm A=(\nabla^2A_x,\nabla^2A_y,\nabla^2A_z)$$

# 大問3 | スカラー場の勾配
$\bm p$ が定ベクトルのとき、2次元ベクトル場
$$\bm p=(p_x,p_y),\qquad\bm A=\nabla\left(\frac{\bm p\cdot\bm r}{r^2}\right)$$
を計算せよ（$\bm p$、$\bm r$ ベクトルおよび $r$ で表せ）。ただし、
$$\bm r=x\bm i+y\bm j,\quad r=|\bm r|$$
@解答
$$\bm A=\frac{\bm p}{r^2}-\frac{2(\bm p\cdot\bm r)\bm r}{r^4}$$
@途中式
積の微分法と、$\bm p$ が定ベクトルであることを利用する（$r\ne0$）。
$$\begin{gathered}\nabla(\bm p\cdot\bm r)=\nabla(p_xx+p_yy)=\bm p,\\\nabla(r^{-2})=-2r^{-4}\bm r\end{gathered}$$
$$\bm A=r^{-2}\nabla(\bm p\cdot\bm r)+(\bm p\cdot\bm r)\nabla(r^{-2})$$

# 大問4 | 長方形板の慣性モーメント
図のような質量 $M$、縦横の長さ $b$、$a$ の一様な密度の長方形の薄い板がある。板の中心を通り、面に垂直な軸のまわりの慣性モーメントを計算せよ。
ヒント：面密度を $\sigma$ として
$$I=\iint(x^2+y^2)\,dm$$
![中心を原点として横向きに x 軸、上向きに y 軸をとった長方形の板。縦の長さが b、横の長さが a](mathematical-physics/mp1b-final-plate.png)
@解答
$$I=\frac M{12}(a^2+b^2)$$
@途中式
面密度 $\sigma=M/(ab)$、微小質量 $dm=\sigma\,dxdy$。回転軸からの距離の二乗は $x^2+y^2$ である。板の中心を原点として、
$$\begin{aligned}I&=\frac M{ab}\int_{-b/2}^{b/2}\int_{-a/2}^{a/2}(x^2+y^2)\,dx\,dy\\&=\frac M{ab}\left(\frac{ba^3}{12}+\frac{ab^3}{12}\right)\end{aligned}$$

# 大問5 | らせん運動
らせん運動（$p$、$u$、$\omega$ は定数、$t$ は時間）
$$\bm r(t)=p\cos\omega t\,\bm i+p\sin\omega t\,\bm j+ut\,\bm k\qquad(p>0)$$
を考える。

## (1)
速度ベクトル $\bm v(t)$、加速度ベクトル $\bm a(t)$ を計算せよ。
@解答
$$\begin{aligned}\bm v(t)&=(-p\omega\sin\omega t,\ p\omega\cos\omega t,\ u)\\\bm a(t)&=(-p\omega^2\cos\omega t,\ -p\omega^2\sin\omega t,\ 0)\end{aligned}$$
@途中式
位置ベクトルを時間で1回、2回微分する。

## (2)
運動の軌跡の単位接線ベクトル $\bm t(t)$、単位主法線ベクトル $\bm n(t)$ を求めよ。
@解答
$$\begin{aligned}\bm t(t)&=\frac{(-p\omega\sin\omega t,\ p\omega\cos\omega t,\ u)}{\sqrt{p^2\omega^2+u^2}}\\\bm n(t)&=(-\cos\omega t,\ -\sin\omega t,\ 0)\quad(\omega\ne0)\end{aligned}$$
@途中式
速さは一定であり、$\bm v$ と $\bm a$ は直交する。
$$|\bm v|=\sqrt{p^2\omega^2+u^2},\qquad\bm v\cdot\bm a=0$$
したがって単位接線は $\bm v/|\bm v|$、主法線は加速度の向きに一致する。
@解説
$\omega=0$、$u\ne0$ なら直線運動となり、曲率は0（曲率半径は無限大）、主法線は定まらない。$\omega=u=0$ なら静止しており、単位接線も定まらない。

## (3)
運動の軌跡の曲率半径 $\rho$ を求めよ。
@解答
$$\rho=\frac{|\bm v|^2}{|\bm a|}=\frac{p^2\omega^2+u^2}{p\omega^2}\qquad(\omega\ne0)$$
@途中式
加速度の大きさが $v^2/\rho$ に等しいことを用いる。
@解説
$\omega=0$、$u\ne0$ なら直線運動となり、曲率は0（曲率半径は無限大）、主法線は定まらない。$\omega=u=0$ なら静止しており、単位接線も定まらない。

# 大問6 | ガウスの定理と楕円体
楕円体の表面を $S$、内部を $V$ とする。
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\qquad(a,b,c>0)$$
ベクトル場 $\bm A=\bm r=x\bm i+y\bm j+z\bm k$ とし、ガウスの定理を使って面積分
$$\iint_S\bm A\cdot\bm n\,dS$$
を求めよ。$\bm n$ は $S$ 上の単位法線ベクトルで、閉曲面の外向きを向く。
次の手順に従え。

## (1)
ガウスの定理を書け。
@解答
$$\iint_S\bm A\cdot\bm n\,dS=\iiint_V\nabla\cdot\bm A\,dV$$
@途中式
ガウスの定理は、閉曲面 $S$ の外向き単位法線を $\bm n$ として、上の式になる。
ここでは $\bm A=(x,y,z)$ より、$\nabla\cdot\bm A=1+1+1=3$。

## (2)
$x=ar\sin\theta\cos\varphi$ などと置き、ヤコビアンを計算せよ。
@解答
$$J=\left|\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}\right|=abc\,r^2\sin\theta$$
@途中式
次のように変数変換する。
$$\begin{gathered}x=ar\sin\theta\cos\varphi,\quad y=br\sin\theta\sin\varphi,\\z=cr\cos\theta\end{gathered}$$
単位球の位置を $\bm q$ とおくと、ヤコビアンは各方向への拡大率 $abc$ と球座標のヤコビアンの積になる。球座標のヤコビアンは次のように求まる。
$$\bm q=(r\sin\theta\cos\varphi,\ r\sin\theta\sin\varphi,\ r\cos\theta)$$
$$\frac{\partial\bm q}{\partial\theta}\times\frac{\partial\bm q}{\partial\varphi}=r^2\sin\theta\frac{\partial\bm q}{\partial r},\qquad\left|\frac{\partial\bm q}{\partial r}\right|=1$$
$$J=abc\left|\frac{\partial\bm q}{\partial r}\cdot\left(\frac{\partial\bm q}{\partial\theta}\times\frac{\partial\bm q}{\partial\varphi}\right)\right|=abc\,r^2\sin\theta$$

## (3)
ヤコビアンを使って、積分式を書け。
@解答
$$\iint_S\bm A\cdot\bm n\,dS=3abc\int_0^{2\pi}\int_0^\pi\int_0^1r^2\sin\theta\,dr\,d\theta\,d\varphi$$
@途中式
領域は $0\leqq r\leqq1$、$0\leqq\theta\leqq\pi$、$0\leqq\varphi\leqq2\pi$ である。

## (4)
積分を計算せよ。
@解答
$$3abc\cdot\frac13\cdot2\cdot2\pi=4\pi abc$$
@途中式
各変数の積分を計算すると、上の式になる。

# 大問7 | 記述
14週目「ベクトル解析の応用　輻射圧　相対論　トポロジー　電磁気学」について感想を書け（2行以上）。疑問・質問なども可。
@解答
記述例（正解は一つに限らない）：
ガウスの定理を使うことで、電場の閉曲面を通る流束と内部の電荷を結び付けられる点が興味深かった。ベクトル解析が電磁気学の法則を簡潔に表現するための道具になることが分かった。
