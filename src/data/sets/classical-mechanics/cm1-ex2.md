---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 質点系の運動
course: 期末試験対策 問題集
title: 大問2 質量の変化・紐の運動
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 2
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 11-12
answers: pdf
important: q2
---

# A | 水滴の吸収 | 11/18 参考問題2
静止した小さな水滴を吸収しながら進む球形の水滴を考える。初めの半径 $r_0$、速さ $v_0$ から、半径 $r$ になったときの速さ $v$ を求めよ。水の密度一定、外力は無視する。
@解答
$v=v_0(r_0/r)^3$
@途中式
水滴の質量は $m=4\pi\rho r^3/3$ である。外力がなく吸収される水滴の運動量は0なので、$mv=m_0v_0$。

# B | ロケット | 11/18 課題
時刻 $t$ のロケットの質量 $m$、速度 $v$ とする。時間 $\dd t$ の間に質量 $-\dd m>0$ のガスをロケットに対して速さ $u>0$ で後方へ噴射し、速度が $\dd v$ 変化する。

## (1)
外力がないとき運動量保存から $\dd v/u+\dd m/m=0$ を示せ。
@解答
$\dd v/u+\dd m/m=0$
@途中式
噴射前後の全運動量を比較する。$\dd m\dd v$ は2次の微小量なので無視する。
$$\begin{aligned}mv&=(m+\dd m)(v+\dd v)+(-\dd m)(v-u)\\&=mv+m\dd v+u\dd m.\end{aligned}$$
よって $m\dd v=-u\dd m$、すなわち上の式を得る。

## (2)
$v(0)=0,m(0)=m_0$ とし、質量 $m$ のときの速度を求めよ。
@解答
$$v=u\log\frac{m_0}m$$
@途中式
初期条件を用いて積分すれば
$$v=-u\int_{m_0}^m\frac{\dd m'}{m'}=u\log\frac{m_0}m.$$

## (3)
$m(t)=m_0-\alpha t\ (\alpha>0)$ とする。鉛直上向きを正とし、重力のみを外力としたとき、$v(0)=0$ を満たす $v(t)$ を求めよ。質量が正の範囲とする。
@解答
$$v(t)=u\log\frac{m_0}{m_0-\alpha t}-gt,\quad0\le t<m_0/\alpha.$$
@途中式
鉛直上向きを正とすると $m\dot v=-u\dot m-mg$。$\dot m=-\alpha$ を代入して積分する。
$$\dot v=\frac{u\alpha}{m_0-\alpha t}-g$$

# C | 床上のロープ | 11/25 参考問題1
単位長さ当たりの質量 $\rho$ の一様なロープの一端を鉛直上向きに一定の速さ $v$ で持ち上げる。先端の高さが $x$ のとき手にかかる力の大きさが $\rho(gx+v^2)$ になることを示せ。また上向き加速度 $a$ の場合を求めよ。床上の部分は静止している。
![床の上のロープの一端を鉛直に持ち上げた図。床から先端までの高さが x](classical-mechanics/cm1-exercises-rope.png)
@解答
一定速さでは $F=\rho(gx+v^2)$、加速度 $a$ のとき $F=\rho\{(g+a)x+v^2\}$。
@途中式
時刻 $t$ に動いている部分は $M=\rho x$、速さ $v=\dot x$ であり、時間 $\dd t$ に新しく $\dd M=\rho v\dd t$ が静止状態から加わる。手がロープを引く力を $F$ とすれば
$$\begin{aligned}(F-Mg)\dd t&=(M+\dd M)(v+\dd v)-Mv\\&\simeq M\dd v+v\dd M.\end{aligned}$$
よって $F=Mg+M\dot v+v\dot M=\rho(gx+x\dot v+v^2)$。
@解説
ロープが手に及ぼす力は同じ大きさで下向き。

# D | 机の端から落下する紐 | 11/25 参考問題2
一様で伸びない全長 $\ell$、線密度 $\rho$ の紐が滑らかな水平机の端から長さ $x$ だけ垂れ下がっている。端で滑らかに向きを変え、水平・鉛直部分が保たれるものとし、運動量収支を用いて $x(0)=x_0\ (0<x_0<\ell),\ \dot x(0)=0$ のときの $x(t)$ を求めよ。
![机の端から垂れ下がる紐。机の上の長さが ℓ−x、垂れ下がった長さが x](classical-mechanics/cm1-exercises-table.png)
@解答
$$x=x_0\cosh\left(\sqrt{g/\ell}\,t\right)$$
@途中式
$v=\dot x$、張力を $T$ とし、水平部分は机の端へ、鉛直部分は下向きを正とする。各部分の運動量の流出・流入は単位時間あたり $\rho v^2$ なので
$$\begin{gathered}\frac{\dd}{\dd t}\{\rho(\ell-x)v\}=T-\rho v^2,\\\frac{\dd}{\dd t}(\rho xv)=\rho xg-T+\rho v^2.\end{gathered}$$
展開して $\rho v^2$ を消すと $\rho(\ell-x)\dot v=T,\ \rho x\dot v=\rho xg-T$。加えると $\ddot x=(g/\ell)x$。初期条件を満たす解は上の式になる。
@解説
紐が机の上に残っている間（$x<\ell$）に限る。

