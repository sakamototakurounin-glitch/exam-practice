---
subject: mathematical-physics
category: exercise
kind: 宿題
unit: 勾配・発散・回転・ラプラシアン
session: 9
course: 物理数学1B
title: 第9週 宿題
pdf: 問題 | mathematical-physics/mp1b.pdf | 宿題=6@4.5-42.6
pdf: 解答 | mathematical-physics/mp1b.pdf | 宿題=16@44.5-95.1, 宿題=17@4.8-42.2
answers: pdf
important: q3 q4
---

# 大問1 | 平面の発散と回転
平面上のベクトル場
$$\begin{gathered}(x,y),\quad(y,x),\quad(x,-y),\\(y,-x),\quad(2x,-1),\quad(2xy,x^2)\end{gathered}$$
の発散と回転をそれぞれ求めよ。ここでは2次元の回転を $\partial_xA_y-\partial_yA_x$ とする。
@解答
$$\begin{array}{lcc}\hline\bm A&\nabla\cdot\bm A&\operatorname{rot}\bm A\\\hline(x,y)&2&0\\(y,x)&0&0\\(x,-y)&0&0\\(y,-x)&0&-2\\(2x,-1)&2&0\\(2xy,x^2)&2y&0\\\hline\end{array}$$
@途中式
2次元の発散 $\partial_xA_x+\partial_yA_y$、回転 $\partial_xA_y-\partial_yA_x$ に代入する。

例えば最後は $\partial_x(2xy)=2y$、$\partial_x(x^2)-\partial_y(2xy)=2x-2x=0$。

# 大問2 | 剛体回転の速度場
$\bm\omega=\omega_1\ih+\omega_2\jh+\omega_3\kh$ を定ベクトル、$\bm r=x\ih+y\jh+z\kh$ とし、$\bm v=\bm\omega\times\bm r$ の発散と回転を求めよ。
@解答
$$\nabla\cdot\bm v=0,\qquad\nabla\times\bm v=2\bm\omega$$
@途中式
外積を成分表示すると
$$\bm v=(\omega_2z-\omega_3y,\ \omega_3x-\omega_1z,\ \omega_1y-\omega_2x).$$
各成分の同じ座標での微分は $0$ なので $\nabla\cdot\bm v=0$。回転は
$$\nabla\times\bm v=(\omega_1+\omega_1,\omega_2+\omega_2,\omega_3+\omega_3)=2\bm\omega$$

# 大問3 | 動径方向の場の発散
$r\ne0$ とする。

## (i)
2次元 $\bm r=(x,y)$ に対する $\displaystyle\nabla\cdot\frac{\bm r}{r^2}$ を計算せよ。
@解答
$0\quad(r>0)$
@途中式
2次元では
$$\nabla\cdot\frac{\bm r}{r^2}=\frac2{r^2}-\frac{2(x^2+y^2)}{r^4}=0\quad(r>0).$$
@解説
原点は定義されないため、この通常の偏微分の計算には含めない。

## (ii)
3次元 $\bm r=(x,y,z)$ に対する $\displaystyle\nabla\cdot\frac{\bm r}{r^3}$ を計算せよ。
@解答
$0\quad(r>0)$
@途中式
3次元では
$$\nabla\cdot\frac{\bm r}{r^3}=\frac3{r^3}-\frac{3(x^2+y^2+z^2)}{r^5}=0\quad(r>0).$$
@解説
原点は定義されないため、この通常の偏微分の計算には含めない。

