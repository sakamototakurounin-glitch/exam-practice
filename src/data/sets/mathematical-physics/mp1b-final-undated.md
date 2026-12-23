---
subject: mathematical-physics
category: past
exam: 期末試験
course: 物理数学1B
title: 物理数学1B 期末試験（年度不明）
pdf: 問題 | mathematical-physics/mp1b-final-undated.pdf | 1-2
pdf: 解答 | mathematical-physics/mp1b-final-undated.pdf | 3-6
answers: pdf
---

# 大問1 | 発散と回転
3次元ベクトル場 $\bm v=(xy,yz,zx)$ の発散と回転を計算せよ。
@解答
$\nabla\cdot\bm v=x+y+z,\quad\nabla\times\bm v=(-y,-z,-x)$
@途中式
$$\nabla\cdot\bm v=\frac{\partial(xy)}{\partial x}+\frac{\partial(yz)}{\partial y}+\frac{\partial(zx)}{\partial z}$$
$$\begin{aligned}\nabla\times\bm v=\biggl(&\frac{\partial(zx)}{\partial y}-\frac{\partial(yz)}{\partial z},\ \frac{\partial(xy)}{\partial z}-\frac{\partial(zx)}{\partial x},\\&\frac{\partial(yz)}{\partial x}-\frac{\partial(xy)}{\partial y}\biggr)\end{aligned}$$

# 大問2 | 動径のみの関数
次の位置ベクトルおよびその大きさについて、以下の量を計算せよ（計算過程を明示する）。
$$\bm r=(x,y,z),\qquad r=\sqrt{x^2+y^2+z^2}$$

## (1)
$\nabla f(r)$
@解答
$\nabla f(r)=f'(r)\dfrac{\bm r}r=f'(r)\hat{\bm r}$
@途中式
連鎖律を用いる。$r>0$ において、
$$\frac{\partial f(r)}{\partial x}=f'(r)\frac{\partial r}{\partial x}=f'(r)\frac xr$$

