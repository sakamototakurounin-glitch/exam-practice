---
title: ベクトルの微分と曲線
summary: 位置ベクトルの微分から、道のり・接線・曲率を求める
sets: mp1b-w01, mp1b-w02, mp1b-2023-final, mp1b-final, mp1b-final-undated
---
質点の運動は、時刻 $t$ の関数である位置ベクトル $\bm r(t)$ によって記述される。この章では、$\bm r(t)$ の微分から、質点の速さ、移動した道のり、軌道の曲がり具合を求める方法を学ぶ。

## ベクトルの微分

時刻 $t$ に依存するベクトル $\bm A(t)$ の微分は、次のように定義される。
$$\frac{\dd\bm A}{\dd t}=\lim_{\Delta t\to0}\frac{\bm A(t+\Delta t)-\bm A(t)}{\Delta t}$$

直交座標系の基底 $\ih,\jh,\kh$ は時刻によらないので、ベクトルの微分は**成分ごとの微分**となる。$\bm r=(x,y,z)$ のとき、速度は $\bm v=(\dot x,\dot y,\dot z)$、加速度は $\bm a=(\ddot x,\ddot y,\ddot z)$ である。

積の微分については、次の公式が成り立つ。
$$\begin{aligned}(f\bm A)'&=f'\bm A+f\bm A'\\(\bm A\cdot\bm B)'&=\bm A'\cdot\bm B+\bm A\cdot\bm B'\\(\bm A\times\bm B)'&=\bm A'\times\bm B+\bm A\times\bm B'\end{aligned}$$

外積では交換法則が成り立たないため、**積の順序を保つ**必要がある。

大きさが一定のベクトルでは、$\bm A\cdot\bm A$ が一定である。両辺を微分すると $2\bm A\cdot\bm A'=0$ となるから、次の性質が得られる。
$$|\bm A|=\text{一定}\ \Rightarrow\ \bm A\perp\bm A'$$

すなわち、大きさの一定なベクトルの微分は、もとのベクトルに垂直である。等速円運動において速度が位置ベクトルに垂直であることは、その一例である。この性質は、後に主法線ベクトルを定義する際にも用いる。

## 道のり

