---
subject: mathematical-physics
category: exercise
kind: 小テスト
unit: 勾配・発散・回転・ラプラシアン
session: 10
course: 物理数学1B
title: 第10回 小テスト
pdf: 問題 | mathematical-physics/mp1b.pdf | 小テスト=9@31.6-40.9
pdf: 解答 | mathematical-physics/mp1b.pdf | 小テスト=22@9.8-31.4
answers: pdf
important: q2
---

原点からの距離 $r$ のみに依存する3次元スカラー関数 $F(r)$ について、$\nabla^2F$ を以下の手順で計算せよ。

# (1) | 2階偏微分
$\displaystyle\frac{\partial^2F}{\partial x^2}$ を $x,r,\,\dd F/\dd r,\,\dd^2F/\dd r^2$ で表せ。
@解答
$$\frac{\partial^2F}{\partial x^2}=\left(\frac1r-\frac{x^2}{r^3}\right)\frac{\dd F}{\dd r}+\frac{x^2}{r^2}\frac{\dd^2F}{\dd r^2}$$
@途中式
$\partial r/\partial x=x/r$ より、$r>0$ で $\displaystyle\partial_xF=\frac xr\frac{\dd F}{\dd r}$。もう1回偏微分すると
$$\frac{\partial^2F}{\partial x^2}=\frac\partial{\partial x}\left(\frac xr\frac{\dd F}{\dd r}\right)$$
となり、上の式を得る。

# (2) | ラプラシアン
$\nabla^2F$ を $r,\,\dd F/\dd r,\,\dd^2F/\dd r^2$ で表せ。
@解答
$$\nabla^2F=\frac{\dd^2F}{\dd r^2}+\frac2r\frac{\dd F}{\dd r}$$
@途中式
$y,z$ についても同様の式を作って加える。$x^2+y^2+z^2=r^2$ より
$$\begin{aligned}\nabla^2F&=\left(\frac3r-\frac{r^2}{r^3}\right)\frac{\dd F}{\dd r}+\frac{r^2}{r^2}\frac{\dd^2F}{\dd r^2}\\&=\frac{\dd^2F}{\dd r^2}+\frac2r\frac{\dd F}{\dd r}=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2\frac{\dd F}{\dd r}\right).\end{aligned}$$