# 大問4 | r f(r) の発散と回転
3次元の位置ベクトル $\bm r=(x,y,z)$ に対し、$\nabla\cdot[\bm rf(r)]$ と $\nabla\times[\bm rf(r)]$ を求めよ。
@解答
$$\begin{gathered}\nabla\cdot[\bm rf(r)]=3f(r)+rf'(r),\\\nabla\times[\bm rf(r)]=\bm0\end{gathered}$$
@途中式
$\partial_xf(r)=f'(r)x/r$ などと積の微分を使うと
$$\begin{aligned}&\nabla\cdot[\bm rf(r)]=3f(r)+\frac{x^2+y^2+z^2}rf'(r)\\&=3f(r)+rf'(r).\end{aligned}$$
$\nabla\times(\bm rf)=\nabla f\times\bm r+f(\nabla\times\bm r)$、$\nabla f=(f'/r)\bm r$ より $\nabla\times[\bm rf(r)]=\bm0$。

# 大問5 | 発散と回転の意味
平面ベクトル場 $(x,y)$ と $(-y,x)$ が、それぞれ一様な発散と一様な回転を持つ理由を直観的に説明せよ。
@解答
$(x,y)$ は原点から離れるほど強い放射状の流れであり、どこでも $\nabla\cdot\bm A=2$。$(-y,x)$ は原点のまわりの反時計回りの剛体回転の速度場に相当し、どこでも回転が $2$。どちらも値が位置に依らないため「一様」である。

# 大問6 | 恒等式
次の恒等式を確かめよ。ただし $r>0$。
$$\begin{gathered}\nabla\times\bm r=\bm0,\quad\nabla\times(\nabla\phi)=\bm0,\\\nabla\cdot(\nabla\times\bm A)=0,\quad\nabla^2(1/r)=0.\end{gathered}$$
@解答
$\nabla\times\bm r=0$ は $\partial_yz-\partial_zy$ などがすべて $0$ であることから従う。$\nabla\times(\nabla\phi)=0$、$\nabla\cdot(\nabla\times\bm A)=0$ は二階混合偏微分を交換すると項が打ち消し合う。さらに $r>0$ で $f(r)=1/r$ を公式に代入すると
$$\nabla^2(1/r)=\left(\frac2{r^3}\right)+\frac2r\left(-\frac1{r^2}\right)=0$$

# 大問7 | 磁気双極子
$\bm m=(0,0,m)$ とするとき、$\bm m\times\bm r$ と $\displaystyle\nabla\times\left(\frac{\bm m\times\bm r}{r^3}\right)$ を計算せよ。磁気双極子のベクトルポテンシャル $\displaystyle\bm A=\frac{\mu_0}{4\pi}\frac{\bm m\times\bm r}{r^3}$ に対する磁場 $\bm B=\nabla\times\bm A$ も表せ。
@解答
$$\bm m\times\bm r=(-my,mx,0)$$

$$\nabla\times\left(\frac{\bm m\times\bm r}{r^3}\right)=\frac{3(\bm m\cdot\bm r)\bm r}{r^5}-\frac{\bm m}{r^3}$$

$$\bm B=\frac{\mu_0}{4\pi r^3}\{3(\bm m\cdot\rh)\rh-\bm m\}\quad(r>0)$$
@途中式
一般の定ベクトル $\bm a$ について、$\nabla\times(f\bm C)=\nabla f\times\bm C+f\nabla\times\bm C$ と $f=r^{-3}$、$\bm C=\bm a\times\bm r$ を使う。
$$\nabla r^{-3}=-\frac{3\bm r}{r^5},\quad\nabla\times(\bm a\times\bm r)=2\bm a.$$
三重積 $\bm r\times(\bm a\times\bm r)=r^2\bm a-(\bm a\cdot\bm r)\bm r$ を代入すると
$$\begin{aligned}\nabla\times\frac{\bm a\times\bm r}{r^3}&=-\frac3{r^5}\{r^2\bm a-(\bm a\cdot\bm r)\bm r\}+\frac{2\bm a}{r^3}\\&=\frac{3(\bm a\cdot\bm r)\bm r}{r^5}-\frac{\bm a}{r^3}.\end{aligned}$$
$\bm a=\bm m$ と置けば宿題の答え。
@解説
PDF では大問7・大問8の解答がまとめて書かれているため、共通の計算を両方に載せている。

# 大問8 | 回転の証明
$\bm a$ を定ベクトル、$r=|\bm r|$ とするとき、
$$\nabla\times\left(\frac{\bm a\times\bm r}{r^3}\right)=-\frac{\bm a}{r^3}+3\frac{\bm a\cdot\bm r}{r^5}\bm r$$
を証明せよ。
@解答
$$\nabla\times\frac{\bm a\times\bm r}{r^3}=\frac{3(\bm a\cdot\bm r)\bm r}{r^5}-\frac{\bm a}{r^3}$$
@途中式
一般の定ベクトル $\bm a$ について、$\nabla\times(f\bm C)=\nabla f\times\bm C+f\nabla\times\bm C$ と $f=r^{-3}$、$\bm C=\bm a\times\bm r$ を使う。
$$\nabla r^{-3}=-\frac{3\bm r}{r^5},\quad\nabla\times(\bm a\times\bm r)=2\bm a.$$
三重積 $\bm r\times(\bm a\times\bm r)=r^2\bm a-(\bm a\cdot\bm r)\bm r$ を代入すると
$$\begin{aligned}\nabla\times\frac{\bm a\times\bm r}{r^3}&=-\frac3{r^5}\{r^2\bm a-(\bm a\cdot\bm r)\bm r\}+\frac{2\bm a}{r^3}\\&=\frac{3(\bm a\cdot\bm r)\bm r}{r^5}-\frac{\bm a}{r^3}.\end{aligned}$$
