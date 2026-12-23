---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 平面極座標
session: 3
course: 物理数学1B
title: 第3週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=3@72.9-88.2
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=11@36.3-83.1
answers: pdf
important: q2
---

# 大問1 | 極座標の基底
2次元極座標の正規直交基底 $\eh_r,\eh_\theta$ を、直角座標の正規直交基底 $\ih,\jh$ で表せ。座標の微分を用いる方法と幾何学的な方法の両方で導け。
@解答
$$\eh_r=\cos\theta\,\ih+\sin\theta\,\jh,\ \eh_\theta=-\sin\theta\,\ih+\cos\theta\,\jh$$
@途中式
位置ベクトル $\bm r=r(\cos\theta,\sin\theta)$ を微分すると
$$\partial_r\bm r=(\cos\theta,\sin\theta),\quad\partial_\theta\bm r=r(-\sin\theta,\cos\theta).$$
方向ベクトルを規格化すれば上の式を得る。
@解説
幾何学的にも、半径方向の $\eh_r$ を反時計回りに90度回すと $\eh_\theta$ になる。

# 大問2 | 極座標の速度・加速度
平面上を運動する質点の速度 $\bm v$ と加速度 $\bm a$ を極座標 $(r,\theta)$ で求める。$\bm v=v_r\eh_r+v_\theta\eh_\theta$、$\bm a=a_r\eh_r+a_\theta\eh_\theta$ とおくとき、$v_r,v_\theta,a_r,a_\theta$ を求めよ。
@解答
$$\begin{aligned}v_r&=\dot r,&v_\theta&=r\dot\theta,\\a_r&=\ddot r-r\dot\theta^2,&a_\theta&=r\ddot\theta+2\dot r\dot\theta\end{aligned}$$
@途中式
基底自身の時間微分 $\dot{\eh}_r=\dot\theta\eh_\theta,\ \dot{\eh}_\theta=-\dot\theta\eh_r$ を用いる。
$$\bm v=\frac{\dd}{\dd t}(r\eh_r)=\dot r\eh_r+r\dot\theta\eh_\theta.$$
さらに微分すると
$$\bm a=(\ddot r-r\dot\theta^2)\eh_r+(r\ddot\theta+2\dot r\dot\theta)\eh_\theta.$$

# 大問3 | 等速円運動
質点が $\bm r(t)=R(\cos\omega t\,\ih+\sin\omega t\,\jh)$ で運動する。$\omega>0$ は定数とする。$v_r,v_\theta,a_r,a_\theta$ を求めよ。
@解答
$$v_r=0,\quad v_\theta=R\omega,\quad a_r=-R\omega^2,\quad a_\theta=0$$
@途中式
円運動では $r=R,\ \theta=\omega t$、$\dot r=\ddot r=\ddot\theta=0$。

# 大問4 | 中心力と角運動量
平面極座標 $(r,\theta)$ で、質点に働く力が中心力 $\bm F=f(r)\eh_r$ のとき、

## (i)
ニュートンの運動方程式を極座標で書け。
@解答
$$m(\ddot r-r\dot\theta^2)=f(r),\qquad m(r\ddot\theta+2\dot r\dot\theta)=0$$
@途中式
中心力は $\theta$ 成分が $0$ なので。

## (ii)
その式から角運動量 $L=mr^2\dot\theta$ が保存することを示せ。
@解答
$$L=mr^2\dot\theta=\text{一定}$$
@途中式
後式（$\theta$ 成分）に $r$ を掛けてまとめると
$$m(r^2\ddot\theta+2r\dot r\dot\theta)=\frac{\dd}{\dd t}(mr^2\dot\theta)=0.$$
