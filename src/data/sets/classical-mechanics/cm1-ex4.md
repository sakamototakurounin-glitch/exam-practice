---
subject: classical-mechanics
category: exercise
kind: 授業演習
unit: 連成振動
course: 期末試験対策 問題集
title: 大問4 連成振動
pdf: 問題 | classical-mechanics/cm1-exercises.pdf | 4
pdf: 解答 | classical-mechanics/cm1-exercises.pdf | 14-15
answers: pdf
important: q1
---

# A | 二質点の連成振動 | 11/30 参考問題1
質量 $m$ の二質点をばね定数 $k$ の3本の軽いばねで、壁・質点1・質点2・壁の順につなぐ。平衡位置から右向きの変位を $x_1,x_2$ とし、摩擦・空気抵抗を無視する。
![左の壁、ばね k、質点 m、ばね k、質点 m、ばね k、右の壁の順につながった図。変位 x₁ と x₂ は右向き](classical-mechanics/cm1-exercises-coupled.png)

## (1)
二質点の運動方程式を書け。
@解答
$$m\ddot x_1=-2kx_1+kx_2,\quad m\ddot x_2=kx_1-2kx_2$$
@途中式
各ばねの復元力を足す。

## (2)
$q_1=x_1+x_2,\ q_2=x_1-x_2$ とし、方程式の和・差から $q_1,q_2$ の一般解を求めよ。
@解答
$$q_j=C_j\cos\omega_jt+D_j\sin\omega_jt\quad(j=1,2)$$
$$x_1=(q_1+q_2)/2,\quad x_2=(q_1-q_2)/2$$
@途中式
和と差をとれば
$$\ddot q_1=-\omega_0^2q_1,\quad\ddot q_2=-3\omega_0^2q_2,\qquad\omega_0=\sqrt{k/m}.$$
従って $\omega_1=\omega_0,\ \omega_2=\sqrt3\omega_0$ とおくと、上の式になる。

## (3)
$x_1=A\mathrm e^{\mathrm i\omega t},\ x_2=B\mathrm e^{\mathrm i\omega t}$ を代入して基準振動の角振動数 $\omega$ と $x_1,x_2$ の一般解を求めよ。
@解答
$$\omega_1=\sqrt{k/m},\quad\omega_2=\sqrt{3k/m}$$
一般解は
$$\begin{aligned}x_1&=a_1\cos\omega_1t+b_1\sin\omega_1t+a_2\cos\omega_2t+b_2\sin\omega_2t,\\x_2&=a_1\cos\omega_1t+b_1\sin\omega_1t-a_2\cos\omega_2t-b_2\sin\omega_2t.\end{aligned}$$
@途中式
$x_1=A\mathrm e^{\mathrm i\omega t},x_2=B\mathrm e^{\mathrm i\omega t}$ を代入すると
$$\begin{pmatrix}2k-m\omega^2&-k\\-k&2k-m\omega^2\end{pmatrix}\begin{pmatrix}A\\B\end{pmatrix}=\begin{pmatrix}0\\0\end{pmatrix}.$$
非自明解には行列式0が必要であるから $(2k-m\omega^2)^2-k^2=0$。
$\omega_1$ では $A=B$（同位相）、$\omega_2$ では $A=-B$（逆位相）。

## (4)
$\bm X=(x_1,x_2)^T,\ \omega_0=\sqrt{k/m}$ とし、$\ddot{\bm X}=-\omega_0^2A\bm X$ と書く。行列 $A$ の固有値、長さ1の固有ベクトル、対角化する直交行列 $V$ を求めよ。
@解答
固有値は $1,3$、規格化固有ベクトルと直交行列は
$$\begin{gathered}\bm e_1=\frac1{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix},\quad\bm e_2=\frac1{\sqrt2}\begin{pmatrix}1\\-1\end{pmatrix},\\V=\frac1{\sqrt2}\begin{pmatrix}1&1\\1&-1\end{pmatrix},\quad V^TAV=\begin{pmatrix}1&0\\0&3\end{pmatrix}.\end{gathered}$$
@途中式
行列の固有方程式は
$$A=\begin{pmatrix}2&-1\\-1&2\end{pmatrix},\quad\det(A-\lambda I)=(2-\lambda)^2-1=0.$$

## (5)
$\bm X=V\bm Q$ とする基準座標 $\bm Q=(Q_1,Q_2)^T$ を導入する。$\ddot{\bm Q}=-\omega_0^2V^TAV\bm Q$ を示し、$Q_1,Q_2$ の一般解と $q_1,q_2$ との関係を求めよ。
@解答
$$Q_j=c_j\cos\omega_jt+d_j\sin\omega_jt$$
$$Q_1=q_1/\sqrt2,\ Q_2=q_2/\sqrt2$$
@途中式
$\bm X=V\bm Q$ を代入し $V^T$ を左からかけると
$$V\ddot{\bm Q}=-\omega_0^2AV\bm Q\ \Rightarrow\ \ddot{\bm Q}=-\omega_0^2V^TAV\bm Q.$$
従って $\ddot Q_1=-\omega_1^2Q_1,\ \ddot Q_2=-\omega_2^2Q_2$ となり、一般解を得る。
また $\bm Q=V^T\bm X$ より、$q_1,q_2$ との関係を得る。