## (2)
$\nabla\times(\bm rf(r))$
@解答
$\bm0$
@途中式
回転の積の微分法を用いる。位置ベクトルの回転は $\bm0$ であり、勾配は動径方向に平行なので、
$$\begin{aligned}\nabla\times(\bm rf(r))&=\nabla f(r)\times\bm r+f(r)\nabla\times\bm r\\&=\frac{f'(r)}r\bm r\times\bm r+\bm0=\bm0\end{aligned}$$

# 大問3 | 動径方向のベクトル場の発散
次の量を計算せよ。
$$\bm r=x\bm i+y\bm j+z\bm k,\qquad\nabla\cdot(\bm rf(r))$$
@解答
$\nabla\cdot(\bm rf(r))=3f(r)+rf'(r)$
@途中式
積の微分法を用い、$\nabla\cdot\bm r=3$ と第2問の結果を代入する。
$$\nabla\cdot(\bm rf(r))=f(r)\nabla\cdot\bm r+\bm r\cdot\nabla f(r)$$

# 大問4 | 回転と電気双極子
次のように定義し、以下に答えよ。
$$\bm r=(x,y,z),\qquad\hat{\bm r}=\bm r/r$$

## (1)
$\bm A$ を定ベクトルとして、次の量を計算せよ。
$$\bm A=(A_x,A_y,A_z),\qquad\nabla\times(\bm r\times\bm A)$$
@解答
$\nabla\times(\bm r\times\bm A)=(-2A_x,-2A_y,-2A_z)=-2\bm A$
@途中式
外積を成分表示して計算する。$\bm A$ は定ベクトルである。
$$\bm r\times\bm A=(yA_z-zA_y,\ zA_x-xA_z,\ xA_y-yA_x)$$

## (2)
電気双極子モーメント $\bm p$ が原点にあるときの電位
$$\Phi(\bm r)=\frac1{4\pi\varepsilon_0}\frac{\bm p\cdot\hat{\bm r}}{r^2}$$
について、$\bm E(\bm r)=-\nabla\Phi(\bm r)$ を計算し、$\bm p$、$r$、動径方向の単位ベクトルで表せ。
@解答
$$\bm E=\frac{3(\bm p\cdot\hat{\bm r})\hat{\bm r}-\bm p}{4\pi\varepsilon_0r^3}\qquad(r>0)$$
@途中式
電位を $\bm r$ ベクトルと動径 $r$ の式に書き換え、積の微分法を用いる。
$$\begin{gathered}\Phi=\frac1{4\pi\varepsilon_0}(\bm p\cdot\bm r)r^{-3},\\\nabla(\bm p\cdot\bm r)=\bm p,\quad\nabla r^{-3}=-3r^{-4}\hat{\bm r}\end{gathered}$$
$$\bm E=-\frac1{4\pi\varepsilon_0}\left(\frac{\bm p}{r^3}-\frac{3(\bm p\cdot\bm r)\hat{\bm r}}{r^4}\right)$$

# 大問5 | らせん運動
らせん運動（$a,u,\omega$ は定数、$t$ は時間）
$$\bm r(t)=a\cos\omega t\,\bm i+a\sin\omega t\,\bm j+ut\,\bm k\qquad(a>0)$$
において、速度ベクトル $\bm v(t)$、加速度ベクトル $\bm a(t)$ を計算せよ。また曲率半径 $\rho$ を求めよ。
@解答
$$\begin{aligned}\bm v(t)&=(-a\omega\sin\omega t,\ a\omega\cos\omega t,\ u)\\\bm a(t)&=(-a\omega^2\cos\omega t,\ -a\omega^2\sin\omega t,\ 0)\\\rho&=\frac{|\bm v|^2}{|\bm a|}=\frac{a^2\omega^2+u^2}{a\omega^2}\qquad(\omega\ne0)\end{aligned}$$
@途中式
速さは一定で、速度と加速度は直交する。よって曲率半径は $\rho=|\bm v|^2/|\bm a|$ となる。
@解説
$\omega=0,\ u\ne0$ なら直線運動となり曲率半径は無限大。$\omega=u=0$ なら静止する。

# 大問6 | 2次元極座標

## (1)
2次元極座標の動径方向・方位角方向の単位ベクトルを $xy$ 座標の単位ベクトル $\bm i,\bm j$ を用いて表せ。
@解答
$$\hat{\bm r}=\cos\theta\,\bm i+\sin\theta\,\bm j,\quad\hat{\bm\theta}=-\sin\theta\,\bm i+\cos\theta\,\bm j$$

## (2)
時刻 $t$ での位置が $x=at\cos\omega t,\ y=at\sin\omega t$（$a$ は定数）で表される2次元平面を運動する質点について、速度と加速度を次のように表す。
$$\bm v=v_r\hat{\bm r}+v_\theta\hat{\bm\theta},\qquad\bm a=a_r\hat{\bm r}+a_\theta\hat{\bm\theta}$$
このときの各成分を求めよ。
@解答
$v_r=a,\quad v_\theta=at\omega,\quad a_r=-at\omega^2,\quad a_\theta=2a\omega$
@途中式
$at>0$ の区間では $r=at,\ \theta=\omega t$。極座標での速度と加速度の公式を用いる。
$$v_r=\dot r,\quad v_\theta=r\dot\theta,\quad a_r=\ddot r-r\dot\theta^2,\quad a_\theta=r\ddot\theta+2\dot r\dot\theta$$
@解説
$at<0$ では $r=-at,\ \theta=\omega t+\pi$ なので、上の4成分はすべて符号が逆になる。$at=0$ では極座標の基底は一意に定まらない。

# 大問7 | 線積分
次の線積分を、$y=2\sqrt x$ で与えられる曲線 $C$ に沿って、$x=0$ から $x=3$ まで計算せよ。
$$\int_Cy\,\dd s$$
@解答
$\dfrac{28}3$
@途中式
$$\dd s=\sqrt{1+\left(\frac{\dd y}{\dd x}\right)^2}\,\dd x=\sqrt{1+\frac1x}\,\dd x$$
$$\int_Cy\,\dd s=\int_0^32\sqrt{x+1}\,\dd x=\left[\frac43(x+1)^{3/2}\right]_0^3=\frac{28}3$$
@解説
$x=0$ では $\dd s/\dd x$ が発散するが、$y\,\dd s/\dd x$ は有限となる。

# 大問8 | ベクトル場と等高線
$(x,y)$ 平面上の2次元ベクトル場 $\bm A(x,y)=(x/2,-y/2)$ を図示せよ。$\nabla\phi(x,y)=\bm A(x,y)$ となるスカラー場 $\phi(x,y)$ を求め、$\phi(x,y)=\text{const}$ の曲線群も重ねて図示せよ。
@解答
$\phi(x,y)=\dfrac{x^2-y^2}4+C$

![ベクトル場 A の矢印と φ の等高線。等高線は双曲線で、値0では直線 y=±x](mathematical-physics/mp1b-final-undated-field.png "矢印：ベクトル場　細線：等高線（C = 0 の例）")
@途中式
$\partial\phi/\partial x=x/2,\ \partial\phi/\partial y=-y/2$ を積分する。
等高線は $x^2-y^2=$ 定数（双曲線、定数 $0$ では直線 $y=\pm x$）。矢印は等高線に直交し、$\phi$ が増える向きを向く。

# 大問9 | 一様な球の慣性モーメント
半径 $R$、質量 $M$ の一様な密度 $\rho$ の球の重心を通る軸のまわりの慣性モーメントを3次元極座標による積分で計算せよ。次の手順に従え。

## (1)
動径 $r$、極角 $\theta$、方位角 $\varphi$ として、3次元極座標の体積要素を書け。
@解答
$\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$

## (2)
積分式を $xyz$ 直角座標で書き下せ。積分範囲も明示せよ。
@解答
$$\begin{aligned}I&=\rho\iiint_{x^2+y^2+z^2\le R^2}(x^2+y^2)\,\dd x\,\dd y\,\dd z\\&=\rho\int_{-R}^R\int_{-\sqrt{R^2-x^2}}^{\sqrt{R^2-x^2}}\int_{-\sqrt{R^2-x^2-y^2}}^{\sqrt{R^2-x^2-y^2}}(x^2+y^2)\,\dd z\,\dd y\,\dd x\end{aligned}$$
@途中式
球は回転対称なので、回転軸を $z$ 軸に選んでよい。回転軸からの距離の二乗は $x^2+y^2$。
$$\rho=\frac M{\frac43\pi R^3}=\frac{3M}{4\pi R^3}$$

## (3)
積分を3次元極座標に変換せよ。
@解答
$$I=\rho\int_0^{2\pi}\int_0^\pi\int_0^Rr^4\sin^3\theta\,\dd r\,\dd\theta\,\dd\varphi$$
@途中式
$x^2+y^2=r^2\sin^2\theta$ を代入する。

## (4)
積分を行い、結果を $R$ と $M$ を使って表せ。
@解答
$I=\dfrac25MR^2$
@途中式
各変数で積分する。$\sin^3\theta$ の積分は $\cos\theta=u$ と置けば計算できる。
$$\int_0^\pi\sin^3\theta\,\dd\theta=\int_{-1}^1(1-u^2)\,\dd u=\frac43$$
$$I=\frac{3M}{4\pi R^3}\cdot\frac{R^5}5\cdot\frac43\cdot2\pi=\frac25MR^2$$

# 大問10 | ストークスの定理
半球の表面を $S$、$S$ と $xy$ 面の作る円を $C$ とする。
$$\begin{gathered}S:\ x^2+y^2+z^2=1,\quad z\geqq0\\\bm A=(2x-y)\bm i+(-yz^2)\bm j+(-y^2z)\bm k\end{gathered}$$
とし、ストークスの定理を確かめよ。
@解答
線積分も面積分も $\pi$ となり、一致する。
$$\oint_C\bm A\cdot\dd\bm r=\iint_S(\nabla\times\bm A)\cdot\bm n\,\dd S=\pi$$
@途中式
半球面の法線を外向きにとる。境界の円の向きは $z$ 軸の正の向きから見て反時計回りである。
**線積分**：円 $C$ を角度 $\varphi$ で媒介変数表示すると、
$$\begin{gathered}\bm r(\varphi)=(\cos\varphi,\sin\varphi,0),\\\dd\bm r=(-\sin\varphi,\cos\varphi,0)\,\dd\varphi,\\\bm A|_C=(2\cos\varphi-\sin\varphi,0,0)\end{gathered}$$
$$\oint_C\bm A\cdot\dd\bm r=\int_0^{2\pi}(-2\sin\varphi\cos\varphi+\sin^2\varphi)\,\dd\varphi=\pi$$
**面積分**：回転を求めると $\nabla\times\bm A=(0,0,1)$。半径1の球面では、外向き単位法線の $z$ 成分が $\cos\theta$、面積要素が $\sin\theta\,\dd\theta\,\dd\varphi$ である。
$$\iint_S(\nabla\times\bm A)\cdot\bm n\,\dd S=\int_0^{2\pi}\int_0^{\pi/2}\cos\theta\sin\theta\,\dd\theta\,\dd\varphi=\pi$$

# 大問11 | ガウスの定理と楕円体
楕円体の表面を $S$、内部を $V$ とする。
$$\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1\qquad(a,b,c>0)$$
ベクトル場 $\bm A=\bm r=x\bm i+y\bm j+z\bm k$ とし、ガウスの定理を使って面積分
$$\iint_S\bm A\cdot\bm n\,\dd S$$
を求めよ。ここで $\bm n$ は $S$ 上の外向き単位法線ベクトルである。次の手順に従え。

## (1)
ガウスの定理を書け。
@解答
$$\iint_S\bm A\cdot\bm n\,\dd S=\iiint_V\nabla\cdot\bm A\,\dd V$$
@解説
$\bm A=(x,y,z)$ の発散は $3$ である。

## (2)
$x=ar\sin\theta\cos\varphi$ などと置き、ヤコビアンを計算せよ。
@解答
$$J=\left|\frac{\partial(x,y,z)}{\partial(r,\theta,\varphi)}\right|=abc\,r^2\sin\theta$$
@途中式
次の変数変換を行う。
$$x=ar\sin\theta\cos\varphi,\quad y=br\sin\theta\sin\varphi,\quad z=cr\cos\theta$$
単位球の位置ベクトルを $\bm q$ とすると、楕円体への変換は各座標の $a,b,c$ 倍の拡大である。球座標の各偏微分の外積・内積を使えば、
$$\begin{gathered}\bm q=(r\sin\theta\cos\varphi,\ r\sin\theta\sin\varphi,\ r\cos\theta)\\\frac{\partial\bm q}{\partial\theta}\times\frac{\partial\bm q}{\partial\varphi}=r^2\sin\theta\frac{\partial\bm q}{\partial r},\qquad\left|\frac{\partial\bm q}{\partial r}\right|=1\end{gathered}$$

## (3)
ヤコビアンを使って、積分式を書け。
@解答
$$\iint_S\bm A\cdot\bm n\,\dd S=3abc\int_0^{2\pi}\int_0^\pi\int_0^1r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$$
@途中式
領域は $0\leqq r\leqq1,\ 0\leqq\theta\leqq\pi,\ 0\leqq\varphi\leqq2\pi$。

## (4)
積分を計算せよ。
@解答
$3abc\cdot\dfrac13\cdot2\cdot2\pi=4\pi abc$

# 大問12 | 原点に特異点を持つベクトル場
体積 $V$ の閉曲面 $S$ について考える。この閉曲面 $S$ 上の任意の点の位置ベクトルを $\bm r$ とする。以下の小問に答えよ。

## (1)
原点 $\bm r=\bm0$ 以外の点において、次の式が成立することを示せ。
$$\nabla\cdot\left(\frac{\bm r}{r^3}\right)=0$$
@途中式
$r>0$ において積の微分法を適用する。
$$\nabla r^{-3}=-3\frac{\bm r}{r^5},\qquad\nabla\cdot\bm r=3$$
$$\nabla\cdot(\bm rr^{-3})=\frac3{r^3}-3\frac{\bm r\cdot\bm r}{r^5}=0$$

## (2)
閉曲面 $S$ が原点 $\bm r=\bm0$ を含まない場合に、次の積分 $F$ を求めよ。
$$F=\iint_S\frac{\bm r\cdot\bm n}{r^3}\,\dd S\qquad(1)$$
ここで $\bm n$ は閉曲面上の単位法線ベクトルであり、その向きは閉曲面の外向きである。
@解答
$F=0$
@途中式
原点が $S$ の外部にあるとき、$V$ 内で発散は $0$ である。ガウスの定理より、
$$F=\iiint_V\nabla\cdot(\bm r/r^3)\,\dd V=0$$

## (3)
閉曲面 $S$ が原点 $\bm r=\bm0$ を含む場合に、(1) 式の積分 $F$ を求めよ。
@解答
$F=4\pi$
@途中式
原点が $S$ の内部にあるときは、特異点があるためそのままガウスの定理を適用できない。原点を中心とする半径 $\varepsilon$ の小球 $B$ を $V$ から取り除く。$V-B$ では発散は $0$。内側の球面の外向き法線は原点方向を向く。
$$0=F+\iint_{\partial B}\frac{\bm r\cdot(-\hat{\bm r})}{r^3}\,\dd S=F-\frac1{\varepsilon^2}4\pi\varepsilon^2$$
@解説
原点が閉曲面そのものの上にある場合は、特異点が面上にあるため別途扱う必要がある。
