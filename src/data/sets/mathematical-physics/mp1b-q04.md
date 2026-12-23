---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 球座標
session: 4
course: 物理数学1B
title: 第4回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=8@41.7-58.3
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=20@68.8-92.8, 小テスト=21@4.8-18.4
answers: pdf
important: q1 q2
---

# (1) | 球座標の定義
3次元極座標 $r$（動径）、$\theta$（極角）、$\varphi$（方位角）を $xyz$ 座標上に図示し、$x,y,z$ を $r,\theta,\varphi$ で表せ。また、$r,\theta,\varphi$ の取り得る値の範囲を書け。
@解答
![xyz 座標上の点 P。原点 O からの距離が r、+z 軸との角が θ、xy 平面への射影の長さが r sinθ、射影と +x 軸との角が φ](mathematical-physics/mp1b-spherical.png)

$$\begin{aligned}x&=r\sin\theta\cos\varphi,\\y&=r\sin\theta\sin\varphi,\\z&=r\cos\theta\end{aligned}$$
範囲は $r\ge0,\ 0\le\theta\le\pi,\ 0\le\varphi<2\pi$（原点・極軸では角度の表示が一意でない）。
@途中式
$xy$ 平面への射影の長さは $r\sin\theta$。$+z$ 軸と動径との角が $\theta$、射影と $+x$ 軸との角が $\varphi$。

# (2) | 球座標の基底
3次元極座標の正規直交基底ベクトル $\eh_r,\eh_\theta,\eh_\varphi$ を直角座標の正規直交基底ベクトル $\ih,\jh,\kh$ で、次の行列形式で表せ。
$$\begin{pmatrix}\eh_r\\\eh_\theta\\\eh_\varphi\end{pmatrix}=\begin{pmatrix}\phantom{\eh_r}&\hspace{3em}&\\\phantom{\eh_\theta}\\\phantom{\eh_\varphi}\end{pmatrix}\begin{pmatrix}\ih\\\jh\\\kh\end{pmatrix}.$$
@解答
$$\begin{pmatrix}\eh_r\\\eh_\theta\\\eh_\varphi\end{pmatrix}=\begin{pmatrix}\sin\theta\cos\varphi&\sin\theta\sin\varphi&\cos\theta\\\cos\theta\cos\varphi&\cos\theta\sin\varphi&-\sin\theta\\-\sin\varphi&\cos\varphi&0\end{pmatrix}\begin{pmatrix}\ih\\\jh\\\kh\end{pmatrix}$$
@途中式
位置ベクトルを $r,\theta,\varphi$ で偏微分し、それぞれの長さ $1,r,r\sin\theta$ で割る。

# (3) | 基底の時間微分
$\dot\theta\ne0,\ \dot\varphi\ne0$ のとき、$\dd\eh_\theta/\dd t$ を $\eh_r,\eh_\theta,\eh_\varphi,\theta,\varphi,\dot\theta,\dot\varphi$ で表せ。
@解答
$$\frac{\dd\eh_\theta}{\dd t}=-\dot\theta\eh_r+\dot\varphi\cos\theta\,\eh_\varphi$$
@途中式
$\partial_\theta\eh_\theta=-\eh_r,\ \partial_\varphi\eh_\theta=\cos\theta\,\eh_\varphi$ より。
