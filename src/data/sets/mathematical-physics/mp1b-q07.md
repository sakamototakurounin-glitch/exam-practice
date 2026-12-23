---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 重積分・線積分・面積分
session: 7
course: 物理数学1B
title: 第7回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=9@4.5-14.0
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=21@50.1-73.1
answers: pdf
important: q2
---

# (1) | 線積分
$\displaystyle\int_C(y^2\,\dd x+x\,\dd y)$ を、$C_1:y=x$ と $C_2:y=x^2$ のそれぞれに沿って $(0,0)$ から $(1,1)$ まで積分せよ。
@解答
$$I_{C_1}=\frac56,\qquad I_{C_2}=\frac{13}{15}$$
@途中式
$C_1$ では $y=x,\ \dd y=\dd x$、$C_2$ では $y=x^2,\ \dd y=2x\,\dd x$。
$$\begin{aligned}I_{C_1}&=\int_0^1(x^2+x)\,\dd x=\frac56,\\I_{C_2}&=\int_0^1(x^4+2x^2)\,\dd x=\frac{13}{15}.\end{aligned}$$

# (2) | 曲面積
放物面 $z=3-x^2-y^2$ の $z\ge0$ の部分を $S$ とするとき、表面積 $\displaystyle\iint_S\dd S$ を求めよ。
@解答
$\displaystyle\frac\pi6(13\sqrt{13}-1)$
@途中式
$z=f(x,y)=3-x^2-y^2$ から $f_x=-2x,\ f_y=-2y$。射影領域は $x^2+y^2\le3$。
$$\begin{aligned}\iint_S\dd S&=\iint_{x^2+y^2\le3}\sqrt{1+4x^2+4y^2}\,\dd x\,\dd y\\&=2\pi\int_0^{\sqrt3}r\sqrt{1+4r^2}\,\dd r=\frac\pi6\left[(1+4r^2)^{3/2}\right]_0^{\sqrt3}\\&=\frac\pi6(13\sqrt{13}-1).\end{aligned}$$
