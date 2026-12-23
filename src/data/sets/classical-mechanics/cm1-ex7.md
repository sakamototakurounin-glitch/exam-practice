---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 非慣性系と地球の自転
course: 期末試験対策 問題集
title: 大問7 回転座標系・見かけの力
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 7
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 19-20
answers: pdf
important: q3
---

# A | 二次元の回転座標系 | 12/9 参考問題
![x 軸・y 軸を原点 O のまわりに反時計回りに φ₀ だけ回転させた x′ 軸・y′ 軸](classical-mechanics/cm1-exercises-axes.png "A：座標軸の回転")

## (1)
直交座標軸を原点のまわりに反時計回りに $\phi_0$ だけ回転させた座標系でのベクトル $\bm A$ の成分 $(A_{x'},A_{y'})$ を求めよ。
@解答
$$\begin{pmatrix}A_{x'}\\A_{y'}\end{pmatrix}=\begin{pmatrix}c&s\\-s&c\end{pmatrix}\begin{pmatrix}A_x\\A_y\end{pmatrix}$$
@途中式
$c=\cos\phi_0,s=\sin\phi_0$ とすると $\bm i'=c\bm i+s\bm j,\ \bm j'=-s\bm i+c\bm j$。各軸に射影して上の式を得る。

## (2)
$\phi_0=\omega t$（$\omega$ 一定）のとき、座標変換を2回微分して加速度を求めよ。
@解答
$$\begin{pmatrix}\ddot x\\\ddot y\end{pmatrix}=R\begin{pmatrix}\ddot x'-2\omega\dot y'-\omega^2x'\\\ddot y'+2\omega\dot x'-\omega^2y'\end{pmatrix}$$
@途中式
$\phi_0=\omega t$ とし、
$$R=\begin{pmatrix}c&-s\\s&c\end{pmatrix},\quad J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$$
とおく。$\bm q=(x',y')^T$ とすれば $(x,y)^T=R\bm q$、$\dot R=\omega RJ,\ \ddot R=-\omega^2R$。2回微分して上の式を得る。

## (3)
力の成分の変換を用いて、回転系での運動方程式を導け。
@解答
$$\begin{gathered}m\ddot x'=F_{x'}+2m\omega\dot y'+m\omega^2x',\\m\ddot y'=F_{y'}-2m\omega\dot x'+m\omega^2y'\end{gathered}$$
@途中式
慣性系の運動方程式に左から $R^T$ をかけると $R^TR=I$、$\bm F'=R^T\bm F$ より上の式になる。
@解説
速度に比例する項はコリオリ力、位置に比例する項は遠心力である。

