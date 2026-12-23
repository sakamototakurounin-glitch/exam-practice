import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '極限と微分', formulas: [
    { name: '指数関数の極限', tex: r`\lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x`, vars: [['x', '実数']], condition: r`任意の実数 $x$ で成り立つ。` },
    { name: '逆正接関数の微分', tex: r`(\tan^{-1}x)'=\frac1{1+x^2}`, vars: [['x', '実数']], condition: r`$\tan^{-1}$ は主値（$-\pi/2$ から $\pi/2$）。` },
  ] },
  { unit: 'マクローリン展開と級数', formulas: [
    { name: '代表的なマクローリン展開', tex: r`\begin{aligned}e^x&=\sum_{n=0}^\infty\frac{x^n}{n!}\\ \sin x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\\ \cos x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}\\ \log(1+x)&=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}{n}\\ (1+x)^\alpha&=\sum_{n=0}^\infty\binom\alpha nx^n\end{aligned}`, vars: [[r`\binom\alpha n=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}`, '一般二項係数']], condition: r`上の3つは全実数、$\log(1+x)$ は $-1<x\le1$、$(1+x)^\alpha$ は $|x|<1$。` },
    { name: '収束半径', tex: r`R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|`, vars: [[r`a_n`, r`べき級数 $\sum a_nx^n$ の係数`], ['R', '収束半径']], condition: r`極限が存在するとき（$\infty$ も可）。端点 $|x|=R$ は個別に調べる。` },
  ] },
  { unit: '積分', formulas: [
    { name: '部分積分', tex: r`\int_a^bf'(x)g(x)\,dx=\Big[f(x)g(x)\Big]_a^b-\int_a^bf(x)g'(x)\,dx`, vars: [['f,g', '関数']], condition: r`$f,g$ が $[a,b]$ で連続微分可能。` },
    { name: 'ガウス積分', tex: r`\int_{-\infty}^\infty e^{-ax^2}\,dx=\sqrt{\frac\pi a}`, vars: [['a', '定数']], condition: r`$a>0$。` },
  ] },
  { unit: '偏微分', formulas: [
    { name: '全微分と合成関数の微分', tex: r`dz=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy,\qquad \frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}`, vars: [['z=f(x,y)', '2変数関数']], condition: r`$f$ が全微分可能（$C^1$ 級なら十分）、$x(t),y(t)$ が微分可能。` },
    { name: '極値の判定', tex: r`D=f_{xy}^2-f_{xx}f_{yy}`, vars: [['D', '停留点での値']], condition: r`$f$ は $C^2$ 級で $f_x=f_y=0$ の点。$D<0,\ f_{xx}>0$ で極小、$D<0,\ f_{xx}<0$ で極大、$D>0$ で鞍点（極値でない）。$D=0$ は判定できない。` },
    { name: 'ラグランジュの未定乗数法', tex: r`\nabla f=\lambda\nabla g,\qquad g(x,y)=0`, vars: [['f', '極値を求める関数'], ['g', '制約'], [r`\lambda`, '未定乗数']], condition: r`$f,g$ が $C^1$ 級で、その点で $\nabla g\ne\boldsymbol 0$。極値の必要条件。` },
  ] },
  { unit: '重積分', formulas: [
    { name: '変数変換', tex: r`\iint_Df(x,y)\,dx\,dy=\iint_Ef(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`, vars: [[r`\frac{\partial(x,y)}{\partial(u,v)}`, 'ヤコビアン（絶対値をとる）'], ['E', r`$D$ に対応する $uv$ 平面の領域`]], condition: r`変換が $C^1$ 級で、$E$ から $D$ へ1対1（面積 $0$ の集合を除いてよい）。` },
    { name: '極座標・球座標', tex: r`\begin{aligned}dx\,dy&=r\,dr\,d\theta\\ dx\,dy\,dz&=r^2\sin\theta\,dr\,d\theta\,d\varphi\end{aligned}`, vars: [['r', '原点からの距離'], [r`\theta`, r`$x$ 軸からの角（球座標では $z$ 軸から）`], [r`\varphi`, '球座標の方位角']], condition: r`$r\ge0$。平面の $\theta$ と球座標の $\varphi$ は1周分（幅 $2\pi$）、球座標の $\theta$ は $0\le\theta\le\pi$。` },
  ] },
];
export default units;