微小時間 $\dd t$ の間に質点が進む距離は $|\bm v|\,\dd t$ である。したがって、時刻 $t_0$ から $t$ までの道のり $s$ は、次式で与えられる。
$$s(t)=\int_{t_0}^t|\bm v(t')|\,\dd t',\qquad\frac{\dd s}{\dd t}=|\bm v|$$

道のりは速度の大きさの積分であり、始点と終点を結ぶ変位ベクトルの大きさとは一般に異なる。

## 単位接線ベクトル

速度 $\bm v$ は軌道の接線方向を向く。$\bm v\ne\bm0$ のとき、これを大きさ $1$ にしたものを**単位接線ベクトル**という。
$$\bm t=\frac{\bm v}{|\bm v|}=\frac{\dd\bm r}{\dd s}$$

第2の等式は、道のり $s$ をパラメータとして位置ベクトルを微分すると、常に大きさ $1$ のベクトルが得られることを示している。

## 曲率と主法線ベクトル

曲線が曲がっているとき、接線の方向は道のりとともに変化する。$|\bm t|=1$ は一定であるから、$\frac{\dd\bm t}{\dd s}$ は $\bm t$ に垂直である。そこで、その大きさ $\kappa$ を**曲率**、その向きの単位ベクトル $\bm n$ を**主法線ベクトル**という。
$$\frac{\dd\bm t}{\dd s}=\kappa\bm n,\qquad\kappa=\left|\frac{\dd\bm t}{\dd s}\right|,\qquad\rho=\frac1\kappa$$

$\rho$ を**曲率半径**という。これは、その点の近くで曲線を最もよく近似する円の半径である。曲がり方が急であるほど、$\rho$ は小さく、$\kappa$ は大きい。直線では $\kappa=0$ であり、$\bm n$ は定義されない。

![曲線の接線ベクトル t と主法線ベクトル n、その点にぴったり合う半径 ρ の円](notes/curvature.svg)

曲線が時刻 $t$ で表されている場合は、$s$ を具体的に求めなくても、連鎖律によって次のように計算できる。
$$\frac{\dd\bm t}{\dd s}=\frac{\dd\bm t/\dd t}{\dd s/\dd t}=\frac{\dot{\bm t}}{|\bm v|}$$

:::例題 らせんの曲率
$\bm r=(a\cos\omega t,\ a\sin\omega t,\ bt)$（$a,\omega>0$）で表される曲線の道のり、単位接線ベクトル、曲率、主法線ベクトルを求めよ。

**解。** 速度は $\bm v=(-a\omega\sin\omega t,\ a\omega\cos\omega t,\ b)$ である。その大きさは一定であり、これを $v$ とおく。$t=0$ から測った道のりは $s=vt$ となる。
$$|\bm v|=\sqrt{a^2\omega^2+b^2}=v,\qquad s=vt$$

単位接線ベクトルは次のとおりである。
$$\bm t=\frac1v(-a\omega\sin\omega t,\ a\omega\cos\omega t,\ b)$$

これを $s$ で微分する。
$$\frac{\dd\bm t}{\dd s}=\frac{\dot{\bm t}}v=\frac{a\omega^2}{v^2}(-\cos\omega t,\ -\sin\omega t,\ 0)$$

大きさと向きに分けると、曲率と主法線ベクトルが得られる。
$$\kappa=\frac{a\omega^2}{a^2\omega^2+b^2},\qquad\bm n=(-\cos\omega t,\ -\sin\omega t,\ 0)$$

$\bm n$ は常に $z$ 軸に向かう水平方向を向く。$b=0$ とすると $\kappa=1/a$ となり、半径 $a$ の円の曲率に一致する。
:::

平面曲線 $y=f(x)$ の曲率は、$\bm r=(x,f(x))$ とおいて同様に計算すると、次のようになる。
$$\kappa=\frac{|f''(x)|}{\{1+f'(x)^2\}^{3/2}}$$

とくに $f'(x)=0$ となる点では、$\kappa=|f''(x)|$ である。たとえば、放物線 $y=cx^2$ の頂点における曲率半径は $\frac1{2|c|}$ となる。

## 加速度の接線成分と法線成分

$\bm v=v\bm t$（$v=|\bm v|$）を時間で微分し、$\dot{\bm t}=v\kappa\bm n$ を用いる。
$$\bm a=\dot v\bm t+v\dot{\bm t}=\dot v\bm t+v^2\kappa\bm n$$

$\kappa=1/\rho$ であるから、加速度は次のように分解される。
$$\bm a=\frac{\dd v}{\dd t}\bm t+\frac{v^2}\rho\bm n$$

第1項は速さの変化を、第2項は運動の向きの変化を表す。速さが一定であっても、軌道が曲がっていれば加速度は $\bm0$ ではない。

半径 $r$ の等速円運動における向心加速度 $v^2/r$ は、第2項の特別な場合である。一般の曲線運動でも、法線方向の加速度は、各瞬間における半径 $\rho$ の円運動の向心加速度とみなすことができる。

また、この分解から $\bm v\times\bm a=v^3\kappa\,\bm t\times\bm n$ となるので、曲率は次式でも計算できる。主法線ベクトルを必要としない場合には、この式が簡便である。
$$\kappa=\frac{|\bm v\times\bm a|}{|\bm v|^3}$$

:::まとめ
- 直交座標系では、ベクトルの微分は成分ごとに行う。大きさの一定なベクトルの微分は、もとのベクトルに垂直である。
- 道のりは速さの積分であり、単位接線ベクトルは $\bm t=\bm v/|\bm v|$ である。
- 曲率と主法線ベクトルは、$\dot{\bm t}/|\bm v|=\kappa\bm n$ から同時に求められる。
- 加速度は、接線成分 $\dot v$ と法線成分 $v^2/\rho$ に分解される。
:::
