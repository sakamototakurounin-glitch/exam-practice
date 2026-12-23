---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 非慣性系と地球の自転
course: 期末試験対策 問題集
title: 大問9 フーコーの振り子・地球上の水平運動
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 9
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 23-24
answers: pdf
important: q1
---

# A | フーコーの振り子 | 12/23 参考問題1
地表の局所座標（$x$ 南、$y$ 東、$z$ 上）を用い、$\Omega=\omega\sin\lambda$ とおく。振り子の長さを $\ell$、張力を $S$、質量を $m$ とし、支点を原点とする。微小振動では $z\simeq-\ell$ とする。

## (1)
水平方向の運動方程式を書け。
@解答
$$\begin{aligned}m\ddot x&=-\frac{Sx}\ell+2m\Omega\dot y,\\m\ddot y&=-\frac{Sy}\ell-2m\Omega\dot x\end{aligned}$$
@途中式
張力は支点へ向かい、微小振動では鉛直速度の項を無視する。

## (2)
$x\dot y-y\dot x=-\Omega(x^2+y^2)$ を示せ。初めは $x=y=0$ とする。
@解答
$x\dot y-y\dot x=-\Omega(x^2+y^2)$
@途中式
第1式に $-y$、第2式に $x$ をかけて足すと
$$\begin{aligned}\frac{\dd}{\dd t}(x\dot y-y\dot x)&=x\ddot y-y\ddot x=-2\Omega(x\dot x+y\dot y)\\&=-\Omega\frac{\dd}{\dd t}(x^2+y^2).\end{aligned}$$
積分すると $x\dot y-y\dot x=-\Omega(x^2+y^2)+C$。初期条件 $x=y=0$ より $C=0$。

## (3)
$x=r\cos\phi,\ y=r\sin\phi$ とおいて $\dot\phi$ を求めよ。
@解答
$\dot\phi=-\Omega=-\omega\sin\lambda$
@途中式
$x=r\cos\phi,y=r\sin\phi$ を代入すると $x\dot y-y\dot x=r^2\dot\phi$。ゆえに $r>0$ では上の式になる。
@解説
北半球で振動面は上から見て時計回りに回る。原点通過時は角度が定義できないため振動面の向きを直線として考える。

## (4)
微小振動で $S\simeq mg$ とし、$\zeta=x+\mathrm iy$ を用いて(1)の運動方程式を解け。初期条件は $t=0$ で $x=y=0,\ \dot x=v_0,\ \dot y=0$ とする。
@解答
$$x=\frac{v_0}\nu\sin\nu t\cos\Omega t,\quad y=-\frac{v_0}\nu\sin\nu t\sin\Omega t$$
@途中式
$\omega_0=\sqrt{g/\ell}$、$\zeta=x+\mathrm iy$ とすると (1) より
$$\ddot\zeta+2\mathrm i\Omega\dot\zeta+\omega_0^2\zeta=0.$$
$\zeta=\mathrm e^{-\mathrm i\Omega t}w(t)$ とおくと $\ddot w+(\omega_0^2+\Omega^2)w=0$。$\nu=\sqrt{\omega_0^2+\Omega^2}$ とし、初期条件 $w(0)=0,\ \dot w(0)=v_0$ から
$$\zeta=\frac{v_0}\nu\sin\nu t\,\mathrm e^{-\mathrm i\Omega t}.$$

# B | 水平面上を滑る質点 | 12/23 参考問題2
地表の滑らかな水平面を滑る質点について、$\xi=x+\mathrm iy$ を用いて短時間の運動を求めよ。初期位置は原点、初速度は $(u_0,v_0)$ とする。
@解答
$|ft|\ll1$ の短時間では（$f=2\omega\sin\lambda$）
$$\begin{aligned}x&\simeq u_0t+\omega\sin\lambda\,v_0t^2,\\y&\simeq v_0t-\omega\sin\lambda\,u_0t^2\end{aligned}$$
@途中式
$f=2\omega\sin\lambda$ とおく。水平方向の実在の力がなく $z$ は一定だから $\ddot x=f\dot y,\ \ddot y=-f\dot x$。$\xi=x+\mathrm iy$ より $\ddot\xi=-\mathrm if\dot\xi$。
$$\begin{gathered}\dot\xi=(u_0+\mathrm iv_0)\mathrm e^{-\mathrm ift},\\\xi=\frac{u_0+\mathrm iv_0}{\mathrm if}(1-\mathrm e^{-\mathrm ift})\quad(f\ne0).\end{gathered}$$
実部・虚部をとって
$$\begin{gathered}x=\frac{u_0\sin ft+v_0(1-\cos ft)}f,\\y=\frac{v_0\sin ft-u_0(1-\cos ft)}f.\end{gathered}$$
@解説
赤道では $f=0$ なので等速直線運動。

