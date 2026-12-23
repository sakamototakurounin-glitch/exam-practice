---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 球座標
session: 4
course: 物理数学1B
title: 第4週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=4@4.5-20.0
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=12@4.5-52.2
answers: pdf
important: q1
---

# 大問1 | 球座標の基底
3次元球座標 $(r,\theta,\varphi)$ の正規直交基底 $\eh_r,\eh_\theta,\eh_\varphi$ を、直角座標基底 $\ih,\jh,\kh$ で表せ。$\theta$ は $z$ 軸からの極角、$\varphi$ は $xy$ 平面での方位角とする。
@解答
$$\begin{aligned}\eh_r&=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta),\\\eh_\theta&=(\cos\theta\cos\varphi,\cos\theta\sin\varphi,-\sin\theta),\\\eh_\varphi&=(-\sin\varphi,\cos\varphi,0)\end{aligned}$$
@途中式
球座標の位置ベクトルを $\bm r=r(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta)$ とする。各座標方向の微分を長さで割ると、上の式を得る。

# 大問2 | 基底の時間微分
$\dot\theta\ne0,\ \dot\varphi\ne0$ のとき、$\eh_r,\eh_\theta,\eh_\varphi$ の時間微分を、それらの基底と $\theta,\varphi,\dot\theta,\dot\varphi$ で表せ。
@解答
$$\begin{aligned}\dot{\eh}_r&=\dot\theta\eh_\theta+\dot\varphi\sin\theta\,\eh_\varphi,\\\dot{\eh}_\theta&=-\dot\theta\eh_r+\dot\varphi\cos\theta\,\eh_\varphi,\\\dot{\eh}_\varphi&=-\dot\varphi\sin\theta\,\eh_r-\dot\varphi\cos\theta\,\eh_\theta\end{aligned}$$
@途中式
各基底を $\theta,\varphi$ で偏微分し、連鎖律 $\dd/\dd t=\dot\theta\partial_\theta+\dot\varphi\partial_\varphi$ を使う。

# 大問3 | 球座標の速度・加速度
3次元で運動する質点について、
$$\bm v=v_r\eh_r+v_\theta\eh_\theta+v_\varphi\eh_\varphi,\qquad\bm a=a_r\eh_r+a_\theta\eh_\theta+a_\varphi\eh_\varphi$$
としたとき、すべての速度・加速度成分を求めよ。
@解答
$$v_r=\dot r,\quad v_\theta=r\dot\theta,\quad v_\varphi=r\sin\theta\,\dot\varphi$$

$$\begin{aligned}a_r&=\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2,\\a_\theta&=r\ddot\theta+2\dot r\dot\theta-r\sin\theta\cos\theta\,\dot\varphi^2,\\a_\varphi&=r\sin\theta\,\ddot\varphi+2\dot r\sin\theta\,\dot\varphi+2r\cos\theta\,\dot\theta\dot\varphi\end{aligned}$$
@途中式
位置ベクトル $r\eh_r$ を微分し、(2) を代入する。
$$\bm v=\dot r\eh_r+r\dot\theta\eh_\theta+r\sin\theta\,\dot\varphi\eh_\varphi$$
もう一度微分して基底ごとに整理すれば、加速度の各成分を得る。
@解説
特に $a_\varphi$ の最後の項には係数 $2$ が付く（基底の微分と各成分の微分から同じ項が現れる）。
