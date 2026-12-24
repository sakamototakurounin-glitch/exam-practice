---
title: 発散・回転・ラプラシアン
summary: ベクトル場の湧き出しと渦を、微分演算によって表す
sets: mp1b-w09, mp1b-w10, mp1b-w12, mp1b-2023-final, mp1b-final, mp1b-final-undated
---
流体の速度場には、流体が湧き出す場所や、渦を巻く場所がある。ベクトル場のこのような局所的な性質を表す量が、**発散**と**回転**である。

この章では、それぞれの定義と物理的な意味を述べ、続いて、勾配と発散を組み合わせたラプラシアンを導入する。

## 発散

ベクトル場 $\bm A$ の発散を、次のように定義する。$\nabla$ と $\bm A$ の形式的な内積であり、結果は**スカラー**となる。
$$\nabla\cdot\bm A=\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z}$$

発散の意味を調べるため、流れの中に、辺の長さが $\dd x,\dd y,\dd z$ の微小な直方体を考える。$x$ 軸に垂直な2つの面について、流出量と流入量の差は次のようになる。
$$\{A_x(x+\dd x)-A_x(x)\}\,\dd y\,\dd z=\frac{\partial A_x}{\partial x}\,\dd V$$

$y,z$ 方向についても同様に計算して加えると、直方体から正味に流出する量は $(\nabla\cdot\bm A)\,\dd V$ となる。すなわち、発散は**単位体積あたりの正味の流出量**を表す。発散が正の点では湧き出し、負の点では吸い込みがあり、$0$ の点では流入量と流出量が等しい。

## 回転

ベクトル場 $\bm A$ の回転を、次のように定義する。$\nabla$ と $\bm A$ の形式的な外積であり、結果は**ベクトル**となる。
$$\nabla\times\bm A=\left(\frac{\partial A_z}{\partial y}-\frac{\partial A_y}{\partial z},\ \frac{\partial A_x}{\partial z}-\frac{\partial A_z}{\partial x},\ \frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}\right)$$

各成分は、$x\to y\to z\to x$ の順に文字を入れ替えることによって、互いに移り変わる。

$z$ 成分の意味を調べるため、$xy$ 平面上に小さな羽根車を置いた場合を考える。$\frac{\partial A_y}{\partial x}>0$ であれば、羽根車の右側ほど上向きの流れが強く、羽根車は反時計回りに回転する。$\frac{\partial A_x}{\partial y}<0$ であれば、上側ほど右向きの流れが弱く、やはり反時計回りに回転する。

$\frac{\partial A_y}{\partial x}-\frac{\partial A_x}{\partial y}$ は、この2つの効果の和を表している。

![左はわき出す流れ (x, y)、中央は渦を巻く流れ (−y, x)、右はまっすぐでも羽根車が回る流れ (−y, 0)](notes/div-curl.svg)

:::例題 発散と回転の計算
図に示した3つのベクトル場の、発散と回転を求めよ。

**(1)** $\bm A=(x,y,0)$

発散は $1+1=2$、回転は $\bm0$ である。すべての点で同じ強さの湧き出しがある。

**(2)** $\bm A=(-y,x,0)$

発散は $0$、回転は $(0,0,1-(-1))=(0,0,2)$ である。

**(3)** $\bm A=(-y,0,0)$

発散は $0$、回転は $(0,0,1)$ である。流線は直線であるが、流れの速さが $y$ によって異なるため、回転は $\bm0$ ではない。
:::

(3) が示すように、流線が直線であっても、回転が $\bm0$ であるとは限らない。

(2) を一般化すると、一定の角速度 $\bm\omega$ で回転する剛体の速度場 $\bm v=\bm\omega\times\bm r$ について、次の関係が成り立つ。回転の大きさは、角速度の2倍に等しい。
$$\nabla\times\bm v=2\bm\omega$$

## 基本公式

位置ベクトル $\bm r=(x,y,z)$ の発散と回転は、次のとおりである。
$$\nabla\cdot\bm r=3,\qquad\nabla\times\bm r=\bm0$$

発散の値 $3$ は空間の次元に等しく、2次元の場合には $2$ となる。

スカラー場 $f$ とベクトル場 $\bm A$ の積については、次の公式が成り立つ。
$$\begin{aligned}\nabla\cdot(f\bm A)&=\nabla f\cdot\bm A+f\,\nabla\cdot\bm A\\\nabla\times(f\bm A)&=\nabla f\times\bm A+f\,\nabla\times\bm A\end{aligned}$$

