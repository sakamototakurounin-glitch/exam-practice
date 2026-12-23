---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 非慣性系と地球の自転
course: 期末試験対策 問題集
title: 大問8 地球の自転と投射運動
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 8
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 21-22
answers: pdf
important: q1 q2 q3
---

# A | 地表の局所座標での運動方程式 | 12/14 課題
地表近くの局所座標を $x$ は南、$y$ は東、$z$ は上向きにとる。緯度 $\lambda$ での運動方程式を求めよ。$X,Y,Z$ は有効重力（地球の引力と遠心力の和）以外の外力の成分である。
@解答
$$\begin{aligned}m\ddot x&=X+2m\omega\sin\lambda\,\dot y,\\m\ddot y&=Y-2m\omega(\sin\lambda\,\dot x+\cos\lambda\,\dot z),\\m\ddot z&=Z-mg+2m\omega\cos\lambda\,\dot y.\end{aligned}$$
@途中式
地球の自転角速度は、局所座標で $\bm\omega=\omega(-\cos\lambda,0,\sin\lambda)$。
![x 軸が南向き、y 軸が東向き（紙面の奥向き）、z 軸が上向きの局所座標。自転角速度 ω は北側の水平方向から角 λ だけ上を向く](classical-mechanics/cm1-exercises-earth.png)
コリオリ力は
$$-2m\bm\omega\times\bm v=2m\omega(\sin\lambda\dot y,-\sin\lambda\dot x-\cos\lambda\dot z,\cos\lambda\dot y).$$
引力と遠心力をまとめて有効重力 $-mg\bm e_z$ とすると、上の式になる。

# B | 地球上の落下・投げ上げ | 12/21 参考問題
上と同じ局所座標を用いる。緯度 $\lambda$ での運動方程式は
$$\begin{aligned}m\ddot x&=X+2m\omega\sin\lambda\,\dot y,\\m\ddot y&=Y-2m\omega(\sin\lambda\,\dot x+\cos\lambda\,\dot z),\\m\ddot z&=Z-mg+2m\omega\cos\lambda\,\dot y.\end{aligned}$$
空気抵抗を無視し、地球の自転角速度 $\omega$ の1次までを求める。飛行中 $X=Y=Z=0$ とする。

## (1)
緯度 $\lambda$ の塔の高さ $h$ から静かに放した物体の $y$ 座標を求めよ。
@解答
$$\begin{gathered}y(t)\simeq\frac{\omega g\cos\lambda}3t^3,\\y\simeq\frac{\omega g\cos\lambda}3\left(\frac{2(h-z)}g\right)^{3/2}.\end{gathered}$$
@途中式
東向き初速度が0なら $\dot y$ は自転によって生じる1次の量である。よって $\omega\dot y$ は2次なので、自転角速度の1次まででは $\ddot x\simeq0,\ \ddot z\simeq-g$。
$\dot x=0,\dot z=-gt$ を$y$方向の式に入れると $\ddot y\simeq2\omega g\cos\lambda\,t$。初期条件より上の式になる。

## (2)
緯度 $36^\circ$、高さ630 mで静かに放した物体の着地位置のずれを求めよ。
@解答
$0.28\,\mathrm m$（東）
@途中式
$t_f=\sqrt{2h/g}\simeq11.34\,\mathrm s$、$\omega\simeq7.29\times10^{-5}\,\mathrm{s^{-1}}$ より
$$y_f\simeq\frac{7.29\times10^{-5}\times9.8\times\cos36^\circ}3(11.34)^3\simeq0.28\,\mathrm m.$$

## (3)
緯度 $\lambda$ で初速 $v_0$ で地上から真上に投げ上げたとき、着地点のずれを求めよ。
@解答
$$y_f\simeq-\frac{4\omega v_0^3\cos\lambda}{3g^2}\quad（西）$$
@途中式
$z\simeq v_0t-gt^2/2$、$t_f\simeq2v_0/g$。$\ddot y\simeq-2\omega\cos\lambda(v_0-gt)$ を2回積分して
$$y\simeq-\omega\cos\lambda\left(v_0t^2-\frac{gt^3}3\right).$$

