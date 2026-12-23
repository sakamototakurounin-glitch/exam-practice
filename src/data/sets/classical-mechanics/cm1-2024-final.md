---
subject: classical-mechanics
category: past
year: 2024
exam: 後期 期末テスト
course: 力学1
title: 2024年度後期 力学1期末テスト
pdf: 問題 | classical-mechanics/cm1-2024-final.pdf | 1
pdf: 解答 | classical-mechanics/cm1-2024-final.pdf | 2
answers: pdf
---

計算結果だけではなく、計算過程も記述すること。ベクトルは $\vec F$ のように表記しても太字で表記してもよい。

# 1 | 質点系と重心
$N$ 個の質点からなる質点系を考える。$j$ 番目の質点の運動量を $\bm p_j$、これに働く外力を $\bm F_j$ とする。質点 $k$ が質点 $j$ に及ぼす力を $\bm F_{kj}$ とする。

## (a)
質点1に対する運動方程式を書け。ただし、和の記号 $\sum$ を用いてよい。
@解答
$$\frac{\dd\bm p_1}{\dd t}=\bm F_1+\sum_{k=2}^N\bm F_{k1}$$
@途中式
質点1に働く力は、外力と他の質点から受ける内力の和である。

## (b)
$N$ 個の質点の重心への位置ベクトルを $\bm r_G$ とする。$j$ 番目の質点の質量を $m_j$、位置を $\bm r_j$ とするとき、$\bm r_G$ を $m_j,\bm r_j$ などを用いて表せ。
@解答
$$\bm r_G=\frac{\displaystyle\sum_{j=1}^Nm_j\bm r_j}{\displaystyle\sum_{j=1}^Nm_j}$$
@途中式
全質量を $M=\sum_{j=1}^Nm_j$ とすると、重心の定義より上の式になる。

