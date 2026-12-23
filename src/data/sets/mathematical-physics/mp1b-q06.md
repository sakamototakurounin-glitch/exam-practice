---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 重積分・線積分・面積分
session: 6
course: 物理数学1B
title: 第6回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=8@66.7-78.0
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=21@31.7-50.1
answers: pdf
important: q1 q3
---

# (1) | 面積要素・体積要素
2次元極座標 $(r,\theta)$、3次元極座標 $(r,\theta,\varphi)$ の面積要素、体積要素を書け。ただし $\theta$ は極角、$\varphi$ は方位角（3次元の場合）。
@解答
$$\dd S=r\,\dd r\,\dd\theta,\quad\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$$
@途中式
ヤコビアンから。

# (2) | 円柱の慣性モーメント
半径 $R$、高さ $h$、一様な密度 $\rho$ の円柱の上面と底面の円の中心を通る軸のまわりの慣性モーメントを計算せよ。
@解答
$$I=\frac12\pi\rho R^4h=\frac12MR^2$$
@途中式
円柱の軸からの距離を $r$ とする。$\dd V=r\,\dd r\,\dd\theta\,\dd z$ なので
$$I=\rho\int_0^h\int_0^{2\pi}\int_0^Rr^3\,\dd r\,\dd\theta\,\dd z=\frac12\pi\rho R^4h=\frac12MR^2$$

# (3) | 球の慣性モーメント
半径 $R$ の一様な密度 $\rho$ の球について、球の中心を通る軸のまわりの慣性モーメントを求めよ。
@解答
$$I=\frac{8\pi}{15}\rho R^5=\frac25MR^2$$
@途中式
球の回転軸を $z$ 軸とする。軸からの距離は $r\sin\theta$、体積要素は $r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi$。
$$\begin{aligned}I&=\rho\int_0^Rr^4\,\dd r\int_0^\pi\sin^3\theta\,\dd\theta\int_0^{2\pi}\dd\varphi\\&=\rho\frac{R^5}5\cdot\frac43\cdot2\pi=\frac{8\pi}{15}\rho R^5=\frac25MR^2\end{aligned}$$
