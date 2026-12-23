---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 質点系の運動
course: 期末試験対策 問題集
title: 大問3 角運動量・力のモーメント
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 3
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 13
answers: pdf
important: q1
---

# A | 多質点系の角運動量 | 11/23 参考問題1〜4
$N$ 個の質点からなる系を考える。質点 $j$ の質量、位置、運動量、外力を $m_j,\bm r_j,\bm p_j,\bm F_j$ とする。内力 $\bm F_{kj}$ と $\bm F_{jk}$ は作用・反作用の関係にあり、2質点を結ぶ直線に沿って働く。原点は慣性系に固定され、重心系の軸は慣性系の軸と常に平行とする。

## (1)
各運動方程式に左から $\bm r_j$ を外積でかけて和をとり、全角運動量の時間変化率が外力のモーメントの和に等しいことを示せ。
@解答
$$\dot{\bm L}=\sum_j\bm r_j\times\bm F_j=\bm N$$
@途中式
$\bm L=\sum_j\bm r_j\times\bm p_j$ を微分すると $\dot{\bm r}_j\times\bm p_j=\bm0$ より
$$\dot{\bm L}=\sum_j\bm r_j\times\dot{\bm p}_j=\sum_j\bm r_j\times\bm F_j+\sum_{j,k}\bm r_j\times\bm F_{kj}.$$
内力の対の寄与は $\bm r_j\times\bm F_{kj}+\bm r_k\times\bm F_{jk}=(\bm r_j-\bm r_k)\times\bm F_{kj}=\bm0$。内力が2質点を結ぶ直線に沿うためである。

## (2)
全角運動量が $\bm L=\bm r_G\times\bm P+\sum_j\bm r_j'\times\bm p_j'$ と分解できることを示せ。ここで $\bm p_j'=m_j\dot{\bm r}_j'$。
@解答
$$\bm L=\bm L_G+\bm L'=\bm r_G\times\bm P+\sum_j\bm r_j'\times\bm p_j'$$
@途中式
$\bm r_j=\bm r_G+\bm r_j'$、$\bm p_j=m_j\bm v_G+\bm p_j'$ を代入する。
$$\begin{aligned}\bm L={}&\bm r_G\times M\bm v_G+\bm r_G\times\sum_j\bm p_j'\\&+\left(\sum_jm_j\bm r_j'\right)\times\bm v_G+\sum_j\bm r_j'\times\bm p_j'.\end{aligned}$$
重心の定義により第2・第3項は0。

## (3)
外力のモーメントを、重心に合力を作用させたときの原点まわりのモーメント $\bm N_G$ と重心まわりのモーメント $\bm N'$ に分けよ。
@解答
$$\bm N=\underbrace{\bm r_G\times\sum_j\bm F_j}_{\bm N_G}+\underbrace{\sum_j\bm r_j'\times\bm F_j}_{\bm N'}$$
@途中式
$\bm r_j=\bm r_G+\bm r_j'$ を代入する。

## (4)
$\dd\bm L_G/\dd t=\bm N_G$、$\dd\bm L'/\dd t=\bm N'$ を示せ。
@解答
$\dot{\bm L}_G=\bm N_G$、$\dot{\bm L}'=\bm N'$
@途中式
$\bm P=M\bm v_G,\ \dot{\bm P}=\sum_j\bm F_j$ なので
$$\dot{\bm L}_G=\bm v_G\times\bm P+\bm r_G\times\dot{\bm P}=\bm N_G.$$
また $\dot{\bm L}'=\dot{\bm L}-\dot{\bm L}_G=\bm N-\bm N_G=\bm N'$。

# B | 棒の両端に質点がある場合 | 11/23 参考問題5・課題1（統合）
重さを無視できる長さ $2\ell$ の棒の両端 P、Q に質量 $m_1,m_2$ の質点をつける。棒の中点Oを支点とする。$z$ 軸を鉛直上向き、$x$ 軸を水平右向きとし、棒は $xz$ 平面内で鉛直上向きからOQへ測った角が $\phi$ である。$\bm j$ は紙面の奥向き（$+y$）。
![原点 O を中点とする棒。右上の端 Q に質量 m₂、左下の端 P に質量 m₁ があり、それぞれに下向きの重力が働く。z 軸と OQ のなす角が φ、j は紙面の奥向き](classical-mechanics/cm1-exercises-torque.png)

## (1)
Oまわりの重力のモーメント $\bm N$、全重力を重心Gに集めたときのOまわりのモーメント $\bm N_G$、Gまわりのモーメント $\bm N'$ を求め、$\bm N=\bm N_G+\bm N'$ を確かめよ。
@解答
$$\begin{gathered}\bm N=(m_2-m_1)g\ell\sin\phi\,\bm j,\\\bm N_G=\bm r_G\times\bm F=\bm N,\\\bm N'=-\left(\sum_jm_j\bm r_j'\right)\times g\bm e_z=\bm0.\end{gathered}$$
したがって $\bm N=\bm N_G+\bm N'$。
@途中式
$\bm a=\ell(\sin\phi,0,\cos\phi)$ とすると $\bm r_P=-\bm a,\ \bm r_Q=\bm a$ である。
$$\bm N_P=-m_1g\ell\sin\phi\,\bm j,\quad\bm N_Q=m_2g\ell\sin\phi\,\bm j$$
重心 $\bm r_G=(m_2-m_1)\bm a/(m_1+m_2)$、全重力 $\bm F=-(m_1+m_2)g\bm e_z$ より、$\bm N_G$ と $\bm N'$ が求まる。

## (2)
$m_1=m_2=m$ のとき、各おもりおよび合計の力のモーメントを求めよ。
@解答
$\bm N_P=-mg\ell\sin\phi\,\bm j,\ \bm N_Q=+mg\ell\sin\phi\,\bm j$ より合計は0。

# C | 回転する二質点 | 11/23 課題2
質量 $m$ の質点P、Qを長さ $2\ell$ の軽い棒の両端につけ、Pを原点に固定してQを $xy$ 平面内で角速度 $\omega>0$ で反時計回りに回転させる。

## (1)
Pの周りの全角運動量の大きさ $L$ を求めよ。
@解答
$L=4m\ell^2\omega$
@途中式
Pは静止、Qは半径 $2\ell$、速さ $2\ell\omega$。

## (2)
全質量を重心に集中させたときの原点まわりの角運動量の大きさ $L_G$ を求めよ。
@解答
$L_G=2m\ell^2\omega$
@途中式
Gの半径は $\ell$、速さは $\ell\omega$。

## (3)
重心まわりの相対運動による角運動量の大きさ $L'$ を求め、$L=L_G+L'$ を示せ。
@解答
$L'=2m\ell^2\omega$
@途中式
Gに対して両質点が半径 $\ell$、角速度 $\omega$ で回転する。各角運動量の向きは $+z$ 方向であり、$L=L_G+L'$ が成り立つ。
