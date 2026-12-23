---
subject: linear-algebra
category: past
exam: 試験区分不明
course: 線形数学2（物理学科）
title: 線形数学2 過去問復元
pdf: 問題 | linear-algebra/lm2-past-restored.pdf | 1
pdf: 解答 | linear-algebra/lm2-past-restored.pdf | 2
answers: pdf
---

手書きメモに基づく推定復元。原本の試験問題をそのまま再現したものではない。

# 問題1 | 基底の変換と表現行列
$\mathbb R^3$ の一次変換 $f:\mathbb R^3\to\mathbb R^3$ の標準基底 $(\bm e_1,\bm e_2,\bm e_3)$ に関する表現行列が、
$$A=\begin{bmatrix}3&-2&0\\-2&2&-2\\0&-2&1\end{bmatrix}$$
であるとする。次の順序付き基底
$$\bm v_1=\frac13\begin{bmatrix}2\\-2\\1\end{bmatrix},\quad\bm v_2=\frac13\begin{bmatrix}1\\2\\2\end{bmatrix},\quad\bm v_3=\frac13\begin{bmatrix}2\\1\\-2\end{bmatrix}$$
に関する一次変換 $f$ の表現行列 $B$ を求めなさい。
@解答
$$B=P^{-1}AP=\begin{bmatrix}5&0&0\\0&-1&0\\0&0&2\end{bmatrix}$$
@途中式
新しい基底のベクトルを列に並べた基底変換行列を
$$P=[\bm v_1\ \bm v_2\ \bm v_3]=\frac13\begin{bmatrix}2&1&2\\-2&2&1\\1&2&-2\end{bmatrix}$$
とする。各列ベクトルの長さが1であり、互いに直交するから、$P$ は直交行列である。
$$P^{-1}=P^T=\frac13\begin{bmatrix}2&-2&1\\1&2&2\\2&1&-2\end{bmatrix}.$$
旧基底での座標は $[\bm x]_{\text{old}}=P[\bm x]_{\text{new}}$ であるため、新基底での表現行列は $B=P^{-1}AP$ となる。ここで、
$$\begin{aligned}AP&=\frac13\begin{bmatrix}10&-1&4\\-10&-2&2\\5&-2&-4\end{bmatrix}\\&=P\begin{bmatrix}5&0&0\\0&-1&0\\0&0&2\end{bmatrix}.\end{aligned}$$

# 問題2 | 部分空間の基底と直交補空間
$\mathbb R^4$ の3つのベクトル
$$\bm a_1=\begin{bmatrix}1\\1\\-2\\-1\end{bmatrix},\quad\bm a_2=\begin{bmatrix}2\\1\\2\\1\end{bmatrix},\quad\bm a_3=\begin{bmatrix}0\\-1\\4\\2\end{bmatrix}$$
によって張られる部分空間を $W=\operatorname{span}(\bm a_1,\bm a_2,\bm a_3)$ とする。
@注記
資料の注：問題2はメモに設問の記載がないため、授業演習の内容から推定して補った。不鮮明だった第1、第3ベクトルの第3成分はそれぞれ $-2,4$ としている。

## (1)
$\bm a_1,\bm a_2,\bm a_3$ が一次独立であるか否かを判定し、$W$ の基底と次元を求めなさい。
@解答
3つのベクトルは一次独立である。
$W$ の基底：$(\bm a_1,\bm a_2,\bm a_3),\quad\dim W=3$
@途中式
ベクトルを列に並べた行列を $M=[\bm a_1\ \bm a_2\ \bm a_3]$ とおく。
$$\begin{aligned}M&=\begin{bmatrix}1&2&0\\1&1&-1\\-2&2&4\\-1&1&2\end{bmatrix}\longrightarrow\begin{bmatrix}1&2&0\\0&-1&-1\\0&6&4\\0&3&2\end{bmatrix}\\&\longrightarrow\begin{bmatrix}1&2&0\\0&-1&-1\\0&0&-2\\0&0&-1\end{bmatrix}\longrightarrow\begin{bmatrix}1&0&0\\0&1&0\\0&0&1\\0&0&0\end{bmatrix}.\end{aligned}$$
主成分が3個あり、$\operatorname{rank}M=3$。

## (2)
$W$ の直交補空間 $W^\perp$ の基底と次元を求めなさい。
@解答
$$W^\perp=\operatorname{span}\left(\begin{bmatrix}0\\0\\-1\\2\end{bmatrix}\right),\quad\dim W^\perp=1$$
@途中式
$\bm x=(x,y,z,t)^T\in W^\perp$ であることは、3つのベクトルのすべてに直交することと同値である。
$$M^T\bm x=\bm 0\iff\begin{cases}x+y-2z-t=0,\\2x+y+2z+t=0,\\-y+4z+2t=0.\end{cases}$$
行基本変形により $x=y=0,\ z=-t/2$ が得られる。
@解説
実際、3本すべてで第3成分は第4成分の2倍だから、このベクトルとの内積は0である。

