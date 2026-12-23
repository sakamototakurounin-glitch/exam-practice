---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 平面極座標
session: 3
course: 物理数学1B
title: 第3回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=8@31.9-41.7
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=20@52.0-68.8
answers: pdf
important: q1 q3
---

# (1) | 極座標の基底
2次元極座標の正規直交基底ベクトル $\eh_r,\eh_\theta$ を直角座標の基底ベクトル $\ih,\jh$ で表せ。
@解答
$$\eh_r=\cos\theta\,\ih+\sin\theta\,\jh,\quad\eh_\theta=-\sin\theta\,\ih+\cos\theta\,\jh$$
@途中式
$\bm r=(r\cos\theta,r\sin\theta)$ の各座標による偏微分を規格化する。

# (2) | 基底の時間微分
$\dot\theta=\dd\theta(t)/\dd t\ne0$ のとき、$\dd\eh_r/\dd t,\ \dd\eh_\theta/\dd t$ を $\eh_r,\eh_\theta,\theta,\dot\theta$ で表せ。
@解答
$$\dot{\eh}_r=\dot\theta\eh_\theta,\quad\dot{\eh}_\theta=-\dot\theta\eh_r$$
@途中式
上式（(1) の答え）を時間微分する。

# (3) | 極座標の速度・加速度
2次元で運動する質点の速度と加速度を極座標 $(r,\theta)$ で $\bm v=v_r\eh_r+v_\theta\eh_\theta,\ \bm a=a_r\eh_r+a_\theta\eh_\theta$ と表すとき、$v_r,v_\theta,a_r,a_\theta$ を求めよ。
@解答
$$\begin{aligned}v_r&=\dot r,&v_\theta&=r\dot\theta,\\a_r&=\ddot r-r\dot\theta^2,&a_\theta&=2\dot r\dot\theta+r\ddot\theta\end{aligned}$$
@途中式
$\bm r=r\eh_r$ を時間微分し、さらに $\bm v$ を微分する。
$$\begin{aligned}\bm v&=\dot r\eh_r+r\dot\theta\eh_\theta,\\\bm a&=(\ddot r-r\dot\theta^2)\eh_r+(2\dot r\dot\theta+r\ddot\theta)\eh_\theta.\end{aligned}$$