## (6)
運動エネルギー $K$、ばねの位置エネルギー $U$、全エネルギー $E=K+U$ を $x_1,x_2,\dot x_1,\dot x_2$ で表せ。平衡配置で $U=0$ とする。
@解答
$$\begin{gathered}K=\frac m2(\dot x_1^2+\dot x_2^2),\\U=\frac k2\{x_1^2+(x_2-x_1)^2+x_2^2\},\\E=K+U.\end{gathered}$$
@途中式
3本のばねの伸びは $x_1,x_2-x_1,-x_2$ より、上の式になる。

## (7)
$Q_1=q_1/\sqrt2,\ Q_2=q_2/\sqrt2$ で全エネルギーを表し、前問と等しいことを示せ。
@解答
$$E=\underbrace{\frac m2\dot Q_1^2+\frac k2Q_1^2}_{E_1}+\underbrace{\frac m2\dot Q_2^2+\frac{3k}2Q_2^2}_{E_2}$$
@途中式
$V^TV=I$ より $\dot{\bm X}^T\dot{\bm X}=\dot{\bm Q}^T\dot{\bm Q}$、$\bm X^TA\bm X=\bm Q^TV^TAV\bm Q=Q_1^2+3Q_2^2$。従って上の式になる。

# B | 三質点の連成振動 | 11/30 参考問題2
質量 $m$ の三質点をばね定数 $k$ の4本の軽いばねで、壁・質点1・質点2・質点3・壁の順につなぐ。平衡位置からの変位を $x_1,x_2,x_3$ とする。基準振動の角振動数を求めよ。
@解答
$$\begin{gathered}\omega_1=\omega_0\sqrt{2-\sqrt2},\quad\omega_2=\sqrt2\,\omega_0,\\\omega_3=\omega_0\sqrt{2+\sqrt2}\end{gathered}$$
@途中式
運動方程式は $\ddot{\bm X}=-\omega_0^2A_3\bm X$ となる。ただし
$$A_3=\begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}.$$
固有方程式
$$\det(A_3-\lambda I)=(2-\lambda)\{(2-\lambda)^2-2\}=0$$
から固有値は $2-\sqrt2,2,2+\sqrt2$。よって上の式になる。
@解説
参考：対応する固有ベクトルは比例関係で $(1,\sqrt2,1)^T$, $(1,0,-1)^T$, $(1,-\sqrt2,1)^T$。

# C | 初期条件と振動のグラフ | 11/30 課題
大問4 Aの二質点系において、$\dot x_1(0)=\dot x_2(0)=0$ とする。次の初期条件において $x_1(t),x_2(t)$ を求め、概形をプロットせよ。また各基準振動のエネルギー $E_1,E_2$ と全エネルギーを比較せよ。

## (1)
$x_1(0)=x_2(0)=a$。
@解答
$x_1=x_2=a\cos\omega_1t$
$$(E_1,E_2,E)=(ka^2,0,ka^2)$$
![x₁/a と x₂/a のグラフ。2本が重なり、1から始まる一定振幅の振動になる](classical-mechanics/cm1-exercises-graph1.png "実線：x₁/a、破線：x₂/a。(1)は2本が重なる。横軸は ω₀t。")
@途中式
初速度0より正弦項は0。$Q_1(0)=(x_1(0)+x_2(0))/\sqrt2$、$Q_2(0)=(x_1(0)-x_2(0))/\sqrt2$。各モードのエネルギーは $E_j=m\omega_j^2Q_j(0)^2/2$。
$q_1(0)=2a,\ q_2(0)=0$。

## (2)
$x_1(0)=a,\ x_2(0)=-a$。
@解答
$x_1=a\cos\omega_2t,\quad x_2=-a\cos\omega_2t$
$$(E_1,E_2,E)=(0,3ka^2,3ka^2)$$
![x₁/a と x₂/a のグラフ。符号が逆の2本の一定振幅の振動になる](classical-mechanics/cm1-exercises-graph2.png "実線：x₁/a、破線：x₂/a。横軸は ω₀t。")
@途中式
初速度0より正弦項は0。$Q_1(0)=(x_1(0)+x_2(0))/\sqrt2$、$Q_2(0)=(x_1(0)-x_2(0))/\sqrt2$。各モードのエネルギーは $E_j=m\omega_j^2Q_j(0)^2/2$。
$q_1(0)=0,\ q_2(0)=2a$。

## (3)
$x_1(0)=a,\ x_2(0)=0$。
@解答
$$x_{1,2}=\frac a2(\cos\omega_1t\pm\cos\omega_2t)$$
（上符号が $x_1$）。
$$(E_1,E_2,E)=(ka^2/4,3ka^2/4,ka^2)$$
![x₁/a と x₂/a のグラフ。x₁ は1から、x₂ は0から始まり、2つの振動が重なった不規則な形になる](classical-mechanics/cm1-exercises-graph3.png "実線：x₁/a、破線：x₂/a。横軸は ω₀t。")
@途中式
初速度0より正弦項は0。$Q_1(0)=(x_1(0)+x_2(0))/\sqrt2$、$Q_2(0)=(x_1(0)-x_2(0))/\sqrt2$。各モードのエネルギーは $E_j=m\omega_j^2Q_j(0)^2/2$。
$q_1(0)=q_2(0)=a$。