## 参考・別の出題候補
グラム・シュミットの直交化法を用いて、$W$ の正規直交基底を求めなさい。
@解答
$$\left(\frac1{\sqrt7}\begin{bmatrix}1\\1\\-2\\-1\end{bmatrix},\ \frac1{\sqrt{462}}\begin{bmatrix}16\\9\\10\\5\end{bmatrix},\ \frac1{\sqrt{330}}\begin{bmatrix}10\\-15\\-2\\-1\end{bmatrix}\right)$$
@途中式
3つのベクトルにグラム・シュミットの直交化法を適用する。まず $\bm b_1=\bm a_1$ とおくと、
$$\bm b_1=\begin{bmatrix}1\\1\\-2\\-1\end{bmatrix},\quad\|\bm b_1\|^2=7,\quad\bm u_1=\frac1{\sqrt7}\begin{bmatrix}1\\1\\-2\\-1\end{bmatrix}.$$
次に $\bm a_2$ から $\bm b_1$ 方向の成分を引く。$\bm a_2\cdot\bm b_1=-2$ であるから、
$$\begin{aligned}\widetilde{\bm b}_2&=\bm a_2-\frac{\bm a_2\cdot\bm b_1}{\bm b_1\cdot\bm b_1}\bm b_1\\&=\bm a_2+\frac27\bm b_1=\frac17\begin{bmatrix}16\\9\\10\\5\end{bmatrix}.\end{aligned}$$
定数倍して $\bm b_2=(16,9,10,5)^T$ とおくと $\|\bm b_2\|^2=462$ より、
$$\bm u_2=\frac1{\sqrt{462}}\begin{bmatrix}16\\9\\10\\5\end{bmatrix}.$$
最後に $\bm a_3$ から $\bm b_1,\bm b_2$ 方向の成分を引く。内積は $\bm a_3\cdot\bm b_1=-11$、$\bm a_3\cdot\bm b_2=41$ である。
$$\begin{aligned}\widetilde{\bm b}_3&=\bm a_3-\frac{\bm a_3\cdot\bm b_1}{\|\bm b_1\|^2}\bm b_1-\frac{\bm a_3\cdot\bm b_2}{\|\bm b_2\|^2}\bm b_2\\&=\bm a_3+\frac{11}7\bm b_1-\frac{41}{462}\bm b_2=\frac1{66}\begin{bmatrix}10\\-15\\-2\\-1\end{bmatrix}.\end{aligned}$$
従って正規化後は
$$\bm u_3=\frac1{\sqrt{330}}\begin{bmatrix}10\\-15\\-2\\-1\end{bmatrix}.$$
@解説
この解答は、設問が不明な問題2についての補足である。
各ベクトルの内積を計算すると、互いに直交し、それぞれの長さは1であることが確認できる。

# 問題3 | 固有値と対角化
次の実対称行列 $C$ について、以下の各問に答えなさい。
$$C=\begin{bmatrix}2&1&-1\\1&2&-1\\-1&-1&2\end{bmatrix}.$$

## (1)
行列 $C$ の固有値と固有ベクトルをすべて求めなさい。
@解答
固有値は $\lambda=1$（重解），$\lambda=4$。
$\lambda=1$ の固有ベクトルは
$$\bm x=s\begin{bmatrix}1\\-1\\0\end{bmatrix}+t\begin{bmatrix}1\\1\\2\end{bmatrix},\quad(s,t)\ne(0,0).$$
$\lambda=4$ の固有ベクトルは
$$\bm x=c\begin{bmatrix}1\\1\\-1\end{bmatrix},\quad c\ne0.$$
@途中式
固有方程式は
$$\begin{aligned}\det(C-\lambda I)&=\begin{vmatrix}2-\lambda&1&-1\\1&2-\lambda&-1\\-1&-1&2-\lambda\end{vmatrix}\\&=(2-\lambda)^3-3(2-\lambda)+2\\&=(1-\lambda)^2(4-\lambda)=0.\end{aligned}$$
$\lambda=1$ のとき、
$$\begin{aligned}(C-I)\bm x=\bm 0&\iff\begin{bmatrix}1&1&-1\\1&1&-1\\-1&-1&1\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\bm 0\\&\iff x+y-z=0.\end{aligned}$$
$\lambda=4$ のとき、
$$\begin{aligned}(C-4I)\bm x=\bm 0&\iff\begin{bmatrix}-2&1&-1\\1&-2&-1\\-1&-1&-2\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\bm 0\\&\iff x=y=-z.\end{aligned}$$

## (2)
行列 $C$ を対角化しなさい。
@解答
$$Q^{-1}CQ=Q^TCQ=\begin{bmatrix}1&0&0\\0&1&0\\0&0&4\end{bmatrix}$$
@途中式
固有値1に対応する2つの独立な固有ベクトルは互いに直交し、固有値4に対応する固有ベクトルとも直交する。これらを正規化して列に並べると、
$$Q=\begin{bmatrix}1/\sqrt2&1/\sqrt6&1/\sqrt3\\-1/\sqrt2&1/\sqrt6&1/\sqrt3\\0&2/\sqrt6&-1/\sqrt3\end{bmatrix}.$$
$Q^TQ=I$ であり、$CQ=Q\operatorname{diag}(1,1,4)$ を満たすから、上の結果を得る。
@解説
**確認：** 固有値1は重解だが、一次独立な固有ベクトルが2本求まるので対角化できる。今回は実対称行列なので直交対角化も可能である。
