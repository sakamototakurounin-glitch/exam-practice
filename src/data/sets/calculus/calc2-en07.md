---
subject: calculus
category: exercise
kind: 授業演習
session: 7
course: 微積演習
title: 第7回 合成関数の微分
pdf: 問題 | calculus/calc2-enshu.pdf | 13@0-15.3, 13@26-33.3, 13@53.6-72.6, 14@0-15.7, 14@84.2-96.1
pdf: 解答 | calculus/calc2-enshu.pdf | 例題7.1=13@15.3-26, 例題7.2=13@33.3-53.6, 例題7.3=14@15.7-84.2, 36
answers: pdf
---

# 例題7.1 {#ex1}
$C^1$ 級関数 $f=f(x,y)$ に対し，$g(t)=f(t^2,t^3)$ とおく。このとき，$\dfrac{\dd g}{\dd t}$ を $f_x,f_y$ を用いて表せ。
@解答
$$\frac{\dd g}{\dd t}(t)=2tf_x(t^2,t^3)+3t^2f_y(t^2,t^3)$$
@途中式
すべての $t$ に対して
$$\begin{aligned}\frac{\dd g}{\dd t}(t)&=\frac{\dd}{\dd t}f(t^2,t^3)\\&=\frac{\partial f}{\partial x}(t^2,t^3)\frac{\dd}{\dd t}(t^2)+\frac{\partial f}{\partial y}(t^2,t^3)\frac{\dd}{\dd t}(t^3).\end{aligned}$$

# 例題7.2 {#ex2}
$C^1$ 級関数 $f=f(x,y)$ に対し，$g(s,t)=f(s^2+t^2,st)$ とおく。このとき，$\dfrac{\partial g}{\partial s}$ と $\dfrac{\partial g}{\partial t}$ を $f_x,f_y$ を用いて表せ。
@解答
$$\begin{aligned}\frac{\partial g}{\partial s}(s,t)&=2sf_x(s^2+t^2,st)+tf_y(s^2+t^2,st),\\\frac{\partial g}{\partial t}(s,t)&=2tf_x(s^2+t^2,st)+sf_y(s^2+t^2,st)\end{aligned}$$
@途中式
すべての $s,t$ に対して
$$\begin{aligned}\frac{\partial g}{\partial s}(s,t)&=\frac{\partial f}{\partial x}(s^2+t^2,st)\frac\partial{\partial s}(s^2+t^2)\\&\quad+\frac{\partial f}{\partial y}(s^2+t^2,st)\frac\partial{\partial s}(st),\\\frac{\partial g}{\partial t}(s,t)&=\frac{\partial f}{\partial x}(s^2+t^2,st)\frac\partial{\partial t}(s^2+t^2)\\&\quad+\frac{\partial f}{\partial y}(s^2+t^2,st)\frac\partial{\partial t}(st).\end{aligned}$$

# 問7.1 {#q1}
$f=f(x,y)$ を $C^1$ 級関数とする。このとき，次の関数 $g$ に対して $\dfrac{\dd g}{\dd t}$ を $f_x,f_y$ を用いて表せ。

## (1)
$g(t)=f(t^3+t^5,t^4-t)$
@解答
$g'(t)=(3t^2+5t^4)f_x+(4t^3-1)f_y$
@解説
連鎖律 $g'=f_xx'+f_yy'$ を用いる（偏導関数は各合成関数の内側の点で評価する）。

## (2)
$g(t)=f(e^{-t},e^{2t})$
@解答
$g'(t)=-e^{-t}f_x+2e^{2t}f_y$

# 問7.2 {#q2}
$f=f(x,y)$ を $C^1$ 級関数とする。このとき，次の関数 $g$ に対して $\dfrac{\partial g}{\partial s}$ と $\dfrac{\partial g}{\partial t}$ を $f_x,f_y$ を用いて表せ。

## (1)
$g(s,t)=f(s^2-t^2,s+t^3)$
@解答
$g_s=2sf_x+f_y,\quad g_t=-2tf_x+3t^2f_y$
@解説
連鎖律 $g_s=f_xx_s+f_yy_s,\ g_t=f_xx_t+f_yy_t$ を用いる。$f_x,f_y$ は $g$ の定義式の内側の点で評価している。

## (2)
$g(s,t)=f(\sin(s+t^2),\cos(s^2-t))$
@解答
$$\begin{aligned}g_s&=\cos(s+t^2)f_x-2s\sin(s^2-t)f_y,\\g_t&=2t\cos(s+t^2)f_x+\sin(s^2-t)f_y\end{aligned}$$