## (4)
高い所からの落下と真上への投げ上げで、着地点のずれの向きが逆になる理由を説明せよ。
@解答
$\dot y\simeq-2\omega\cos\lambda\{z(t)-z(0)\}$ である。高所から落下するときは $z<z(0)$ なので東向きの速度を得る。地上から投げ上げると、飛行中 $z>z(0)$ なので西向きの速度となる（極ではいずれもずれ0）。

## (5)
地上から南向き成分 $u_0$、鉛直上向き成分 $v_0$ の初速度で打ち上げた物体の軌道と着地点の東西のずれを求めよ。
@解答
軌道は
$$\begin{aligned}x(t)&\simeq u_0t,\qquad z(t)\simeq v_0t-\tfrac12gt^2,\\y(t)&\simeq-\omega(u_0\sin\lambda+v_0\cos\lambda)t^2+\tfrac13\omega g\cos\lambda\,t^3.\end{aligned}$$
着地点の東西のずれは
$$y_f\simeq-\frac{4\omega v_0^2}{g^2}\left(u_0\sin\lambda+\frac{v_0}3\cos\lambda\right).$$
@途中式
$\dot x\simeq u_0,\ \dot z\simeq v_0-gt$ を$y$方向に代入して積分すると、軌道を得る。着地時刻 $t_f\simeq2v_0/g$ を代入し、$y_f$ を得る。

## (6)
東京（緯度 $35^\circ43'$）で東西にずれない打ち上げの方位と仰角を求めよ。
@解答
$$\beta=\tan^{-1}(3\tan35^\circ43')\simeq65.1^\circ\quad（北向き）$$
@途中式
$y_f=0$ とすると $u_0=-v_0\cot\lambda/3$。東京では $u_0<0$ より北向き。仰角 $\beta$ は
$$\tan\beta=\frac{v_0}{|u_0|}=3\tan\lambda.$$

# C | 高所から真上に投げ上げる場合 | 12/21 課題
緯度 $\lambda\ (|\lambda|<90^\circ)$ で $(x,y,z)=(0,0,h)$（$h>0$）から初速 $v_0\ge0$ で真上に投げ上げる。地表を $z=0$ とし、空気抵抗を無視する。同様に自転角速度の1次まで求める。

## (1)
着地時刻 $t_f$ と着地点の東西方向の変位 $y_f$ を求めよ。
@解答
$$t_f\simeq\frac{v_0+\sqrt{v_0^2+2gh}}g$$
$$y_f\simeq\frac{\omega\cos\lambda}3t_f^2\left(\sqrt{v_0^2+2gh}-2v_0\right)$$
@途中式
$z\simeq h+v_0t-gt^2/2$、着地条件 $z(t_f)=0$ の正の根より $t_f$ を得る。
$\dot y\simeq-2\omega\cos\lambda\{z(t)-h\}$ を積分して
$$y(t)\simeq\omega\cos\lambda\,t^2(gt/3-v_0).$$
これに $t_f$ を代入して $y_f$ を得る。

## (2)
$y_f=0$ となる初速を求め、その前後で着地点が東西どちらにずれるか答えよ。
@解答
$$v_{0,c}=\sqrt{\frac{2gh}3}$$
$$\begin{cases}v_0<v_{0,c}:&\text{東にずれる,}\\v_0=v_{0,c}:&\text{ずれなし,}\\v_0>v_{0,c}:&\text{西にずれる.}\end{cases}$$
@途中式
$\cos\lambda>0$ より、括弧の符号は $2gh-3v_0^2$ の符号と一致する（分母 $\sqrt{v_0^2+2gh}+2v_0>0$）。
@解説
いずれも自転角速度の1次までの近似である。