# E | 穴を通した糸と二つのおもり | 11/25 参考問題3
摩擦のない水平板の穴に長さ $\ell$ の軽い糸を通し、両端に質量 $m$ のおもりA、Bをつける。Aは板上、Bは鉛直方向を運動する。穴を原点としたAの極座標を $(r,\phi)$ とする。初め $r=a\ (0<a<\ell),\dot r=0$ で、糸に垂直な速さ $v_0$ をAに与えるとBが下降し始めた。糸は張ったままとする。
![板の穴を通した糸の両端におもり A と B がついた図。板の上の糸の長さが r、穴から B までの長さが ℓ−r](classical-mechanics/cm1-exercises-hole.png)

## (1)
Aの穴まわりの角運動量を表し、保存を示せ。
@解答
$L=mr^2\dot\phi=mav_0$ で、保存される。
@途中式
Aの張力は穴に向かうため、穴まわりの力のモーメントは0。従って $L=mr^2\dot\phi=mav_0$ は保存される。

## (2)
Aの遠心力の大きさを表せ。
@解答
$mr\dot\phi^2=mh^2/r^3$
@途中式
$h=r^2\dot\phi=av_0$ とおくと、遠心力の大きさは上の式になる。

## (3)
A、Bの運動方程式を書け。
@解答
$$\begin{gathered}m(\ddot r-r\dot\phi^2)=-T,\quad m(r\ddot\phi+2\dot r\dot\phi)=0,\\-m\ddot r=mg-T.\end{gathered}$$
張力を消去して $2\ddot r=h^2/r^3-g$、また $T=(m/2)(g+h^2/r^3)>0$。
@途中式
張力を $T$ とし、Bの下向き変位を $y=\ell-r$ とすると、上の式になる。

## (4)
Bが下降し始める条件を求めよ。
@解答
$v_0^2<ga$
@途中式
Bの初めの加速度は $\ddot y(0)=-\ddot r(0)=(g-v_0^2/a)/2$。
@解説
等号ではBは静止する。

## (5)
A、Bの全エネルギーを求めよ。
@解答
$$\begin{aligned}E&=m\dot r^2+\frac{mh^2}{2r^2}+mg(r-\ell)\\&=\frac12mv_0^2+mg(a-\ell)\end{aligned}$$
@途中式
板の高さでBの位置エネルギーを0とすると、上の式になる。

## (6)
おもりがどのように運動するか説明せよ。
@解答
$0<v_0^2<ga$ のとき、Aは回りながら $b$ と $a$ の間を往復し、Bは上下動する。
$$b=\frac{v_0^2+\sqrt{v_0^4+8gav_0^2}}{4g},\quad0<b<r_c<a.$$
@途中式
$0<v_0^2<ga$ のとき、初めAは穴に近づき、Bは下降する。動径の有効ポテンシャル $U_{\mathrm{eff}}=mh^2/(2r^2)+mgr$ は $r_c=(h^2/g)^{1/3}$ で最小となり、$r\to0$ では発散する。(5)で $\dot r=0$ とおくと
$$(r-a)(2gr^2-v_0^2r-av_0^2)=0.$$
@解説
Aの角速度は $h/r^2$ なので穴に近づくほど大きい。軌道が閉じるとは限らない。$v_0=0$ の場合は $\ddot r=-g/2$ で、穴に達するまでBが下降する。

# F | 棒を滑る紐 | 11/25 課題
一様で伸びない全長 $\ell$、線密度 $\rho$ の紐が滑らかな細い棒にかかり、両側の鉛直部分の長さが $x,\ell-x$ である。棒にかかる部分の長さと質量を無視する。両側それぞれの運動量の変化から、$x(0)=x_0\ (\ell/2<x_0<\ell),\dot x(0)=0$ のときの $x(t)$ を求めよ。
![細い棒にかけた紐。左側の長さが x、右側の長さが ℓ−x](classical-mechanics/cm1-exercises-rod.png)
@解答
$$x(t)=\frac\ell2+\left(x_0-\frac\ell2\right)\cosh\left(\sqrt{\frac{2g}\ell}\,t\right)$$
@途中式
$v=\dot x$、長い側は下向き、短い側は上向きを正とする。棒の両側の張力を $T$ とすれば
$$\begin{gathered}\frac{\dd}{\dd t}(\rho xv)=\rho xg-T+\rho v^2,\\\frac{\dd}{\dd t}\{\rho(\ell-x)v\}=T-\rho(\ell-x)g-\rho v^2.\end{gathered}$$
展開すると $\rho x\dot v=\rho xg-T$、$\rho(\ell-x)\dot v=T-\rho(\ell-x)g$。これらの和から
$$\ddot x=\frac g\ell(2x-\ell).$$
$q=x-\ell/2$ とおけば $\ddot q=(2g/\ell)q$ となる。初期条件を満たす解は上の式になる。
@解説
$x=\ell/2$ は不安定なつり合いであり、長い側はさらに長くなる。$x(t)<\ell$ の間で有効。
