---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 勾配・発散・回転・ラプラシアン
session: 8
course: 物理数学1B
title: 第8回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=9@14.0-21.9
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=21@73.1-83.3
answers: pdf
important: q1 q2
---

# (1) | r の関数の勾配
$r=\sqrt{x^2+y^2+z^2}$ のとき、$\nabla(r^{-2})$ を計算せよ。
@解答
$-2\bm r/r^4$
@途中式
$\nabla r=\bm r/r$ より、$r>0$ で $\nabla(r^{-2})=-2r^{-3}\nabla r=-2\bm r/r^4$。

# (2) | 双極子の勾配
$\bm p$ が3次元定ベクトルのとき、$\displaystyle\nabla\left(\frac{\bm p\cdot\bm r}{r^3}\right)$ を計算せよ。$\bm p,\bm r,r$ で表し、$\eh_r$ は使わないこと。
@解答
$$\nabla\left(\frac{\bm p\cdot\bm r}{r^3}\right)=\frac{\bm p}{r^3}-\frac{3(\bm p\cdot\bm r)\bm r}{r^5}\quad(r>0)$$
@途中式
$\nabla(\bm p\cdot\bm r)=\bm p$、$\nabla(r^{-3})=-3\bm r/r^5$ を積の微分則に代入する。
