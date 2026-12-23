---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 勾配・発散・回転・ラプラシアン
session: 9
course: 物理数学1B
title: 第9回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=9@21.9-31.6
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=21@83.3-95.7, 小テスト=22@4.8-9.8
answers: pdf
important: q1 q2 q3
---

3次元ベクトル場 $\bm A=(2x^2-y^2z,\ y^2+z^2,\ xyz)$ について、次の量を計算せよ。

# (1) | 発散
$\nabla\cdot\bm A$
@解答
$\nabla\cdot\bm A=4x+2y+xy$
@途中式
各成分を対応する座標で偏微分する。

# (2) | 回転
$\nabla\times\bm A$
@解答
$\nabla\times\bm A=(xz-2z,\ -y^2-yz,\ 2yz)$
@途中式
回転の定義から
$$\nabla\times\bm A=(\partial_yA_z-\partial_zA_y,\ \partial_zA_x-\partial_xA_z,\ \partial_xA_y-\partial_yA_x)$$

# (3) | ラプラシアン
$\nabla^2\bm A\ (\Delta\bm A)$
@解答
$\nabla^2\bm A=(4-2z,4,0)$
@途中式
ラプラシアンを各成分に作用させる。
$$\nabla^2\bm A=(4,0,0)+(-2z,2,0)+(0,2,0)$$
