import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '極限と微分', formulas: [
    { name: '基本的な極限', tex: r`\lim_{x\to0}\frac{\sin x}{x}=1,\quad \lim_{x\to0}\frac{e^x-1}{x}=1,\quad \lim_{n\to\infty}\left(1+\frac xn\right)^n=e^x`, vars: [['x', '実数（角はラジアン）']], condition: r`3つ目は任意の実数 $x$ で成り立つ。` },
    { name: 'ロピタルの定理', tex: r`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`, vars: [['f,g', r`$a$ の近く（$a$ を除く）で微分可能な関数`]], condition: r`$0/0$ または $\pm\infty/\pm\infty$ の不定形で、$a$ の近くで $g'(x)\ne0$、かつ右辺の極限が存在する（$\pm\infty$ も可）。` },
    { name: '平均値の定理', tex: r`\frac{f(b)-f(a)}{b-a}=f'(c)\quad(a<c<b)`, vars: [['c', r`$a$ と $b$ の間のある点`]], condition: r`$f$ が $[a,b]$ で連続、$(a,b)$ で微分可能。` },
    { name: '逆三角関数の微分', tex: r`(\arcsin x)'=\frac1{\sqrt{1-x^2}},\quad(\arccos x)'=-\frac1{\sqrt{1-x^2}},\quad(\arctan x)'=\frac1{1+x^2}`, vars: [['x', '実数']], condition: r`$\arcsin,\arccos$ は $|x|<1$。いずれも主値。` },
  ] },
  { unit: 'テイラー展開と級数', formulas: [
    { name: 'テイラーの定理', tex: r`f(x)=\sum_{k=0}^{n-1}\frac{f^{(k)}(a)}{k!}(x-a)^k+\frac{f^{(n)}(\xi)}{n!}(x-a)^n`, vars: [['a', '展開の中心'], [r`\xi`, r`$a$ と $x$ の間のある点`]], condition: r`$f$ が $a$ と $x$ を含む区間で $n$ 回微分可能。級数に展開できるのは剰余項が $0$ に収束するとき。` },
    { name: '代表的なマクローリン展開', tex: r`\begin{aligned}e^x&=\sum_{n=0}^\infty\frac{x^n}{n!}\\ \sin x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n+1}}{(2n+1)!}\\ \cos x&=\sum_{n=0}^\infty\frac{(-1)^nx^{2n}}{(2n)!}\\ \log(1+x)&=\sum_{n=1}^\infty\frac{(-1)^{n-1}x^n}{n}\\ (1+x)^\alpha&=\sum_{n=0}^\infty\binom\alpha nx^n\end{aligned}`, vars: [[r`\binom\alpha n=\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}`, '一般二項係数']], condition: r`上の3つは全実数、$\log(1+x)$ は $-1<x\le1$、$(1+x)^\alpha$ は $|x|<1$。` },
    { name: '収束半径', tex: r`R=\lim_{n\to\infty}\left|\frac{a_n}{a_{n+1}}\right|`, vars: [[r`a_n`, r`べき級数 $\sum a_nx^n$ の係数`], ['R', '収束半径']], condition: r`極限が存在するとき（$\infty$ も可）。端点 $|x|=R$ は個別に調べる。` },
  ] },
  { unit: '積分', formulas: [
    { name: '部分積分', tex: r`\int_a^bf'(x)g(x)\,dx=\Big[f(x)g(x)\Big]_a^b-\int_a^bf(x)g'(x)\,dx`, vars: [['f,g', '関数']], condition: r`$f,g$ が $[a,b]$ で連続微分可能。` },
    { name: 'ウォリスの公式', tex: r`\int_0^{\pi/2}\sin^nx\,dx=\int_0^{\pi/2}\cos^nx\,dx=\begin{cases}\dfrac{(n-1)!!}{n!!}\cdot\dfrac\pi2&(n:\text{偶数})\\[2ex]\dfrac{(n-1)!!}{n!!}&(n:\text{奇数})\end{cases}`, vars: [['n!!', '1つおきの積']], condition: r`$n$ は正の整数。$0!!=1$ とする。` },
    { name: 'ガウス積分', tex: r`\int_{-\infty}^\infty e^{-ax^2}\,dx=\sqrt{\frac\pi a}`, vars: [['a', '定数']], condition: r`$a>0$。` },
    { name: 'ガンマ関数とベータ関数', tex: r`\Gamma(s)=\int_0^\infty x^{s-1}e^{-x}\,dx,\qquad B(p,q)=\int_0^1x^{p-1}(1-x)^{q-1}\,dx=\frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}`, vars: [['s,p,q', '実数']], condition: r`$s,p,q>0$。$\Gamma(s+1)=s\,\Gamma(s)$、$\Gamma(n+1)=n!$、$\Gamma(1/2)=\sqrt\pi$。` },
    { name: '曲線の長さ', tex: r`\ell=\int_\alpha^\beta\sqrt{\left(\frac{dx}{dt}\right)^2+\left(\frac{dy}{dt}\right)^2}\,dt`, vars: [['t', '媒介変数']], condition: r`$x(t),y(t)$ が連続微分可能で、曲線を重複してたどらない。` },
  ] },
  { unit: '偏微分', formulas: [
    { name: '全微分と合成関数の微分', tex: r`dz=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy,\qquad \frac{dz}{dt}=\frac{\partial f}{\partial x}\frac{dx}{dt}+\frac{\partial f}{\partial y}\frac{dy}{dt}`, vars: [['z=f(x,y)', '2変数関数']], condition: r`$f$ が全微分可能（$C^1$ 級なら十分）、$x(t),y(t)$ が微分可能。` },
    { name: '極値の判定', tex: r`D=f_{xx}f_{yy}-f_{xy}^2`, vars: [['D', '停留点でのヘッセ行列式']], condition: r`$f$ は $C^2$ 級で $f_x=f_y=0$ の点。$D>0,\ f_{xx}>0$ で極小、$D>0,\ f_{xx}<0$ で極大、$D<0$ で極値でない。$D=0$ は判定できない。` },
    { name: 'ラグランジュの未定乗数法', tex: r`\nabla f=\lambda\nabla g,\qquad g(x,y)=0`, vars: [['f', '極値を求める関数'], ['g', '制約'], [r`\lambda`, '未定乗数']], condition: r`$f,g$ が $C^1$ 級で、その点で $\nabla g\ne\boldsymbol 0$。極値の必要条件。` },
    { name: '陰関数の微分', tex: r`\frac{dy}{dx}=-\frac{F_x}{F_y}`, vars: [['F(x,y)=0', '関係式']], condition: r`$F$ が $C^1$ 級で、その点で $F_y\ne0$。` },
  ] },
  { unit: '重積分', formulas: [
    { name: '変数変換', tex: r`\iint_Df(x,y)\,dx\,dy=\iint_Ef(x(u,v),y(u,v))\left|\frac{\partial(x,y)}{\partial(u,v)}\right|du\,dv`, vars: [[r`\frac{\partial(x,y)}{\partial(u,v)}`, 'ヤコビアン（絶対値をとる）'], ['E', r`$D$ に対応する $uv$ 平面の領域`]], condition: r`変換が $C^1$ 級で、$E$ から $D$ へ1対1（面積 $0$ の集合を除いてよい）。` },
    { name: '極座標・円柱座標・球座標', tex: r`\begin{aligned}dx\,dy&=r\,dr\,d\theta\\ dx\,dy\,dz&=r\,dr\,d\theta\,dz\\ dx\,dy\,dz&=r^2\sin\theta\,dr\,d\theta\,d\varphi\end{aligned}`, vars: [['r', '原点（円柱座標では軸）からの距離'], [r`\theta`, r`球座標では $z$ 軸からの角（$0\le\theta\le\pi$）`], [r`\varphi`, '球座標の方位角']], condition: r`$r\ge0$、方位角は1周分（幅 $2\pi$）。` },
    { name: '曲面積', tex: r`S=\iint_D\sqrt{1+f_x^2+f_y^2}\,dx\,dy`, vars: [['z=f(x,y)', '曲面'], ['D', r`$xy$ 平面への射影`]], condition: r`$f$ が $D$ で $C^1$ 級。` },
  ] },
];
export default units;
