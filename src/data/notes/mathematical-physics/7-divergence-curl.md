---
title: 発散・回転・ラプラシアン
summary: 流れの「わき出し」と「渦」を、微分で測る
sets: mp1b-w09, mp1b-w10, mp1b-w12, mp1b-2023-final, mp1b-final, mp1b-final-undated
---
川の流れを思い浮かべてください。水がわき出している場所もあれば、渦を巻いている場所もあります。ベクトル場の、この2つの特徴を測るのが**発散**と**回転**です。

計算の規則だけでなく、「小さな箱」と「小さな羽根車」のイメージを一緒に持っておくと、答えの見当がつくようになります。

## 発散：どれだけわき出しているか

$$\nabla\cdot\bm A=\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}$$
ナブラとベクトルの内積の形で、結果は**数**（スカラー）です。

なぜこれがわき出しなのでしょうか。流れの中に、辺が $\dd x,\dd y,\dd z$ の小さな箱を置きます。左の面から入る量は $A_x(x)\,\dd y\,\dd z$、右の面から出る量は $A_x(x+\dd x)\,\dd y\,\dd z$ です。差し引きで出ていくのは
$$\{A_x(x+\dd x)-A_x(x)\}\,\dd y\,\dd z=\frac{\partial A_x}{\partial x}\,\dd V$$
です。3方向を足すと $(\nabla\cdot\bm A)\,\dd V$ になります。つまり発散は、**単位体積あたり、どれだけ余分に出ていくか**です。正ならわき出し、負なら吸い込み、$0$ なら入る量と出る量が同じです。

## 回転：どれだけ渦を巻いているか

$$\nabla\times\bm A=\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z},\ \frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x},\ \frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)$$
外積の形で、結果は**ベクトル**です。$x\to y\to z\to x$ と順番に回せば、1つの成分からほかも作れます。

$z$ 成分の意味を、小さな羽根車で考えます。羽根車を $xy$ 平面に置いたとき、右へ行くほど上向きの流れが強ければ（$\frac{\partial A_y}{\partial x}>0$）、反時計回りに回されます。上へ行くほど右向きの流れが弱ければ（$\frac{\partial A_x}{\partial y}<0$）、やはり反時計回りです。この2つの効果を合わせたのが、$\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}$ です。

![左はわき出す流れ (x, y)、中央は渦を巻く流れ (−y, x)、右はまっすぐでも羽根車が回る流れ (−y, 0)](notes/div-curl.svg)

:::例題 図の3つの流れ
**(1)** $\bm A=(x,y,0)$：発散は $1+1=2$、回転は $\bm0$。どこでも同じ強さでわき出しています。

**(2)** $\bm A=(-y,x,0)$：発散は $0$、回転は $(0,0,1-(-1))=(0,0,2)$ です。

**(3)** $\bm A=(-y,0,0)$：流れはまっすぐですが、回転は $(0,0,1)$ で $\bm0$ ではありません。上下で速さが違うので、羽根車は回ります。「まっすぐなら渦なし」とは限らないのです。
:::

(2) を一般にすると、一定の角速度 $\bm\omega$ で回る物体の速度場 $\bm v=\bm\omega\times\bm r$ について
$$\nabla\times\bm v=2\bm\omega$$
となります。回転の大きさは、その場所での角速度の2倍です。

## r を使った計算

よく出る $\bm r=(x,y,z)$ については、
$$\nabla\cdot\bm r=3,\qquad\nabla\times\bm r=\bm0$$
です。空間の次元と同じ $3$ が出ます（平面なら $2$）。

積の形になっていたら、次の公式を使います。
$$\nabla\cdot(f\bm A)=\nabla f\cdot\bm A+f\,\nabla\cdot\bm A,\qquad\nabla\times(f\bm A)=\nabla f\times\bm A+f\,\nabla\times\bm A$$

:::例題 動径方向の場
$\bm A=f(r)\bm r$ の発散と回転を求めます。$\nabla f(r)=f'(r)\frac{\bm r}r$ なので
$$\begin{aligned}\nabla\cdot(f\bm r)&=f'\frac{\bm r\cdot\bm r}r+3f=rf'(r)+3f(r)\\\nabla\times(f\bm r)&=f'\frac{\bm r\times\bm r}r+\bm0=\bm0\end{aligned}$$
です。中心から放射状に広がる場は、決して渦を巻きません。

特に $f=r^{-3}$ なら、$rf'+3f=-3r^{-3}+3r^{-3}=0$ です。点電荷の電場 $\frac{\bm r}{r^3}$ は、$r\ne0$ では発散が $0$ です。放射状に広がっているのに発散が $0$ なのは意外ですが、広がる分だけ弱くなって、ちょうどつり合っているのです。わき出しは、原点の1点だけに集中しています。
:::

## いつでも成り立つ2つの式

$$\nabla\times(\nabla f)=\bm0,\qquad\nabla\cdot(\nabla\times\bm A)=0$$
どちらも、偏微分の順番を入れ替えてよいこと（$f_{xy}=f_{yx}$）から出てきます。1つ目の $z$ 成分なら $\frac{\partial}{\partial x}f_y-\frac{\partial}{\partial y}f_x=f_{yx}-f_{xy}=0$ です。

1つ目は「勾配で作った場に渦はない」と読めます。すると、逆に
$$\nabla\times\bm F\ne\bm0\ \Rightarrow\ \bm F\text{ は保存力ではない}$$
とわかります。穴のない領域では、$\nabla\times\bm F=\bm0$ なら保存力だ、という逆も成り立ちます。前の章の「ポテンシャルがあるか」は、回転を計算すれば判定できるのです。

## ラプラシアン

勾配をとってから発散をとったものが**ラプラシアン**です。
$$\nabla^2f=\nabla\cdot(\nabla f)=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2}+\frac{\partial^2f}{\partial z^2}$$
その点の値が、まわりの平均よりどれだけ低いかを表します。熱の伝わり方、波、電位など、物理の基本方程式のほとんどに現れます。

$r$ だけの関数なら、$\nabla f=\frac{f'(r)}r\bm r$ に先ほどの発散の式を使って
$$\nabla^2f(r)=f''(r)+\frac2rf'(r)=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2f'(r)\right)$$
です。

:::例題 $r^n$ のラプラシアン
$$\nabla^2r^n=n(n-1)r^{n-2}+\frac2r\cdot nr^{n-1}=n(n+1)r^{n-2}$$
$0$ になるのは $n=0$（定数）と $n=-1$ です。つまり $\frac1r$ は、$r\ne0$ で $\nabla^2\frac1r=0$ を満たします。電荷のない場所での、点電荷の電位の性質です。
:::

:::注意 平面と空間を混ぜない
平面の極座標では $\nabla^2f(r)=f''+\frac1rf'$ で、係数は $1$ です。空間では $2$ です。一般には「次元 $-1$」になります。平面で $\nabla^2f=0$ となるのは $\frac1r$ ではなく $\ln r$ です。
:::

:::まとめ
- 発散は数で、わき出しの強さ。回転はベクトルで、渦の強さと軸の向き。
- $\nabla\cdot\bm r=3$、$\nabla\times\bm r=\bm0$、$\nabla\cdot(f\bm r)=rf'+3f$。
- $\nabla\times(\nabla f)=\bm0$ なので、回転が $\bm0$ でなければ保存力ではない。
- $\nabla^2f(r)=f''+\frac2rf'$。$\frac1r$ は原点以外で調和関数。
:::