## (4)
慣性系で原点から $+x$ 方向に速さ $v$ で等速運動する質点の短時間の変位から、$t=0$ に軸が一致するときの見かけの力の $y'$ 成分を求めよ。
@解答
$F_{\mathrm{app},y'}=-2m\omega v$
@途中式
$\Delta t$ 後の慣性系での座標は $(v\Delta t,0)$。(1)より
$$y'=-v\Delta t\sin(\omega\Delta t)\simeq-\omega v(\Delta t)^2.$$
$y'\simeq\ddot y'(0)(\Delta t)^2/2$ と比較して上の式を得る。

## (5)
回転する基底 $\bm i',\bm j'$ の時間微分を求めよ。
@解答
$\dot{\bm i}'=\omega\bm j',\quad\dot{\bm j}'=-\omega\bm i'$
@途中式
(1)の基底を微分する。

## (6)
基底の微分から、コリオリ力と遠心力を含むベクトルの運動方程式を導け。
@解答
$$m\bm a'=\bm F-2m\bm\omega\times\bm v'-m\bm\omega\times(\bm\omega\times\bm r')$$
@途中式
$\bm\omega=\omega\bm k$、$\bm r'=x'\bm i'+y'\bm j'$、回転系からみた速度と加速度を $\bm v',\bm a'$ とする。(5)より
$$\frac{\dd\bm r'}{\dd t}=\bm v'+\bm\omega\times\bm r',\quad\frac{\dd\bm v'}{\dd t}=\bm a'+\bm\omega\times\bm v'.$$
さらに微分して
$$\ddot{\bm r}'=\bm a'+2\bm\omega\times\bm v'+\bm\omega\times(\bm\omega\times\bm r').$$

# B | 回転する管 | 12/9 課題
水平面内で一定の角速度 $\omega>0$ で回転する滑らかな管に質点 $m$ がある。管に沿って外向きに $x'$ 軸、反時計回り90度に $y'$ 軸をとる。$x'(0)=a,\ \dot x'(0)=0$ のときの位置と水平抗力を求めよ。
![原点 O から x 軸と角 ωt をなす管が伸び、その中に質点 m がある。管に沿って x′ 軸、それに垂直に y′ 軸](classical-mechanics/cm1-exercises-tube.png "B：回転する管")
@解答
$$x'=a\cosh\omega t,\quad y'=0,\quad S=2ma\omega^2\sinh\omega t$$
@途中式
管に沿う実在の力は0、$y'=\dot y'=\ddot y'=0$。水平抗力の $y'$ 成分を $S$ とすると
$$\ddot x'=\omega^2x',\qquad0=S-2m\omega\dot x'.$$
初期条件から上の式になる。
@解説
慣性系の位置は $(x,y)=a\cosh\omega t(\cos\omega t,\sin\omega t)$（$t=0$ に軸一致）。

# C | 三次元の回転座標系 | 12/14 参考問題

## (1)
回転座標系の正規直交基底 $\bm e_i'$ の内積を微分し、基底の時間微分が満たす関係を示せ。
@解答
$$\dot{\bm e}_i'\cdot\bm e_j'+\bm e_i'\cdot\dot{\bm e}_j'=0$$
$\omega_{ij}=\dot{\bm e}_i'\cdot\bm e_j'$ とおくと $\omega_{ii}=0,\omega_{ij}=-\omega_{ji}$。
@途中式
$\bm e_i'\cdot\bm e_j'=\delta_{ij}$ を微分する。

## (2)
回転系に固定された点について、$\dd\bm r/\dd t=\bm\omega\times\bm r$ を示せ。
@解答
$$\frac{\dd\bm r}{\dd t}=\bm\omega\times\bm r$$
@途中式
$\bm\omega=\omega_{23}\bm e_1'+\omega_{31}\bm e_2'+\omega_{12}\bm e_3'$ と定義すると、(1)から $\dot{\bm e}_i'=\bm\omega\times\bm e_i'$。回転系で固定された点の成分 $r_i'$ は一定だから
$$\frac{\dd\bm r}{\dd t}=\sum_ir_i'\dot{\bm e}_i'=\bm\omega\times\sum_ir_i'\bm e_i'=\bm\omega\times\bm r.$$

## (3)
この外積の式を図で説明せよ。また任意のベクトル $\bm A$ について $\dd\bm A/\dd t=\dd^*\bm A/\dd t+\bm\omega\times\bm A$ を示せ。$\dd^*/\dd t$ は回転系での微分とする。
@解答
![回転軸 ω 上の点 O から点 P へのベクトル r。軸との角が θ、軸から P までの垂直距離が r⊥。P の速度 v は紙面の奥向き](classical-mechanics/cm1-exercises-cross.png)
軸に垂直な距離 $r_\perp=r\sin\theta$ に対し、短時間 $\dd t$ の円周上の移動距離は $r_\perp\omega\dd t$。速度の大きさは $\omega r\sin\theta$、向きは右ねじの接線方向で、外積 $\bm\omega\times\bm r$ と一致する。
$$\frac{\dd\bm A}{\dd t}=\frac{\dd^*\bm A}{\dd t}+\bm\omega\times\bm A$$
@途中式
任意のベクトル $\bm A=\sum_iA_i'\bm e_i'$ を微分すると
$$\begin{aligned}\frac{\dd\bm A}{\dd t}&=\sum_i\dot A_i'\bm e_i'+\sum_iA_i'\dot{\bm e}_i'\\&=\frac{\dd^*\bm A}{\dd t}+\bm\omega\times\bm A.\end{aligned}$$

## (4)
原点が $\bm r_0(t)$、角速度が $\bm\omega(t)$ で運動する座標系で、質点の運動方程式を導け。
@解答
$$\begin{aligned}m\bm a'={}&\bm F-m\ddot{\bm r}_0-2m\bm\omega\times\bm v'\\&-m\dot{\bm\omega}\times\bm r'-m\bm\omega\times(\bm\omega\times\bm r')\end{aligned}$$
@途中式
$\bm r=\bm r_0+\bm r'$、$\bm v'=\dd^*\bm r'/\dd t$ とし、(3)を2回用いる。
$$\ddot{\bm r}=\ddot{\bm r}_0+\bm a'+2\bm\omega\times\bm v'+\dot{\bm\omega}\times\bm r'+\bm\omega\times(\bm\omega\times\bm r').$$
@解説
右辺の慣性力は順に並進、コリオリ、オイラー、遠心力。角速度が一定ならオイラー力は0。

## (5)
$-m\bm\omega\times(\bm\omega\times\bm r')$ が遠心力であることを説明せよ。
@解答
ベクトル三重積より $-m\bm\omega\times(\bm\omega\times\bm r')=m\omega^2\bm r_\perp'$。向きは回転軸から垂直外向き、大きさは $m\omega^2r_\perp'$ であり遠心力である。

## (6)
半径6400 kmの球とした地球の緯度 $36^\circ$ における自転による遠心加速度の大きさを有効数字2桁で求めよ。
@解答
$2.8\times10^{-2}\,\mathrm{m/s^2}$
@途中式
地球の角速度 $\omega\simeq7.29\times10^{-5}\,\mathrm{s^{-1}}$、回転軸からの距離は $R\cos\lambda$。
$$\begin{aligned}a_{\mathrm{cf}}&=\omega^2R\cos36^\circ\\&=(7.29\times10^{-5})^2(6.40\times10^6)\cos36^\circ\\&\simeq2.8\times10^{-2}\,\mathrm{m/s^2}.\end{aligned}$$