## (c)
重心から $j$ 番目の質点への位置ベクトルを $\bm r_j'$ とする。つまり、$\bm r_j=\bm r_G+\bm r_j'$ である。(b)の式を微分することにより、$\displaystyle\sum_{j=1}^Nm_j\frac{\dd\bm r_j'}{\dd t}=0$ を示せ。
@解答
$$\sum_{j=1}^Nm_j\frac{\dd\bm r_j'}{\dd t}=\bm0$$
@途中式
(b)の定義式の両辺を時間で微分する（質量は一定）。
$$M\frac{\dd\bm r_G}{\dd t}=\sum_{j=1}^Nm_j\frac{\dd\bm r_j}{\dd t}.$$
$\bm r_j=\bm r_G+\bm r_j'$ を代入すれば
$$M\frac{\dd\bm r_G}{\dd t}=M\frac{\dd\bm r_G}{\dd t}+\sum_{j=1}^Nm_j\frac{\dd\bm r_j'}{\dd t}.$$
両辺の第1項を相殺すると、上の式を得る。

## (d)
(c)の結果を用いて、質点系の全運動エネルギーは重心の運動エネルギーと重心に相対的な運動エネルギーの和に等しいことを示せ。
@注記
資料の注：原文の「全エネルギー」を「全運動エネルギー」に修正してある。
@解答
$$K=\underbrace{\frac12Mv_G^2}_{\text{重心の運動エネルギー}}+\underbrace{\frac12\sum_{j=1}^Nm_j|\bm v_j'|^2}_{\text{重心に対する相対運動のエネルギー}}$$
@途中式
重心速度を $\bm v_G=\dot{\bm r}_G$、相対速度を $\bm v_j'=\dot{\bm r}_j'$ とすると、$\bm v_j=\bm v_G+\bm v_j'$ であるから、
$$\begin{aligned}K&=\sum_{j=1}^N\frac12m_j|\bm v_G+\bm v_j'|^2\\&=\frac12Mv_G^2+\bm v_G\cdot\sum_{j=1}^Nm_j\bm v_j'+\frac12\sum_{j=1}^Nm_j|\bm v_j'|^2.\end{aligned}$$
(c)より中央の項が0となるので、上の式を得る。

# 2 | ロケット
ロケットは後方にガスを噴射することにより推力を得る。時刻 $t$ におけるロケットの速度を $v$、質量を $m$ とする。時間 $\dd t$ の間に質量 $-\dd m\ (\dd m<0)$ のガスをロケットに対しての相対速さ $u$ で後方に噴射し、ロケットの速度が $\dd v$ だけ増加した。なお $m,v$ は時間の関数であり、$u$ は定数である。$t=0$ で $v=0,m=m_0$ とする。外力を無視し、ロケットの質量が $m$ になったときの速度を $m,m_0,u$ を用いて表せ。
@注記
資料の注：外力を無視する条件を補ってある。
@解答
$$v=u\ln\frac{m_0}m$$
@途中式
ロケットの進行方向を正とし、$u>0$ とする。微小時間 $\dd t$ の噴射前後で運動量が保存されるから、
$$mv=(m+\dd m)(v+\dd v)+(-\dd m)(v-u).$$
右辺を展開し、2次の微小量 $\dd m\dd v$ を無視すると
$$mv=mv+m\dd v+u\dd m,\quad m\dd v=-u\dd m.$$
変数分離して初期条件 $v=0,m=m_0$ を用いると、
$$\int_0^v\dd v'=-u\int_{m_0}^m\frac{\dd m'}{m'}=-u(\ln m-\ln m_0).$$

# 3 | 地球表面近くの運動
地球の引力と遠心力の合力の向きを $-z$ 方向とし、地表の一点を原点とする。$z$ 軸と垂直に南方へ $x$ 軸、東方へ $y$ 軸をとる。$z$ 方向に働く見かけの重力を $-mg$、$z$ 軸が赤道面となす角度を $\lambda$ としたとき、運動方程式は
$$\begin{aligned}m\frac{\dd^2x}{\dd t^2}&=X+2m\omega\sin\lambda\frac{\dd y}{\dd t},\\m\frac{\dd^2y}{\dd t^2}&=Y-2m\omega\left(\sin\lambda\frac{\dd x}{\dd t}+\cos\lambda\frac{\dd z}{\dd t}\right),\\m\frac{\dd^2z}{\dd t^2}&=Z-mg+2m\omega\cos\lambda\frac{\dd y}{\dd t}\end{aligned}$$
となる。ただし $X,Y,Z$ は重力以外の外力の成分である。
@注記
資料の注：空気抵抗等を無視し、講義と同様に地球の自転角速度 $\omega$ の1次までを考える。

## (a)
緯度 $\lambda$ において高い塔の上 $(z=h)$ から $t=0$ に手を離し、質量 $m$ の質点を静かに落下させた。$z=0$ における $x,y$ 座標を $\omega,\lambda,g,h$ などを用いて表せ。
@解答
$$x_f\simeq0,\quad y_f\simeq\frac{\omega g\cos\lambda}3\left(\frac{2h}g\right)^{3/2}$$
@途中式
空気抵抗などを無視して $X=Y=Z=0$。地球の自転角速度 $\omega$ の1次までを考える。初め東向き速度が0なので $\dot y$ は $\omega$ の1次の量となり、$\omega\dot y$ を含む項は2次以上として無視する。
$$\ddot x\simeq0,\quad\ddot y\simeq-2\omega(\sin\lambda\,\dot x+\cos\lambda\,\dot z),\quad\ddot z\simeq-g.$$
初期条件は $x=y=0,z=h,\dot x=\dot y=\dot z=0$ である。積分すると
$$x=0,\quad z=h-\frac12gt^2,\quad\dot z=-gt.$$
これを $y$ 方向の式に代入すると、
$$\ddot y=2\omega gt\cos\lambda,\quad\dot y=\omega gt^2\cos\lambda,\quad y=\frac13\omega gt^3\cos\lambda.$$
着地時刻は $z(t_f)=0$ より $t_f=\sqrt{2h/g}$。従って、1次の近似での着地点は上の式になる。

## (b)
落下地点が $x=y=0$ からずれる理由を定性的に説明せよ。
@解答
落下中の鉛直速度は負なので、コリオリ力の東向き成分 $-2m\omega\cos\lambda\,\dot z$ は正（極を除く）。従って質点は真下より東へずれる。南北方向のずれは $\omega^2$ 以上なので、1次近似では0である。
@解説
地球の自転を考えると、高い所の物体は地表より大きい東向き速度を持ち、落下中もその差が残ると説明できる。

## (c)
地上から南に初速度 $u_0$、鉛直上方に初速度 $v_0$ で打ち上げられた物体の軌道を求めよ。地上に落ちたとき東西方向にどれだけずれるか。
@解答
軌道は
$$\begin{aligned}x(t)&=u_0t,\qquad z(t)=v_0t-\tfrac12gt^2,\\y(t)&=-\omega(u_0\sin\lambda+v_0\cos\lambda)t^2+\tfrac13\omega g\cos\lambda\,t^3.\end{aligned}$$
着地点の東西方向のずれは
$$y_f\simeq-\frac{4\omega v_0^2}{g^2}\left(u_0\sin\lambda+\frac{v_0}3\cos\lambda\right).$$
@途中式
(a)と同じ1次近似を使う。初期条件 $x=y=z=0,\ (\dot x,\dot y,\dot z)=(u_0,0,v_0)$ を用いると
$$\begin{gathered}\dot x=u_0,\quad\dot z=v_0-gt,\\\ddot y=-2\omega(u_0\sin\lambda+v_0\cos\lambda)+2\omega gt\cos\lambda.\end{gathered}$$
これを積分して軌道を得る。正の着地時刻 $t_f=2v_0/g$ を代入して、$y_f$ を得る。
@解説
$y_f>0$ なら東、$y_f<0$ なら西にずれる。北半球で $u_0\ge0,v_0>0$ なら通常は西向き。

# 4 | 連成振動
2つの質量 $m$ の質点をばね定数 $k$ のばねで連結し、それぞれの質点と壁をばね定数 $2k$ のばねで繋いだ。質点の運動は直線上で起こるものとし、2つの質点の平衡点からのずれを $x_1,x_2$ とする。ばねの質量は無視できるとする。

## (a)
2つの質点に対して運動方程式を書け。
@解答
$$\begin{aligned}m\ddot x_1&=-2kx_1+k(x_2-x_1)=-3kx_1+kx_2,\\m\ddot x_2&=-2kx_2-k(x_2-x_1)=kx_1-3kx_2.\end{aligned}$$
@途中式
右向きに $x_1,x_2$ をとる。中央のばねの伸びは $x_2-x_1$。外側のばね定数はそれぞれ $2k$ であるため、上の式になる。

## (b)
$x_1=A\mathrm e^{\mathrm i\omega t},x_2=B\mathrm e^{\mathrm i\omega t}$ として運動方程式に代入して計算することにより、基準振動の振動数 $\omega$ を求めよ。
@注記
資料の注：$\omega$ は角振動数。
@解答
$$\omega_1=\sqrt{\frac{2k}m},\qquad\omega_2=2\sqrt{\frac km}$$
@途中式
指定された $x_1=A\mathrm e^{\mathrm i\omega t},x_2=B\mathrm e^{\mathrm i\omega t}$ を代入して共通因子を消すと、
$$\begin{pmatrix}3k-m\omega^2&-k\\-k&3k-m\omega^2\end{pmatrix}\begin{pmatrix}A\\B\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}.$$
非自明解を持つためには係数行列の行列式が0でなければならない。
$$(3k-m\omega^2)^2-k^2=0\quad\Longrightarrow\quad3k-m\omega^2=\pm k.$$
@解説
それぞれ $A=B$ の同位相振動、$A=-B$ の逆位相振動に対応する。
