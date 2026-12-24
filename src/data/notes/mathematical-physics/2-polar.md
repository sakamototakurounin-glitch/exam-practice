---
title: 平面極座標
summary: 位置によって向きが変わる基底を用い、速度と加速度を表す
sets: mp1b-w03, mp1b-final-undated
---
惑星の公転や振り子の運動のように、中心をもつ運動では、直交座標 $(x,y)$ よりも、中心からの距離 $r$ と角 $\theta$ を用いるほうが記述が簡潔になる。
$$x=r\cos\theta,\qquad y=r\sin\theta$$

直交座標との重要な違いは、**基底ベクトルの向きが位置によって変わる**ことである。この章では、基底ベクトルの時間微分を求め、それを用いて速度と加速度の表式を導く。

## 平面極座標の基底

原点以外の各点において、次の2つの単位ベクトルを定義する。

- $\eh_r$：$r$ が増加する向き、すなわち原点から遠ざかる向き
- $\eh_\theta$：$\theta$ が増加する向き、すなわち $\eh_r$ を反時計回りに $90^\circ$ 回転させた向き

これらの直交座標成分は、次のとおりである。
$$\eh_r=(\cos\theta,\ \sin\theta),\qquad\eh_\theta=(-\sin\theta,\ \cos\theta)$$

![平面極座標の基底。場所が変わると、基底の向きも変わる](notes/polar-basis.svg)

直交座標の基底 $\ih,\jh$ は、平面上のどの点でも同じ向きである。これに対し、$\eh_r,\eh_\theta$ は角 $\theta$ の関数であり、$\theta$ が異なる点では向きも異なる。

## 基底ベクトルの時間微分

質点の運動に伴って $\theta$ が時間変化するとき、$\eh_r$ の時間微分は次のようになる。
$$\dot{\eh}_r=(-\sin\theta\,\dot\theta,\ \cos\theta\,\dot\theta)=\dot\theta\eh_\theta$$

同様に、$\eh_\theta$ の時間微分は次のようになる。
$$\dot{\eh}_\theta=(-\cos\theta\,\dot\theta,\ -\sin\theta\,\dot\theta)=-\dot\theta\eh_r$$

基底ベクトルの大きさは一定であるから、その微分はもとのベクトルに垂直である。微分の大きさ $|\dot\theta|$ は、基底が回転する角速度の大きさに等しい。この2つの式は、以下の計算の基礎となる。

## 速度と加速度

平面極座標では、位置ベクトルは $\bm r=r\eh_r$ と表される。角 $\theta$ への依存は $\eh_r$ に含まれている。積の微分法により、速度は次のようになる。
$$\bm v=\dot r\eh_r+r\dot{\eh}_r=\dot r\eh_r+r\dot\theta\eh_\theta$$

$\dot r$ は動径方向の速度成分、$r\dot\theta$ は回転に伴う速度成分である。

さらに時間で微分し、基底ベクトルの微分を代入して整理すると、加速度を得る。
$$\begin{aligned}\bm a&=\ddot r\eh_r+\dot r\dot{\eh}_r+\dot r\dot\theta\eh_\theta+r\ddot\theta\eh_\theta+r\dot\theta\dot{\eh}_\theta\\&=\ddot r\eh_r+\dot r\dot\theta\eh_\theta+\dot r\dot\theta\eh_\theta+r\ddot\theta\eh_\theta-r\dot\theta^2\eh_r\\&=(\ddot r-r\dot\theta^2)\eh_r+(r\ddot\theta+2\dot r\dot\theta)\eh_\theta\end{aligned}$$

各項のうち、次の2つはとくに重要である。

- $-r\dot\theta^2$ は、円運動における向心加速度に対応し、$r$ が一定の場合にも現れる。
- $2\dot r\dot\theta$ は、動径と角がともに変化するときに現れる。係数 $2$ は、動径方向の速度の向きが変わる寄与と、$r$ の変化によって回転方向の速さ $r\dot\theta$ が変わる寄与が、等しく加わることによる。

:::注意 動径方向の加速度は $\ddot r$ ではない
等速円運動では $r$ が一定であるから $\ddot r=0$ となるが、動径方向の加速度は $-r\dot\theta^2$ であり、$0$ ではない。

動径方向の加速度を $\ddot r$ とする誤りが多いので、注意が必要である。
:::

:::例題 回転する棒に沿った運動
原点のまわりを一定の角速度 $\omega$ で回転する棒に沿って、質点が原点から外向きに、棒に対して一定の速さ $u$ で進む。質点の速度と加速度を求めよ。

**解。** $r=ut$、$\theta=\omega t$ を速度と加速度の公式に代入する。
$$\bm v=u\eh_r+u\omega t\,\eh_\theta,\qquad\bm a=-u\omega^2t\,\eh_r+2u\omega\eh_\theta$$

棒に対する速さが一定であっても、加速度は $\bm0$ ではない。棒に垂直な方向の加速度 $2u\omega$ は、棒が質点に及ぼす力によって生じる。
:::

## 中心力と角運動量保存則

力が常に原点の方向を向くとき、これを**中心力**という。中心力には $\eh_\theta$ 方向の成分がないので、運動方程式は次のようになる。
$$m(\ddot r-r\dot\theta^2)=f(r),\qquad m(r\ddot\theta+2\dot r\dot\theta)=0$$

第2式に $r$ を掛けると、左辺は1つの量の時間微分にまとめられる。
$$m(r^2\ddot\theta+2r\dot r\dot\theta)=\frac{\dd}{\dd t}(mr^2\dot\theta)=0$$

したがって、次の量は時間によらず一定である。これが**角運動量保存則**である。
$$L=mr^2\dot\theta=\text{一定}$$

微小時間 $\dd t$ の間に位置ベクトルが掃く面積は $\frac12r^2\,\dd\theta$ であるから、$\frac12r^2\dot\theta$ は単位時間あたりに掃く面積を表す。これを面積速度といい、中心力のもとでは一定となる。

惑星の運動に関するケプラーの第2法則は、このことを述べたものである。導出では力の具体的な形を用いていないので、この性質は任意の中心力に対して成り立つ。

また、$\dot\theta=L/mr^2$ を第1式に代入すると、$r$ だけの方程式が得られる。
$$m\ddot r=f(r)+\frac{L^2}{mr^3}$$

右辺の第2項は、$r$ が小さいほど大きくなる斥力としてはたらく。角運動量をもつ惑星が、引力を受けながらも太陽に落下しないことは、この項によって説明される。

## 面積要素と円柱座標

$r$ が $\dd r$、$\theta$ が $\dd\theta$ だけ変化するときに生じる微小領域は、2辺の長さが $\dd r$ と $r\,\dd\theta$ の長方形で近似できる。よって、面積要素は次式で与えられる。
$$\dd S=r\,\dd r\,\dd\theta$$

平面極座標に、平面に垂直な座標 $z$ を加えたものを**円柱座標** $(r,\theta,z)$ という。基底 $\kh$ の向きは一定であるから、速度には $\dot z\kh$、加速度には $\ddot z\kh$ が加わる。体積要素は $\dd V=r\,\dd r\,\dd\theta\,\dd z$ である。

:::まとめ
- 平面極座標の基底ベクトルの向きは、位置によって変わる。
- 基底の時間微分は $\dot{\eh}_r=\dot\theta\eh_\theta$、$\dot{\eh}_\theta=-\dot\theta\eh_r$ である。
- 速度と加速度は、$\bm r=r\eh_r$ を時間で微分することによって導かれる。
- 中心力のもとでは、角運動量 $mr^2\dot\theta$ が保存する。
:::
