---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 勾配・発散・回転・ラプラシアン
session: 10
course: 物理数学1B
title: 第10週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=6@42.6-59.8
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=17@42.2-95.1
answers: pdf
important: q4
---

# 大問1 | 極座標の勾配
2次元直交座標の勾配演算子 $\nabla=\ih\partial_x+\jh\partial_y$ を、極座標 $(r,\theta)$ と単位ベクトル $\eh_r,\eh_\theta$ で表せ。
@解答
$$\nabla=\eh_r\frac\partial{\partial r}+\eh_\theta\frac1r\frac\partial{\partial\theta}$$
@途中式
$x=r\cos\theta,y=r\sin\theta$ から連鎖律で
$$\partial_x=\cos\theta\,\partial_r-\frac{\sin\theta}r\partial_\theta,\quad\partial_y=\sin\theta\,\partial_r+\frac{\cos\theta}r\partial_\theta.$$
これを $\nabla=\ih\partial_x+\jh\partial_y$ に代入し、$\eh_r=\cos\theta\,\ih+\sin\theta\,\jh$、$\eh_\theta=-\sin\theta\,\ih+\cos\theta\,\jh$ でまとめると、上の式を得る。

# 大問2 | 極座標の発散
2次元直交座標での発散 $\nabla\cdot\bm A=\partial_xA_x+\partial_yA_y$ を、極座標 $(r,\theta)$ と成分 $A_r(r,\theta),A_\theta(r,\theta)$ で表せ。
@解答
$$\nabla\cdot\bm A=\frac1r\frac{\partial(rA_r)}{\partial r}+\frac1r\frac{\partial A_\theta}{\partial\theta}$$
@途中式
直交座標成分は
$$\begin{aligned}A_x&=A_r(r,\theta)\cos\theta-A_\theta(r,\theta)\sin\theta,\\A_y&=A_r(r,\theta)\sin\theta+A_\theta(r,\theta)\cos\theta.\end{aligned}$$
(1) の $\partial_x,\partial_y$ を使い、$A_r,A_\theta$ も $\theta$ の関数として積の微分を行う。すると
$$\begin{aligned}\partial_xA_x+\partial_yA_y&=\partial_rA_r+\frac{A_r}r+\frac1r\partial_\theta A_\theta\\&=\frac1r\frac{\partial(rA_r)}{\partial r}+\frac1r\frac{\partial A_\theta}{\partial\theta}.\end{aligned}$$
@解説
$A_r/r$ の項は、極座標の基底が位置によって変わるために現れる。

# 大問3 | 球対称関数のラプラシアン
原点からの距離 $r$ だけに依存する3次元のスカラー関数 $F(r)$ に対して、
$$\nabla^2F=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2\frac{\dd F}{\dd r}\right)$$
であることを示せ。
@解答
$$\nabla^2F=F''(r)+\frac2rF'(r)=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2\frac{\dd F}{\dd r}\right)$$
@途中式
$r=\sqrt{x^2+y^2+z^2}$ から $\partial_xr=x/r$。$F=F(r)$ に2回偏微分を行うと
$$\begin{aligned}\partial_xF&=F'(r)\frac xr,\\\partial_{xx}F&=F''(r)\frac{x^2}{r^2}+F'(r)\left(\frac1r-\frac{x^2}{r^3}\right).\end{aligned}$$
同様の $y,z$ 成分を足し、$x^2+y^2+z^2=r^2$ を使えば
$$\begin{aligned}\nabla^2F&=F''(r)\frac{r^2}{r^2}+F'(r)\left(\frac3r-\frac{r^2}{r^3}\right)\\&=F''(r)+\frac2rF'(r).\end{aligned}$$
@解説
この式は $r>0$ で成り立つ。

# 大問4 | 球対称関数のラプラシアン
3次元で $r=\sqrt{x^2+y^2+z^2}$ とするとき、$\nabla^2f(r)$ を計算せよ。
@解答
$$\nabla^2f(r)=f''(r)+\frac2rf'(r)=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2\frac{\dd f}{\dd r}\right)$$
@途中式
$r=\sqrt{x^2+y^2+z^2}$ から $\partial_xr=x/r$。$F=F(r)$ に2回偏微分を行うと
$$\begin{aligned}\partial_xF&=F'(r)\frac xr,\\\partial_{xx}F&=F''(r)\frac{x^2}{r^2}+F'(r)\left(\frac1r-\frac{x^2}{r^3}\right).\end{aligned}$$
同様の $y,z$ 成分を足し、$x^2+y^2+z^2=r^2$ を使えば
$$\begin{aligned}\nabla^2F&=F''(r)\frac{r^2}{r^2}+F'(r)\left(\frac3r-\frac{r^2}{r^3}\right)\\&=F''(r)+\frac2rF'(r).\end{aligned}$$
$F$ を $f$ と読み替えたものが答え。
@解説
この式は $r>0$ で成り立つ。PDF では大問3・大問4の解答がまとめて書かれているため、共通の計算を両方に載せている。