# C | 台風の風向 | 12/23 参考問題3
北半球において台風の風が上から見て反時計回りとなる理由を、気圧傾度力とコリオリ力の向きに着目して説明せよ。
@解答
低気圧中心へ気圧傾度力が働く。北半球では進行方向の右へコリオリ力が働くので、中心の東側から中心に向かう（西向きの）風は北へ曲がり、上から見て反時計回りとなる。円運動中は内向きの気圧傾度力が外向きのコリオリ力より大きく、その差が向心力となる。

# D | 低気圧・高気圧の周囲の風速 | 12/23 課題
高気圧または低気圧の周りを中心から半径 $r$ の円周に沿って速さ $v$ で円運動する風を考える。大気の密度を $\rho$、緯度を $\lambda$ とし、摩擦を無視する。単位体積当たりの気圧傾度力の大きさ $|\dd p/\dd r|$ とコリオリ力の大きさ $2\rho\omega|\sin\lambda|v$ を用い、低気圧と高気圧について半径方向の運動方程式を立てて $v$ を求めよ。高気圧では気圧勾配が0のとき $v=0$ となる解を採用せよ。また、$r,\lambda$ を一定として気圧勾配を変えるとき、高気圧で採用した解の風速に上限があることを示し、その上限値を $r,\omega,\lambda$ で表せ。
@解答
低気圧と高気圧の風速をそれぞれ $v_L,v_H$ とすると
$$\begin{aligned}v_L&=-r\omega|\sin\lambda|+\sqrt{r^2\omega^2\sin^2\lambda+\frac r\rho\left|\frac{\dd p}{\dd r}\right|},\\v_H&=r\omega|\sin\lambda|-\sqrt{r^2\omega^2\sin^2\lambda-\frac r\rho\left|\frac{\dd p}{\dd r}\right|}.\end{aligned}$$
高気圧の風速の上限は
$$v_{\max}=r\omega|\sin\lambda|.$$
@途中式
中心に向かう方向を正とし、低気圧と高気圧の風速をそれぞれ $v_L,v_H$ とする。単位体積当たりの向心力は $\rho v^2/r$ である。

**(1) 低気圧**　気圧傾度力は内向き、コリオリ力は外向きである。
![低気圧のまわりを反時計回りに吹く風 v_L。気圧傾度力は中心向き、コリオリ力は外向き](classical-mechanics/cm1-exercises-low.png "北半球の模式図（矢印の長さは力の大きさを示さない）。")
$$\frac{\rho v_L^2}r=\left|\frac{\dd p}{\dd r}\right|-2\rho\omega|\sin\lambda|v_L$$
両辺に $r/\rho$ をかけ、整理すると
$$v_L^2+2r\omega|\sin\lambda|v_L-\frac r\rho\left|\frac{\dd p}{\dd r}\right|=0.$$
解の公式を用い、$v_L\ge0$ となる根を採用する。

**(2) 高気圧**　気圧傾度力は外向き、コリオリ力は内向きである。
![高気圧のまわりを時計回りに吹く風 v_H。気圧傾度力は外向き、コリオリ力は中心向き](classical-mechanics/cm1-exercises-high.png "北半球の模式図（矢印の長さは力の大きさを示さない）。")
$$\frac{\rho v_H^2}r=2\rho\omega|\sin\lambda|v_H-\left|\frac{\dd p}{\dd r}\right|$$
整理すると
$$v_H^2-2r\omega|\sin\lambda|v_H+\frac r\rho\left|\frac{\dd p}{\dd r}\right|=0.$$
解の公式より、気圧勾配が0のとき $v_H=0$ となる負符号の根を採用する。

**(3) 高気圧の風速の上限**　実数解が存在する条件は
$$0\le\left|\frac{\dd p}{\dd r}\right|\le\rho r\omega^2\sin^2\lambda.$$
平方根は0以上なので $v_H\le r\omega|\sin\lambda|$。等号は平方根の中身が0のときに成立する。
