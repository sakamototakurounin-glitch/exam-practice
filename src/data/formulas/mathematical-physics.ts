import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  // 「物理数学1B 公式一覧」（PDF 1〜2ページ）のうち、サイト内の問題で使う公式。弧長・累次積分・媒介変数で表した曲面・円柱座標の体積要素・保存力・特異点を持つ場・連続の式と、変数の説明・条件は補ったもの。
  { unit: 'ベクトルの微分・曲率', formulas: [
    { name: 'ベクトルの積の微分', tex: r`\frac{\dd}{\dd t}(f\bm A)=\dot f\bm A+f\dot{\bm A},\quad\frac{\dd}{\dd t}(\bm A\times\bm B)=\dot{\bm A}\times\bm B+\bm A\times\dot{\bm B}`, vars: [['f(t)', 'スカラー関数'], [r`\bm A(t),\bm B(t)`, 'ベクトル関数']], condition: r`$f,\bm A,\bm B$ が微分可能。外積では掛ける順序を変えない。` },
    { name: '速度と加速度', tex: r`\bm v=\dot{\bm r},\quad\bm a=\ddot{\bm r}`, vars: [[r`\bm r(t)`, '位置ベクトル'], [r`\bm v`, '速度'], [r`\bm a`, '加速度']], condition: r`$\bm r$ が2回微分可能。` },
    { name: '弧長（道のり）', tex: r`s(t)=\int_{t_0}^t|\bm v|\,\dd t,\quad\frac{\dd s}{\dd t}=|\bm v|`, vars: [['s', '弧長（道のり）'], ['t_0', '測り始めの時刻']], condition: r`$\bm r$ が連続微分可能。グラフ $y=f(x)$ では $\dd s=\sqrt{1+f'(x)^2}\,\dd x$。` },
    { name: '単位接線ベクトルと曲率', tex: r`\bm t=\frac{\dd\bm r}{\dd s}=\frac{\bm v}{|\bm v|},\quad\frac{\dd\bm t}{\dd s}=\kappa\bm n,\quad\rho=\frac1\kappa`, vars: [['s', '弧長（道のり）'], [r`\bm t`, '単位接線ベクトル'], [r`\bm n`, '主法線ベクトル'], [r`\kappa`, '曲率'], [r`\rho`, '曲率半径']], condition: r`$\bm v\ne\bm0$。$\bm n$ と $\rho$ は $\kappa\ne0$ のとき定まる。` },
    { name: 'グラフの曲率', tex: r`\kappa_{y=f(x)}=\frac{|f''(x)|}{\{1+[f'(x)]^2\}^{3/2}}`, vars: [['f(x)', r`曲線 $y=f(x)$ の関数`]], condition: r`$f$ が2回微分可能。` },
    { name: '加速度の接線・法線成分', tex: r`\bm a=\frac{\dd v}{\dd t}\bm t+v^2\kappa\bm n`, vars: [['v', r`速さ $|\bm v|$`], [r`\bm t,\bm n`, '単位接線・主法線ベクトル'], [r`\kappa`, '曲率']], condition: r`$v>0$。第1項は速さの変化、第2項は向きの変化を表す。` },
  ] },
  { unit: '平面極座標', formulas: [
    { name: '平面極座標の基底', tex: r`(x,y)=(r\cos\theta,r\sin\theta),\quad\eh_r=(\cos\theta,\sin\theta),\quad\eh_\theta=(-\sin\theta,\cos\theta),\quad\dot{\eh}_r=\dot\theta\eh_\theta,\quad\dot{\eh}_\theta=-\dot\theta\eh_r`, vars: [['r', '原点からの距離'], [r`\theta`, r`$x$ 軸からの角`], [r`\eh_r,\eh_\theta`, '動径方向・角度方向の単位ベクトル']], condition: r`$r>0$。原点では角度と基底が定まらない。` },
    { name: '平面極座標の速度・加速度', tex: r`\bm v=\dot r\eh_r+r\dot\theta\eh_\theta,\quad\bm a=(\ddot r-r\dot\theta^2)\eh_r+(r\ddot\theta+2\dot r\dot\theta)\eh_\theta`, vars: [[r`r\dot\theta`, '角度方向の速度'], [r`-r\dot\theta^2`, '中心向きの加速度']], condition: r`$r>0$、$r,\theta$ が2回微分可能。` },
    { name: '平面極座標の勾配・発散・面積要素', tex: r`\nabla f=\eh_r\frac{\partial f}{\partial r}+\eh_\theta\frac1r\frac{\partial f}{\partial\theta},\quad\nabla\cdot\bm A=\frac1r\frac{\partial(rA_r)}{\partial r}+\frac1r\frac{\partial A_\theta}{\partial\theta},\quad\dd x\,\dd y=r\,\dd r\,\dd\theta,\quad\dd V=r\,\dd r\,\dd\theta\,\dd z`, vars: [[r`A_r,A_\theta`, r`$\bm A$ の動径・角度成分`]], condition: r`$r>0$。$\dd V$ は円柱座標の体積要素。` },
    { name: '中心力の運動方程式', tex: r`m(\ddot r-r\dot\theta^2)=f(r),\quad m(r\ddot\theta+2\dot r\dot\theta)=0,\quad L=mr^2\dot\theta=\text{一定}`, vars: [['m', '質量'], ['f(r)', '力の動径成分'], ['L', '角運動量']], condition: r`中心力 $\bm F=f(r)\eh_r$ のとき。` },
  ] },
  { unit: '球座標', formulas: [
    { name: '球座標の基底', tex: r`(x,y,z)=r(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta),\quad\eh_r=(\sin\theta\cos\varphi,\sin\theta\sin\varphi,\cos\theta),\quad\eh_\theta=(\cos\theta\cos\varphi,\cos\theta\sin\varphi,-\sin\theta),\quad\eh_\varphi=(-\sin\varphi,\cos\varphi,0)`, vars: [[r`\theta`, r`$+z$ 軸からの極角`], [r`\varphi`, '方位角']], condition: r`$r\ge0,\ 0\le\theta\le\pi,\ 0\le\varphi<2\pi$。原点と $z$ 軸上では角度の表示が一意でない。` },
    { name: '球座標の基底の時間微分', tex: r`\dot{\eh}_r=\dot\theta\eh_\theta+\dot\varphi\sin\theta\,\eh_\varphi,\quad\dot{\eh}_\theta=-\dot\theta\eh_r+\dot\varphi\cos\theta\,\eh_\varphi,\quad\dot{\eh}_\varphi=-\dot\varphi(\sin\theta\,\eh_r+\cos\theta\,\eh_\theta)`, vars: [[r`\eh_r,\eh_\theta,\eh_\varphi`, '各座標が増える向きの単位ベクトル']], condition: r`$r>0$、$\sin\theta\ne0$。` },
    { name: '球座標の速度・加速度', tex: r`\bm v=\dot r\eh_r+r\dot\theta\eh_\theta+r\sin\theta\,\dot\varphi\eh_\varphi,\quad a_r=\ddot r-r\dot\theta^2-r\sin^2\theta\,\dot\varphi^2,\quad a_\theta=r\ddot\theta+2\dot r\dot\theta-r\sin\theta\cos\theta\,\dot\varphi^2,\quad a_\varphi=r\sin\theta\,\ddot\varphi+2\dot r\sin\theta\,\dot\varphi+2r\cos\theta\,\dot\theta\dot\varphi`, vars: [[r`a_r,a_\theta,a_\varphi`, '加速度の各成分']], condition: r`$r>0$、$\sin\theta\ne0$。` },
    { name: '球座標の体積要素・面積要素', tex: r`\dd V=r^2\sin\theta\,\dd r\,\dd\theta\,\dd\varphi,\quad\dd S_{r=R}=R^2\sin\theta\,\dd\theta\,\dd\varphi`, vars: [[r`\dd S_{r=R}`, r`半径 $R$ の球面の面積要素`]], condition: r`$0\le\theta\le\pi$（$z$ 軸からの角）、$0\le\varphi<2\pi$。` },
  ] },
  { unit: '重積分・線積分・面積分', formulas: [
    { name: '累次積分', tex: r`\begin{aligned}&\iiint_Vg\,\dd V\\&=\int_a^b\int_{\varphi_1(x)}^{\varphi_2(x)}\int_{\psi_1(x,y)}^{\psi_2(x,y)}g\,\dd z\,\dd y\,\dd x\end{aligned}`, vars: [[r`\varphi_1\le y\le\varphi_2`, r`$V$ の $xy$ 平面への射影（$a\le x\le b$）`], [r`\psi_1\le z\le\psi_2`, r`その上での $z$ の範囲`]], condition: r`$g$ が $V$ で連続。二重積分は $z$ の積分を除いた形。` },
    { name: '重積分の変数変換', tex: r`\begin{aligned}&\iint_Dg(x,y)\,\dd x\,\dd y\\&=\iint_{D'}g(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|\dd u\,\dd v\end{aligned}`, vars: [["D'", r`$D$ に対応する $(u,v)$ の領域`], [r`\frac{\partial(x,y)}{\partial(u,v)}`, 'ヤコビアン']], condition: r`変換が $C^1$ 級で1対1、ヤコビアンが $0$ でない（面積 $0$ の例外は許される）。絶対値を付ける。` },
    { name: '線積分', tex: r`\begin{aligned}&\int_C(P\,\dd x+Q\,\dd y)\\&=\int_a^b[P(\bm r(t))\dot x(t)+Q(\bm r(t))\dot y(t)]\,\dd t\end{aligned},\quad\int_Cg\,\dd s=\int_a^bg(\bm r(t))|\dot{\bm r}(t)|\,\dd t`, vars: [[r`\bm r(t)`, r`$a\le t\le b$ での曲線 $C$ の表示`], [r`\dd s`, '線素（弧長）']], condition: r`$C$ が区分的に滑らか。1つ目は $C$ の向きを逆にすると符号が変わり、2つ目は変わらない。` },
    { name: '面積分', tex: r`\begin{aligned}&\iint_{S:z=f(x,y)}g\,\dd S\\&=\iint_Dg(x,y,f(x,y))\sqrt{1+f_x^2+f_y^2}\,\dd x\,\dd y\end{aligned},\quad\bm n\,\dd S=(-f_x,-f_y,1)\,\dd x\,\dd y`, vars: [['D', r`$S$ の $xy$ 平面への射影`], [r`\bm n`, '上向きの単位法線']], condition: r`$S$ が $C^1$ 級関数のグラフ $z=f(x,y)$ で表せるとき。下向きの法線なら2つ目の式の符号が逆になる。` },
    { name: '媒介変数で表した曲面', tex: r`\bm n\,\dd S=\pm\frac{\partial\bm r}{\partial u}\times\frac{\partial\bm r}{\partial v}\,\dd u\,\dd v,\quad\dd S=\left|\frac{\partial\bm r}{\partial u}\times\frac{\partial\bm r}{\partial v}\right|\dd u\,\dd v`, vars: [[r`\bm r(u,v)`, '曲面上の点の位置ベクトル']], condition: '外積が零ベクトルでない点。符号は指定された法線の向きに合わせる。' },
    { name: '曲面の単位法線', tex: r`\bm n=\pm\frac{\nabla F}{|\nabla F|}`, vars: [['F', r`曲面 $S:F(x,y,z)=0$ を表す関数`]], condition: r`$S$ 上で $\nabla F\ne\bm0$。符号は指定された向きに合わせる。` },
    { name: '慣性モーメント', tex: r`I_z=\int(x^2+y^2)\,\dd m`, vars: [['I_z', r`$z$ 軸まわりの慣性モーメント`], [r`\dd m`, '微小部分の質量']], condition: r`$x^2+y^2$ は $z$ 軸からの距離の2乗。` },
  ] },
  { unit: '勾配・発散・回転・ラプラシアン', formulas: [
    { name: '勾配・発散・回転・ラプラシアンの定義', tex: r`\nabla f=(f_x,f_y,f_z),\quad\nabla\cdot\bm A=\frac{\partial A_x}{\partial x}+\frac{\partial A_y}{\partial y}+\frac{\partial A_z}{\partial z},\quad\begin{aligned}\nabla\times\bm A=(&\partial_yA_z-\partial_zA_y,\\&\partial_zA_x-\partial_xA_z,\\&\partial_xA_y-\partial_yA_x)\end{aligned},\quad\nabla^2f=f_{xx}+f_{yy}+f_{zz},\quad\nabla^2\bm A=(\nabla^2A_x,\nabla^2A_y,\nabla^2A_z)`, vars: [['f', 'スカラー場'], [r`\bm A`, 'ベクトル場']], condition: r`直交直線座標。` },
    { name: '積の微分と恒等式', tex: r`\nabla(fg)=f\nabla g+g\nabla f,\quad\nabla\cdot(f\bm A)=(\nabla f)\cdot\bm A+f(\nabla\cdot\bm A),\quad\nabla\times(f\bm A)=(\nabla f)\times\bm A+f(\nabla\times\bm A),\quad\nabla\times(\nabla f)=\bm0,\quad\nabla\cdot(\nabla\times\bm A)=0`, vars: [['f,g', 'スカラー場'], [r`\bm A`, 'ベクトル場']], condition: r`4つ目以降は $f,\bm A$ が $C^2$ 級のとき。` },
    { name: 'r だけの関数の微分', tex: r`\nabla f(r)=f'(r)\frac{\bm r}r,\quad\nabla\cdot[\bm rf(r)]=3f(r)+rf'(r),\quad\nabla\times[\bm rf(r)]=\bm0,\quad\begin{aligned}\nabla^2f(r)&=f''(r)+\frac2rf'(r)\\&=\frac1{r^2}\frac{\dd}{\dd r}\left(r^2f'(r)\right)\end{aligned}`, vars: [[r`\bm r`, '3次元の位置ベクトル'], ['r', r`$|\bm r|$`]], condition: r`3次元で $r=|\bm r|>0$。` },
    { name: '保存力とポテンシャル', tex: r`\bm F=-\nabla U,\quad\nabla\times\bm F=\bm0`, vars: [[r`\bm F`, '保存力'], ['U', 'ポテンシャル']], condition: r`仕事が経路によらない力。$\nabla\times\bm F=\bm0$ が十分条件にもなるのは、穴のない（単連結な）領域のとき。電場と電位も $\bm E=-\nabla\phi$ の関係。` },
  ] },
  { unit: 'グリーン・ガウス・ストークスの定理', formulas: [
    { name: 'グリーンの定理', tex: r`\begin{aligned}&\oint_{\partial D}(P\,\dd x+Q\,\dd y)\\&=\iint_D(\partial_xQ-\partial_yP)\,\dd x\,\dd y\end{aligned}`, vars: [['D', '平面の領域'], [r`\partial D`, r`$D$ の境界`]], condition: r`境界は反時計回り（領域を左に見る向き）。$P,Q$ が $D$ とその境界を含めて $C^1$ 級。` },
    { name: 'ガウスの発散定理', tex: r`\iint_{\partial V}\bm A\cdot\bm n\,\dd S=\iiint_V\nabla\cdot\bm A\,\dd V`, vars: [['V', '領域'], [r`\bm n`, '外向き単位法線']], condition: r`$V$ が有界で境界が区分的に滑らか、$\bm A$ が $V$ とその境界を含めて $C^1$ 級。` },
    { name: 'ストークスの定理', tex: r`\oint_{\partial S}\bm A\cdot\dd\bm r=\iint_S(\nabla\times\bm A)\cdot\bm n\,\dd S`, vars: [['S', '向きのついた曲面'], [r`\partial S`, r`$S$ の境界`]], condition: r`法線と境界の向きは右ねじの関係。$\bm A$ は $S$ を含む領域で $C^1$ 級。` },
    { name: '原点に特異点を持つ場の流束', tex: r`\nabla\cdot\frac{\bm r}{r^3}=0\ (r\ne0),\quad\iint_S\frac{\bm r\cdot\bm n}{r^3}\,\dd S=\begin{cases}4\pi&(\text{原点が }S\text{ の内部})\\0&(\text{原点が }S\text{ の外部})\end{cases}`, vars: [['S', '閉曲面'], [r`\bm n`, '外向き単位法線']], condition: r`原点は $S$ の上にない。点電荷の電場 $\bm E=\dfrac q{4\pi\varepsilon_0}\dfrac{\bm r}{r^3}$ では、流束は $q/\varepsilon_0$ か $0$。` },
    { name: '連続の式', tex: r`\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho\bm v)=0`, vars: [[r`\rho`, '流体の密度'], [r`\bm v`, '流体の速度']], condition: '質量のわき出し・吸い込みがない場合。' },
    { name: '面積と体積', tex: r`|D|=\frac12\oint_{\partial D}(x\,\dd y-y\,\dd x),\quad|V|=\frac13\iint_{\partial V}\bm r\cdot\bm n\,\dd S`, vars: [['|D|', r`平面領域 $D$ の面積`], ['|V|', r`立体領域 $V$ の体積`]], condition: r`$\partial D$ は反時計回り、$\bm n$ は外向き。` },
  ] },
];
export default units;
