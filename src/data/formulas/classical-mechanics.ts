import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '運動の記述と運動方程式', formulas: [
    { name: '運動方程式（第2法則）', tex: r`m\frac{d^2\boldsymbol r}{dt^2}=\boldsymbol F`, vars: [['m', '質量'], [r`\boldsymbol r`, '位置'], [r`\boldsymbol F`, '質点に働く力の合計']], condition: '慣性系で、質量が一定の質点。' },
    { name: '極座標での速度・加速度', tex: r`\begin{aligned}\boldsymbol v&=\dot r\,\boldsymbol e_r+r\dot\theta\,\boldsymbol e_\theta\\ \boldsymbol a&=(\ddot r-r\dot\theta^2)\,\boldsymbol e_r+(r\ddot\theta+2\dot r\dot\theta)\,\boldsymbol e_\theta\end{aligned}`, vars: [[r`r,\ \theta`, '平面極座標'], [r`\boldsymbol e_r,\ \boldsymbol e_\theta`, '動径・方位方向の単位ベクトル']], condition: r`平面運動。$r>0$ で定義。` },
    { name: '速度に比例する抵抗のもとでの落下', tex: r`v(t)=\frac{mg}{k}\left(1-e^{-kt/m}\right)`, vars: [['v', '下向きの速さ'], ['k', r`抵抗係数（抵抗力 $kv$）`], ['g', '重力加速度']], condition: r`初速 $0$、重力が一様、抵抗が速度の1乗に比例。終端速度は $mg/k$。` },
  ] },
  { unit: '仕事・エネルギー・運動量', formulas: [
    { name: '仕事と運動エネルギー', tex: r`\frac12mv_2^2-\frac12mv_1^2=\int_{\boldsymbol r_1}^{\boldsymbol r_2}\boldsymbol F\cdot d\boldsymbol r`, vars: [[r`v_1,\ v_2`, '始点・終点での速さ'], [r`\boldsymbol F`, '質点に働く合力']], condition: '積分は実際の経路に沿う。保存力でなくても成り立つ。' },
    { name: '保存力とポテンシャル', tex: r`\boldsymbol F=-\nabla U,\qquad \frac12mv^2+U(\boldsymbol r)=E`, vars: [['U', '位置エネルギー'], ['E', '力学的エネルギー（一定）']], condition: r`保存力のみが仕事をし、$U$ が時間によらない。単連結領域では $\nabla\times\boldsymbol F=\boldsymbol 0$ が保存力の条件。` },
    { name: '運動量と力積', tex: r`\boldsymbol p(t_2)-\boldsymbol p(t_1)=\int_{t_1}^{t_2}\boldsymbol F\,dt`, vars: [[r`\boldsymbol p=m\boldsymbol v`, '運動量'], [r`\boldsymbol F`, '合力']], condition: '外力の合計が 0 の質点系では、全運動量が保存する。' },
    { name: '角運動量と力のモーメント', tex: r`\frac{d\boldsymbol L}{dt}=\boldsymbol N,\qquad \boldsymbol L=\boldsymbol r\times\boldsymbol p,\quad \boldsymbol N=\boldsymbol r\times\boldsymbol F`, vars: [[r`\boldsymbol L`, '角運動量'], [r`\boldsymbol N`, '力のモーメント']], condition: r`慣性系の固定点まわり（または重心まわり）。$\boldsymbol N=\boldsymbol 0$ なら $\boldsymbol L$ は保存。` },
  ] },
  { unit: '振動', formulas: [
    { name: '単振動', tex: r`m\ddot x=-kx\ \Rightarrow\ x=A\cos(\omega_0t+\phi),\quad \omega_0=\sqrt{\frac km}`, vars: [['k', 'ばね定数'], ['A', '振幅'], [r`\phi`, '初期位相'], [r`\omega_0`, '固有角振動数']], condition: r`$x$ はつり合い位置からの変位。摩擦・抵抗なし。` },
    { name: '減衰振動', tex: r`\ddot x+2\gamma\dot x+\omega_0^2x=0\ \Rightarrow\ x=Ae^{-\gamma t}\cos\!\left(\sqrt{\omega_0^2-\gamma^2}\,t+\phi\right)`, vars: [[r`\gamma`, r`減衰率（抵抗力 $2m\gamma\dot x$）`], [r`\omega_0`, '固有角振動数']], condition: r`右の解は $\gamma<\omega_0$ の場合。$\gamma=\omega_0$ は臨界減衰、$\gamma>\omega_0$ は過減衰。` },
    { name: '強制振動の振幅', tex: r`A(\omega)=\frac{f_0}{\sqrt{(\omega_0^2-\omega^2)^2+4\gamma^2\omega^2}}`, vars: [[r`f_0`, '単位質量あたりの外力の振幅'], [r`\omega`, '外力の角振動数']], condition: r`$\ddot x+2\gamma\dot x+\omega_0^2x=f_0\cos\omega t$ の定常解。$\gamma<\omega_0/\sqrt2$ のとき $\omega=\sqrt{\omega_0^2-2\gamma^2}$ で最大。` },
  ] },
  { unit: '中心力と非慣性系', formulas: [
    { name: '有効ポテンシャル', tex: r`E=\frac12m\dot r^2+U_{\rm eff}(r),\quad U_{\rm eff}=U(r)+\frac{L^2}{2mr^2}`, vars: [['L', '角運動量の大きさ（一定）'], ['U(r)', '中心力のポテンシャル']], condition: r`中心力 $\boldsymbol F=f(r)\boldsymbol e_r$ のもとでの運動。` },
    { name: '万有引力による軌道', tex: r`r=\frac{l}{1+e\cos\theta},\quad l=\frac{L^2}{GMm^2},\quad e=\sqrt{1+\frac{2EL^2}{G^2M^2m^3}}`, vars: [['l', '半直弦'], ['e', '離心率'], ['M', '中心天体の質量'], ['m', '質点の質量']], condition: r`$U=-GMm/r$ で $M\gg m$。$0\le e<1$ は楕円、$e=1$ は放物線、$e>1$ は双曲線。` },
    { name: 'ケプラーの第3法則', tex: r`T^2=\frac{4\pi^2}{GM}a^3`, vars: [['T', '公転周期'], ['a', '軌道長半径']], condition: r`楕円軌道で $M\gg m$。一般には $M$ を $M+m$ に置き換える。` },
    { name: '回転座標系の運動方程式', tex: r`m\boldsymbol a'=\boldsymbol F-2m\boldsymbol\omega\times\boldsymbol v'-m\boldsymbol\omega\times(\boldsymbol\omega\times\boldsymbol r')-m\dot{\boldsymbol\omega}\times\boldsymbol r'`, vars: [[r`\boldsymbol\omega`, '座標系の角速度'], [r`\boldsymbol r',\boldsymbol v',\boldsymbol a'`, '回転系で見た位置・速度・加速度']], condition: '原点は慣性系に固定。右辺第2項がコリオリ力、第3項が遠心力。' },
  ] },
  { unit: '剛体', formulas: [
    { name: '固定軸まわりの回転', tex: r`I\frac{d\omega}{dt}=N,\qquad K=\frac12I\omega^2,\qquad I=\int r_\perp^2\,dm`, vars: [['I', '慣性モーメント'], ['N', '軸まわりの力のモーメント'], [r`r_\perp`, '軸からの距離']], condition: '軸が慣性系に固定された剛体。' },
    { name: '平行軸の定理', tex: r`I=I_G+Mh^2`, vars: [[r`I_G`, '重心を通る軸まわりの慣性モーメント'], ['h', '2軸の距離'], ['M', '全質量']], condition: '2つの軸は平行で、一方が必ず重心を通る。' },
    { name: '代表的な慣性モーメント', tex: r`\begin{aligned}\text{細い棒（長さ }\ell\text{）}&:\tfrac1{12}M\ell^2\\ \text{円板・円柱}&:\tfrac12MR^2\\ \text{一様な球}&:\tfrac25MR^2\\ \text{薄い球殻}&:\tfrac23MR^2\end{aligned}`, vars: [['M', '質量'], ['R', '半径']], condition: '密度一様、軸は重心を通る。棒は棒に垂直な軸、円板・円柱は中心軸。' },
    { name: '平面運動のエネルギー', tex: r`K=\frac12Mv_G^2+\frac12I_G\omega^2`, vars: [[r`v_G`, '重心の速さ'], [r`\omega`, '重心まわりの角速度']], condition: r`回転軸の向きが変わらない運動。滑らずに転がるときは $v_G=R\omega$。` },
  ] },
  { unit: '解析力学', formulas: [
    { name: 'ラグランジュ方程式', tex: r`\frac{d}{dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=0,\qquad L=T-U`, vars: [[r`q_i`, '一般化座標'], ['T', '運動エネルギー'], ['U', 'ポテンシャル']], condition: '拘束がホロノームで滑らか、力がポテンシャルから導かれる場合。' },
    { name: '正準方程式', tex: r`\dot q_i=\frac{\partial H}{\partial p_i},\quad \dot p_i=-\frac{\partial H}{\partial q_i},\qquad H=\sum_ip_i\dot q_i-L`, vars: [[r`p_i=\partial L/\partial\dot q_i`, '一般化運動量'], ['H', 'ハミルトニアン']], condition: r`$H$ は $q,p,t$ の関数として表す。$H$ が $t$ を陽に含まなければ保存する。` },
  ] },
];
export default units;
