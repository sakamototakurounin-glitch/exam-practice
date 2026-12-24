---
title: 平面極座標
summary: 点と一緒に回る基底を使って、速度と加速度を表す
sets: mp1b-w03, mp1b-final-undated
---
惑星は太陽のまわりを回り、振り子は支点のまわりを揺れます。このように中心がある運動では、縦と横よりも「中心からの距離 $r$」と「角度 $\theta$」で表すほうが自然です。

$$x=r\cos\theta,\qquad y=r\sin\theta$$

ただし、極座標には直角座標にない難しさが1つあります。**基底ベクトルが、点の動きとともに向きを変える**のです。ここさえ押さえれば、あとは計算だけです。

## 場所ごとに向きが変わる基底

点の位置で、次の2つの単位ベクトルを考えます。

- $\eh_r$：中心から外へ向かう向き（$r$ が増える向き）
- $\eh_\theta$：それに垂直で、反時計回りの向き（$\theta$ が増える向き）

$$\eh_r=(\cos\theta,\ \sin\theta),\qquad\eh_\theta=(-\sin\theta,\ \cos\theta)$$

![平面極座標の基底。場所が変わると、基底の向きも変わる](notes/polar-basis.svg)

$\eh_\theta$ は、$\eh_r$ を反時計回りに $90^\circ$ 回したものです。$\eh_r$ の $\theta$ を $\theta+\frac\pi2$ に変えると出てきます。

図の2点を見比べてください。$\theta$ が違うので、同じ $\eh_r$ という名前でも向きが違います。直角座標の $\ih,\jh$ には、こんなことはありませんでした。

## 基底を微分する

$\theta$ が時間とともに変わるとして、$\eh_r$ を微分します。
$$\dot{\eh}_r=(-\sin\theta\,\dot\theta,\ \cos\theta\,\dot\theta)=\dot\theta\eh_\theta$$
同じように
$$\dot{\eh}_\theta=(-\cos\theta\,\dot\theta,\ -\sin\theta\,\dot\theta)=-\dot\theta\eh_r$$
です。長さが一定のベクトルの微分は、もとに垂直なので、$\eh_r$ の微分が $\eh_\theta$ の向きになるのは当然です。大きさは回る速さ $\dot\theta$ です。

この2つの式は、暗記するか、すぐに導けるようにしておきます。このあとの全部の土台です。

## 速度と加速度

位置ベクトルは $\bm r=r\eh_r$ と、とても短く書けます。$\theta$ は、$\eh_r$ の中に隠れています。積の微分を使って
$$\bm v=\dot r\eh_r+r\dot{\eh}_r=\dot r\eh_r+r\dot\theta\eh_\theta$$
です。外へ遠ざかる速さが $\dot r$、回る速さが $r\dot\theta$ です。

もう一度微分します。項が多いので、1つずつ書きます。
$$\begin{aligned}\bm a&=\ddot r\eh_r+\dot r\dot{\eh}_r+\dot r\dot\theta\eh_\theta+r\ddot\theta\eh_\theta+r\dot\theta\dot{\eh}_\theta\\&=\ddot r\eh_r+\dot r\dot\theta\eh_\theta+\dot r\dot\theta\eh_\theta+r\ddot\theta\eh_\theta-r\dot\theta^2\eh_r\\&=(\ddot r-r\dot\theta^2)\eh_r+(r\ddot\theta+2\dot r\dot\theta)\eh_\theta\end{aligned}$$

それぞれの項に意味があります。

- $-r\dot\theta^2$：円運動の向心加速度。$r$ が一定でも残る
- $2\dot r\dot\theta$：半径が変わりながら回るときに出る項。係数の $2$ は、「外向きの速度の向きが回される効果」と「外へ出ると回る速さ $r\dot\theta$ が増える効果」が、1回ずつ効いたもの

:::注意 $\ddot r$ だけでは外向きの加速度にならない
等速円運動では $r$ が一定なので $\ddot r=0$ ですが、加速度は $0$ ではなく $-r\dot\theta^2$ です。「$r$ 方向の加速度は $\ddot r$」とするのは、とても多い間違いです。
:::

:::例題 回る棒に沿って進む虫
一定の角速度 $\omega$ で回る棒の上を、虫が中心から外へ、棒に対して一定の速さ $u$ で歩きます。$r=ut$、$\theta=\omega t$ なので
$$\bm v=u\eh_r+u\omega t\,\eh_\theta,\qquad\bm a=-u\omega^2t\,\eh_r+2u\omega\eh_\theta$$
です。虫は「まっすぐ同じ速さで歩いているだけ」のつもりでも、横向きに $2u\omega$ の加速度があります。この加速度を生む力は、棒からの摩擦力です。
:::

## 中心力と角運動量

力がいつも中心を向いているとき、$\eh_\theta$ 方向の力は $0$ です。
$$m(\ddot r-r\dot\theta^2)=f(r),\qquad m(r\ddot\theta+2\dot r\dot\theta)=0$$
2つ目の式に $r$ をかけると、左辺がうまくまとまります。
$$m(r^2\ddot\theta+2r\dot r\dot\theta)=\frac{\dd}{\dd t}(mr^2\dot\theta)=0$$
つまり
$$L=mr^2\dot\theta=\text{一定}$$
で、**角運動量保存の法則**が出てきました。

短い時間 $\dd t$ に、位置ベクトルが通り過ぎる三角形の面積は $\frac12r\cdot r\,\dd\theta$ です。ですから $\frac12r^2\dot\theta$ は、面積が増える速さ（面積速度）です。これが一定だというのが、ケプラーの第2法則です。万有引力の形は使っていないので、中心力なら何でも成り立ちます。

$\dot\theta=L/mr^2$ を1つ目の式に代入すると
$$m\ddot r=f(r)+\frac{L^2}{mr^3}$$
となり、$r$ だけの1次元の問題になります。右辺の第2項は、中心に近づくほど強く押し返すはたらきをします。惑星が太陽に落ちない理由です。

## 面積の要素

極座標で積分するときの面積の要素は
$$\dd S=r\,\dd r\,\dd\theta$$
です。$\dd r$ と $r\,\dd\theta$ を2辺とする小さな長方形と考えます。$\dd\theta$ は角度なので、長さに直すには $r$ をかける、と覚えましょう。

$z$ 方向に高さを加えた**円柱座標** $(r,\theta,z)$ は、$\kh$ の向きが変わらないので、平面極座標に $z$ を足すだけです。速度には $\dot z\kh$、加速度には $\ddot z\kh$ が加わり、体積の要素は $\dd V=r\,\dd r\,\dd\theta\,\dd z$ です。

:::まとめ
- 極座標の基底は、場所によって向きが変わる。
- $\dot{\eh}_r=\dot\theta\eh_\theta$、$\dot{\eh}_\theta=-\dot\theta\eh_r$。
- $\bm r=r\eh_r$ を2回微分すれば、速度と加速度の公式が出る。
- 中心力では $mr^2\dot\theta$ が一定になる。
:::