# 例題7.3 {#ex3}
$C^1$ 級関数 $f=f(x,y)$ に対し，$g(r,\theta)=f(r\cos\theta,r\sin\theta)$ とおく。このとき，$r>0$ と $\theta\in\mathbb R$ に対して
$$\begin{aligned}&\left(\frac{\partial f}{\partial x}(r\cos\theta,r\sin\theta)\right)^2+\left(\frac{\partial f}{\partial y}(r\cos\theta,r\sin\theta)\right)^2\\&=\left(\frac{\partial g}{\partial r}(r,\theta)\right)^2+\frac1{r^2}\left(\frac{\partial g}{\partial\theta}(r,\theta)\right)^2\end{aligned}$$
が成り立つことを示せ。
@途中式
以下，$f$ の偏導関数はすべて点 $(r\cos\theta,r\sin\theta)$ での値とする。すべての $r>0$ と $\theta\in\mathbb R$ に対して
$$\begin{aligned}\frac{\partial g}{\partial r}&=\frac{\partial f}{\partial x}\frac\partial{\partial r}(r\cos\theta)+\frac{\partial f}{\partial y}\frac\partial{\partial r}(r\sin\theta)\\&=\frac{\partial f}{\partial x}\cos\theta+\frac{\partial f}{\partial y}\sin\theta,\\\frac{\partial g}{\partial\theta}&=\frac{\partial f}{\partial x}\frac\partial{\partial\theta}(r\cos\theta)+\frac{\partial f}{\partial y}\frac\partial{\partial\theta}(r\sin\theta)\\&=-r\frac{\partial f}{\partial x}\sin\theta+r\frac{\partial f}{\partial y}\cos\theta\end{aligned}$$
となるので，特に
$$\begin{aligned}\left(\frac{\partial g}{\partial r}\right)^2&=\left(\frac{\partial f}{\partial x}\right)^2\cos^2\theta+2\frac{\partial f}{\partial x}\frac{\partial f}{\partial y}\cos\theta\sin\theta\\&\quad+\left(\frac{\partial f}{\partial y}\right)^2\sin^2\theta,\\\frac1{r^2}\left(\frac{\partial g}{\partial\theta}\right)^2&=\left(\frac{\partial f}{\partial x}\right)^2\sin^2\theta-2\frac{\partial f}{\partial x}\frac{\partial f}{\partial y}\sin\theta\cos\theta\\&\quad+\left(\frac{\partial f}{\partial y}\right)^2\cos^2\theta.\end{aligned}$$
$\sin^2\theta+\cos^2\theta=1$ であるから，この2つの等式の辺々を足し合わせればよい。

# 問7.3 {#q3}
$C^2$ 級関数 $f=f(x,y)$ に対し，$g(r,\theta)=f(r\cos\theta,r\sin\theta)$ とおく。このとき，$r>0$ と $\theta\in\mathbb R$ に対して
$$\begin{aligned}&\frac{\partial^2f}{\partial x^2}(r\cos\theta,r\sin\theta)+\frac{\partial^2f}{\partial y^2}(r\cos\theta,r\sin\theta)\\&=\frac{\partial^2g}{\partial r^2}(r,\theta)+\frac1r\frac{\partial g}{\partial r}(r,\theta)+\frac1{r^2}\frac{\partial^2g}{\partial\theta^2}(r,\theta)\end{aligned}$$
が成り立つことを示せ。
@途中式
$c=\cos\theta,\ s=\sin\theta$ と略記し，$f$ の偏導関数は $(rc,rs)$ で評価する。連鎖律より
$$g_r=cf_x+sf_y,\qquad g_\theta=-rsf_x+rcf_y.$$
さらに微分すると（$f_{xy}=f_{yx}$）
$$\begin{aligned}g_{rr}&=c^2f_{xx}+2csf_{xy}+s^2f_{yy},\\g_{\theta\theta}&=-r(cf_x+sf_y)\\&\quad+r^2(s^2f_{xx}-2csf_{xy}+c^2f_{yy}).\end{aligned}$$
ゆえに $r>0$ のとき，
$$\begin{aligned}g_{rr}+\frac1rg_r+\frac1{r^2}g_{\theta\theta}&=(c^2+s^2)f_{xx}+(s^2+c^2)f_{yy}\\&=f_{xx}+f_{yy}.\end{aligned}$$
これで示された。
