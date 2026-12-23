---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: グリーン・ガウス・ストークスの定理
session: 12
course: 物理数学1B
title: 第12回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=9@56.4-68.6
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=22@58.1-79.5
answers: pdf
important: q1 q2
---

3次元ベクトル場 $\bm A=\bm r/r^3$ について、以下に答えよ。

# (1) | 原点以外での発散
原点 $r=0$ 以外の点での $\nabla\cdot\bm A$ を計算せよ。
@解答
$0\quad(r>0)$
@途中式
積の微分則と $\nabla\cdot\bm r=3$、$\nabla r^{-3}=-3\bm r/r^5$ より
$$\nabla\cdot\left(\frac{\bm r}{r^3}\right)=\frac3{r^3}-\frac{3\bm r\cdot\bm r}{r^5}=0\quad(r>0).$$

# (2) | 原点を含む球での積分
球面 $x^2+y^2+z^2=R^2$（$R>0$）の表面を $S$、内部を $V$ とするとき、次の積分 $F$ を求めよ。
$$F=\iiint_V\nabla\cdot\bm A\,\dd V.$$
@解答
$F=4\pi$（分布として）
@途中式
球面上では $\bm n=\bm r/R$ なので、流束は
$$\iint_S\bm A\cdot\bm n\,\dd S=\frac1{R^2}\iint_S\dd S=4\pi.$$
@解説
ただし、$\bm A$ は原点で未定義のため、原点を含む球に通常のガウスの定理を直接適用してはならない。$F=4\pi$ は、原点に集中する発散を含めた分布としての値である。
$$\nabla\cdot\left(\frac{\bm r}{r^3}\right)=4\pi\delta^{(3)}(\bm r)$$
一方、通常の発散は $r>0$ で $0$ であり、原点を除いた領域の体積積分（広義積分）は $0$。原点での寄与を扱うかどうかを区別すること。
