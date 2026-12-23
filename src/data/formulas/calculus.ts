import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '極限と微分', formulas: [
    { name: '指数関数の極限', tex: r`\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x`, vars: [['x', '実数']], condition: r`任意の実数 $x$ で成り立つ。` },
    { name: '逆正接関数の微分', tex: r`(\tan^{-1}x)'=\frac1{1+x^2}`, vars: [['x', '実数']], condition: r`$\tan^{-1}$ は主値（$-\pi/2$ から $\pi/2$）。` },
  ] },
  { unit: '級数の収束判定', formulas: [
    { name: '収束の必要条件', tex: r`\sum_{n=1}^\infty a_n\ \text{が収束}\ \Rightarrow\ \lim_{n\to\infty}a_n=0`, vars: [['a_n', '一般項']], condition: r`一般項が $0$ に収束しなければ発散する。逆は成り立たない。` },
    { name: '比較判定法と基本の級数', tex: r`0\le a_n\le b_n,\ \sum b_n<\infty\ \Rightarrow\ \sum a_n<\infty,\quad\sum_{n=1}^\infty\frac1{n^\alpha}<\infty\iff\alpha>1`, vars: [['a_n,b_n', '正項級数の一般項']], condition: r`不等式は十分大きい $n$ で成り立てばよい。発散は、発散する級数より大きいことで示す。` },
    { name: 'ratio test・root test', tex: r`\begin{aligned}r&=\lim_{n\to\infty}\frac{a_{n+1}}{a_n}\ \text{または}\ \lim_{n\to\infty}\sqrt[n]{a_n}\\&r<1\Rightarrow\text{収束},\ \ r>1\Rightarrow\text{発散}\end{aligned}`, vars: [['a_n', '正項級数の一般項']], condition: r`極限が存在するとき。$r=1$ では判定できない。ratio test は D'Alembert、root test は Cauchy の判定法ともいう。` },
    { name: '交代級数と絶対収束', tex: r`b_n\searrow0\ \Rightarrow\ \sum_{n=1}^\infty(-1)^{n-1}b_n\ \text{が収束},\quad\sum|a_n|<\infty\ \Rightarrow\ \sum a_n\ \text{が収束}`, vars: [[r`b_n\searrow0`, r`単調減少して $0$ に収束する`]], condition: r`1つ目は Leibniz の定理。$\sum a_n$ は収束するが $\sum|a_n|$ が発散するとき、条件収束という。` },
    { name: 'M-判定法（一様収束）', tex: r`|f_n(x)|\le M_n,\ \sum_{n=1}^\infty M_n<\infty\ \Rightarrow\ \sum_{n=1}^\infty f_n(x)\ \text{が一様収束}`, vars: [['M_n', r`$x$ によらない数`]], condition: r`不等式は、考えている区間のすべての $x$ で成り立つこと。` },
  ] },
  { unit: 'マクローリン展開と級数', formulas: [
    { name: '代表的なマクローリン展開', tex: r`\begin{aligned}e^x&=\sum_{n=0}^\infty\frac{x^n}{n!}\\ \sin x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\\ \cos x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}\\ \log(1+x)&=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}{n}\\ \tan^{-1}x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{2n+1}\\ (1+x)^\alpha&=\sum_{n=0}^\infty\binom\alpha nx^n\end{aligned}`, vars: [[r`\binom\alpha n=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}`, '一般二項係数']], condition: r`上の3つは全実数、$\log(1+x)$ は $-1<x\le1$、$\tan^{-1}x$ は $|x|\le1$、$(1+x)^\alpha$ は $|x|<1$。` },
    { name: '収束半径', tex: r`\frac1R=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|\ \text{または}\ \lim_{n\to\infty}\sqrt[n]{|a_n|}`, vars: [[r`a_n`, r`べき級数 $\sum a_nx^n$ の係数`], ['R', '収束半径']], condition: r`極限が存在するとき。極限が $0$ なら $R=\infty$、$\infty$ なら $R=0$。端点 $|x|=R$ は個別に調べる。` },
    { name: '項別積分', tex: r`\int_0^x\sum_{n=0}^\infty a_nt^n\,dt=\sum_{n=0}^\infty\frac{a_n}{n+1}x^{n+1}`, vars: [['a_n', 'べき級数の係数']], condition: r`$|x|<R$（収束半径）。$x=R$ で右辺が収束するなら、$x\to R-0$ の極限と一致する（Abel の定理）。` },
    { name: '2変数のマクローリン展開', tex: r`\begin{aligned}f(x,y)&=f(0,0)+xf_x+yf_y\\&\quad+\frac1{2!}\left(x^2f_{xx}+2xyf_{xy}+y^2f_{yy}\right)+\cdots\end{aligned}`, vars: [[r`f_x,\ f_{xx}\ \text{など}`, r`$(0,0)$ での偏微分係数`]], condition: r`$f$ が原点の近くで $C^3$ 級のとき、2次の項までの展開。` },
  ] },
  { unit: '積分', formulas: [
    { name: '部分積分', tex: r`\int_a^bf'(x)g(x)\,dx=\Big[f(x)g(x)\Big]_a^b-\int_a^bf(x)g'(x)\,dx`, vars: [['f,g', '関数']], condition: r`$f,g$ が $[a,b]$ で連続微分可能。` },
    { name: 'ガウス積分', tex: r`\int_{-\infty}^\infty e^{-ax^2}\,dx=\sqrt{\frac\pi a}`, vars: [['a', '定数']], condition: r`$a>0$。` },
  ] },
  { unit: '偏微分', formulas: [
    { name: '全微分と合成関数の微分', tex: r`dz=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy,\qquad \frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt},\qquad \frac{\partial z}{\partial s}=\frac{\partial f}{\partial x}\frac{\partial x}{\partial s}+\frac{\partial f}{\partial y}\frac{\partial y}{\partial s}`, vars: [['z=f(x,y)', '2変数関数']], condition: r`$f$ が全微分可能（$C^1$ 級なら十分）、$x,y$ が微分可能。3つ目は $x,y$ が $s,t$ の関数のとき。` },
    { name: '接平面', tex: r`z-f(a,b)=f_x(a,b)(x-a)+f_y(a,b)(y-b)`, vars: [['(a,b)', '接点の座標']], condition: r`曲面 $z=f(x,y)$ で、$f$ が $(a,b)$ で全微分可能。` },
    { name: 'ラプラシアンと調和関数', tex: r`\Delta f=\frac{\partial^2f}{\partial x^2}+\frac{\partial^2f}{\partial y^2}`, vars: [[r`\Delta`, 'ラプラシアン']], condition: r`$C^2$ 級で $\Delta f=0$ を満たす関数を調和関数という。3変数では $\partial^2f/\partial z^2$ が加わる。` },
    { name: '極値の判定', tex: r`D=f_{xy}^2-f_{xx}f_{yy}`, vars: [['D', '停留点での値']], condition: r`$f$ は $C^2$ 級で $f_x=f_y=0$ の点。$D<0,\ f_{xx}>0$ で極小、$D<0,\ f_{xx}<0$ で極大、$D>0$ で鞍点（極値でない）。$D=0$ は判定できない。` },
    { name: 'ラグランジュの未定乗数法', tex: r`\nabla f=\lambda\nabla g,\qquad g(x,y)=0`, vars: [['f', '極値を求める関数'], ['g', '制約'], [r`\lambda`, '未定乗数']], condition: r`$f,g$ が $C^1$ 級で、その点で $\nabla g\ne\boldsymbol 0$。極値の必要条件。` },
  ] },
  { unit: '重積分', formulas: [
    { name: '累次積分', tex: r`\iint_Df\,dx\,dy=\int_a^b\left(\int_{\varphi_1(x)}^{\varphi_2(x)}f\,dy\right)dx,\quad\iint_Df\,dx\,dy=\int_c^d\left(\int_{\psi_1(y)}^{\psi_2(y)}f\,dx\right)dy`, vars: [[r`\varphi_1\le y\le\varphi_2`, r`縦線領域（$a\le x\le b$）`], [r`\psi_1\le x\le\psi_2`, r`横線領域（$c\le y\le d$）`]], condition: r`$f$ が $D$ で連続かつ有界。両方の形で表せる領域では、積分の順序を変えられる。` },
    { name: '変数変換', tex: r`\iint_Df(x,y)\,dx\,dy=\iint_Ef(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`, vars: [[r`\frac{\partial(x,y)}{\partial(u,v)}`, 'ヤコビアン（絶対値をとる）'], ['E', r`$D$ に対応する $uv$ 平面の領域`]], condition: r`変換が $C^1$ 級で、$E$ から $D$ へ1対1（面積 $0$ の集合を除いてよい）。` },
    { name: '極座標・球座標', tex: r`\begin{aligned}dx\,dy&=r\,dr\,d\theta\\ dx\,dy\,dz&=r^2\sin\theta\,dr\,d\theta\,d\varphi\end{aligned}`, vars: [['r', '原点からの距離'], [r`\theta`, r`$x$ 軸からの角（球座標では $z$ 軸から）`], [r`\varphi`, '球座標の方位角']], condition: r`$r\ge0$。平面の $\theta$ と球座標の $\varphi$ は1周分（幅 $2\pi$）、球座標の $\theta$ は $0\le\theta\le\pi$。` },
    { name: '広義重積分', tex: r`\iint_Df\,dx\,dy=\lim_{n\to\infty}\iint_{K_n}f\,dx\,dy`, vars: [['K_n', r`$D$ を内側から埋めていく有界な領域の列（近似列）`]], condition: r`$f\ge0$ なら、近似列のとり方によらない。` },
    { name: '微分と積分の順序交換', tex: r`\frac d{da}\int_0^\infty f(x,a)\,dx=\int_0^\infty\frac{\partial f}{\partial a}(x,a)\,dx`, vars: [['a', '積分に含まれる定数']], condition: r`$f,\ \partial f/\partial a$ が連続で、左の積分が収束し、右の積分が $a$ について一様収束するとき。` },
  ] },
];
export default units;
