---
title: ベクトルの微分と曲線
summary: 動く点の道のりと、道の曲がり具合を計算する
sets: mp1b-w01, mp1b-w02, mp1b-2023-final, mp1b-final, mp1b-final-undated
---
車で山道を走っているところを想像してください。スピードメーターが示す速さ、走った道のり、カーブのきつさ。この章では、これらをすべて、位置ベクトル $\bm r(t)$ の微分から計算できるようにします。

## ベクトルを微分する

時刻とともに変わるベクトル $\bm A(t)$ の微分は、
$$\frac{\dd\bm A}{\dd t}=\lim_{\Delta t\to0}\frac{\bm A(t+\Delta t)-\bm A(t)}{\Delta t}$$
です。直角座標では基底 $\ih,\jh,\kh$ が動かないので、**成分ごとに微分するだけ**です。$\bm r=(x,y,z)$ なら、速度は $\bm v=(\dot x,\dot y,\dot z)$、加速度は $\bm a=(\ddot x,\ddot y,\ddot z)$ となります。

積の微分も、ふつうの関数と同じ形です。
$$\begin{aligned}(f\bm A)'&=f'\bm A+f\bm A'\\(\bm A\cdot\bm B)'&=\bm A'\cdot\bm B+\bm A\cdot\bm B'\\(\bm A\times\bm B)'&=\bm A'\times\bm B+\bm A\times\bm B'\end{aligned}$$
外積だけは、**かける順番を変えてはいけません**。

ここから、とても役に立つ事実が出てきます。長さが一定のベクトルでは $\bm A\cdot\bm A=$ 一定なので、微分すると $2\bm A\cdot\bm A'=0$、つまり
$$|\bm A|=\text{一定}\ \Rightarrow\ \bm A\perp\bm A'$$
です。長さを変えずに変化するには、横に動くしかない、ということです。円運動で速度が半径に垂直なのも、このあとの法線ベクトルも、すべてこれで説明できます。

## 道のり

短い時間 $\dd t$ に進む距離は「速さ×時間」なので、時刻 $t_0$ から $t$ までの道のりは
$$s(t)=\int_{t_0}^t|\bm v(t')|\,\dd t',\qquad\frac{\dd s}{\dd t}=|\bm v|$$
です。先に速度の大きさを求め、それから積分します。変位（最初と最後を結ぶベクトル）の大きさとは違うので注意してください。

## 接線の向き

速度 $\bm v$ は、いつも道の接線の方向を向いています。長さを $1$ にしたものが**単位接線ベクトル**です。
$$\bm t=\frac{\bm v}{|\bm v|}=\frac{\dd\bm r}{\dd s}$$
後ろの式は、「時刻」ではなく「道のり」で微分すれば、自動的に長さが $1$ になることを表します。$\dd s$ だけ進んだときの移動距離が、ちょうど $\dd s$ だからです。

## 曲がり具合

道が曲がるとは、接線の向きが変わることです。そこで、道のりに対する $\bm t$ の変化の速さを調べます。$|\bm t|=1$ は一定なので、先ほどの事実から $\frac{\dd\bm t}{\dd s}$ は $\bm t$ に垂直です。この向きの単位ベクトルを**主法線ベクトル** $\bm n$、大きさを**曲率** $\kappa$ といいます。
$$\frac{\dd\bm t}{\dd s}=\kappa\bm n,\qquad\kappa=\left|\frac{\dd\bm t}{\dd s}\right|,\qquad\rho=\frac1\kappa$$

$\rho$ を**曲率半径**といいます。その点で道に一番ぴったり合う円の半径です。急なカーブほど円は小さく、$\kappa$ は大きくなります。直線では $\kappa=0$ です。

![曲線の接線ベクトル t と主法線ベクトル n、その点にぴったり合う半径 ρ の円](notes/curvature.svg)

実際の計算では、道のり $s$ の式を作らなくても、連鎖律で
$$\frac{\dd\bm t}{\dd s}=\frac{\dd\bm t/\dd t}{\dd s/\dd t}=\frac{\dot{\bm t}}{|\bm v|}$$
とすれば求まります。

:::例題 らせんの曲率
$\bm r=(a\cos\omega t,\ a\sin\omega t,\ bt)$ で考えます。

**速さと道のり。** $\bm v=(-a\omega\sin\omega t,\ a\omega\cos\omega t,\ b)$ なので
$$|\bm v|=\sqrt{a^2\omega^2+b^2}=v\quad(\text{一定}),\qquad s=vt$$

**接線。** $\bm t=\dfrac1v(-a\omega\sin\omega t,\ a\omega\cos\omega t,\ b)$

**曲率。**
$$\frac{\dd\bm t}{\dd s}=\frac{\dot{\bm t}}v=\frac{a\omega^2}{v^2}(-\cos\omega t,\ -\sin\omega t,\ 0)$$
なので、
$$\kappa=\frac{a\omega^2}{a^2\omega^2+b^2},\qquad\bm n=(-\cos\omega t,\ -\sin\omega t,\ 0)$$
です。$\bm n$ は、いつも $z$ 軸のほうを水平に向いています。$b=0$ とすると $\kappa=1/a$ で、半径 $a$ の円に戻ります。
:::

平面のグラフ $y=f(x)$ では、$\bm r=(x,f(x))$ と見て同じ計算をすると
$$\kappa=\frac{|f''(x)|}{\{1+f'(x)^2\}^{3/2}}$$
となります。$f'=0$ の場所なら、$\kappa=|f''|$ です。放物線 $y=cx^2$ の頂点では、曲率半径は $\frac1{2|c|}$ です。

## 加速度を「アクセル」と「ハンドル」に分ける

$\bm v=v\bm t$ をもう一度微分してみます。
$$\bm a=\dot v\bm t+v\dot{\bm t}=\dot v\bm t+v\cdot v\kappa\bm n$$
つまり
$$\bm a=\frac{\dd v}{\dd t}\bm t+\frac{v^2}\rho\bm n$$
です。前の項は、速さを変える成分（アクセルとブレーキ）。後ろの項は、向きを変える成分（ハンドル）です。

速さが一定でも、道が曲がっていれば加速度は $0$ ではありません。円運動の加速度 $v^2/r$ は、この式の特別な場合です。どんな曲線の上でも、その瞬間だけ見れば半径 $\rho$ の円運動をしているのだ、と考えられます。

この分け方から、曲率を計算する別の方法も出てきます。$\bm v\times\bm a=v^3\kappa\,\bm t\times\bm n$ なので
$$\kappa=\frac{|\bm v\times\bm a|}{|\bm v|^3}$$
です。$\bm n$ を聞かれていないときは、この式が早いでしょう。

:::まとめ
- 直角座標では、成分ごとに微分する。長さが一定のベクトルの微分は、もとと直交する。
- 道のりは速さの積分。$\bm t=\bm v/|\bm v|$。
- $\dot{\bm t}/|\bm v|=\kappa\bm n$ から、曲率と主法線が一度に求まる。
- 加速度は、接線方向 $\dot v$ と法線方向 $v^2/\rho$ に分かれる。
:::