:::例題 動径方向のベクトル場
$\bm A=f(r)\bm r$ の発散と回転を求めよ。

**解。** $\nabla f(r)=f'(r)\frac{\bm r}r$ と、上の公式を用いる。
$$\begin{aligned}\nabla\cdot(f\bm r)&=f'\frac{\bm r\cdot\bm r}r+3f=rf'(r)+3f(r)\\\nabla\times(f\bm r)&=f'\frac{\bm r\times\bm r}r+\bm0=\bm0\end{aligned}$$

とくに $f=r^{-3}$ のとき、$rf'+3f=-3r^{-3}+3r^{-3}=0$ となる。
:::

この結果から、点電荷の電場に比例する $\frac{\bm r}{r^3}$ は、$r\ne0$ において発散が $0$ であることがわかる。場は原点から放射状に広がっているが、距離とともに弱くなる効果とつり合うため、原点以外の点に湧き出しはない。湧き出しは原点に集中している。

## 恒等式と保存力の条件

$C^2$ 級のスカラー場 $f$ とベクトル場 $\bm A$ に対して、次の恒等式が成り立つ。
$$\nabla\times(\nabla f)=\bm0,\qquad\nabla\cdot(\nabla\times\bm A)=0$$

いずれも、偏微分の順序を交換できることから従う。たとえば、第1式の $z$ 成分は、$\frac{\partial}{\partial x}f_y-\frac{\partial}{\partial y}f_x=f_{yx}-f_{xy}=0$ となる。

保存力は $\bm F=-\nabla U$ と表されるから、第1式により、その回転は $\bm0$ である。したがって、対偶として次のことがいえる。
$$\nabla\times\bm F\ne\bm0\ \Rightarrow\ \bm F\text{ は保存力ではない}$$

逆に、空間全体のような単連結領域において $\nabla\times\bm F=\bm0$ であれば、$\bm F$ は保存力である。よって、このような領域では、ポテンシャルが存在するかどうかを、回転の計算によって判定できる。

## ラプラシアン

スカラー場の勾配の発散を**ラプラシアン**という。
$$\nabla^2f=\nabla\cdot(\nabla f)=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2}+\frac{\partial^2f}{\partial z^2}$$

ラプラシアンは、ある点における値と、その周囲における平均値との差に関係する量であり、周囲の平均のほうが大きい点では正となる。熱伝導方程式、波動方程式、静電ポテンシャルの方程式など、物理学の多くの基本方程式に現れる。

$r$ だけの関数の場合、$\nabla f=\frac{f'(r)}r\bm r$ に前の例題の結果を適用すると、次の式が得られる。
$$\nabla^2f(r)=f''(r)+\frac2rf'(r)=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2f'(r)\right)$$

:::例題 $r^n$ のラプラシアン
$\nabla^2r^n$ を求めよ。また、$r\ne0$ で $\nabla^2r^n=0$ となる $n$ を求めよ。

**解。** $f=r^n$ を上の公式に代入する。
$$\nabla^2r^n=n(n-1)r^{n-2}+\frac2r\cdot nr^{n-1}=n(n+1)r^{n-2}$$

これが $0$ となるのは、$n=0$ と $n=-1$ のときである。
:::

すなわち、$\frac1r$ は $r\ne0$ において $\nabla^2\frac1r=0$ を満たす。これは、点電荷の電位が、電荷の存在しない領域で満たす方程式である。

:::注意 2次元と3次元の違い
平面極座標では $\nabla^2f(r)=f''+\frac1rf'$ となり、$\frac1rf'$ の係数は $1$ である。3次元では、この係数は $2$ である。一般に、係数は空間の次元から $1$ を引いた数になる。

したがって、2次元で原点を除いて $\nabla^2f=0$ を満たすのは、$\frac1r$ ではなく $\ln r$ である。
:::

:::まとめ
- 発散は単位体積あたりの正味の流出量を表すスカラーであり、回転は渦の強さと軸の方向を表すベクトルである。
- 基本公式は $\nabla\cdot\bm r=3$、$\nabla\times\bm r=\bm0$、$\nabla\cdot(f(r)\bm r)=rf'+3f$ である。
- $\nabla\times(\nabla f)=\bm0$ であるから、回転が $\bm0$ でない力は保存力ではない。
- 3次元では $\nabla^2f(r)=f''+\frac2rf'$ であり、$\frac1r$ は原点を除いて $\nabla^2f=0$ を満たす。
:::
