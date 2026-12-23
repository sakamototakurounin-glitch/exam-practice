import type { FormulaUnit } from '../types';
const r = String.raw;

const units: FormulaUnit[] = [
  { unit: '運動の記述と運動方程式', formulas: [
    { name: '運動方程式（第2法則）', tex: r`m\frac{d^2\boldsymbol r}{dt^2}=\boldsymbol F`, vars: [['m', '質量'], [r`\boldsymbol r`, '位置'], [r`\boldsymbol F`, '質点に働く力の合計']], condition: '慣性系で、質量が一定の質点。' },
    { name: '極座標での速度・加速度', tex: r`\begin{aligned}\boldsymbol v&=\dot r\,\boldsymbol e_r+r\dot\theta\,\boldsymbol e_\theta\\ \boldsymbol a&=(\ddot r-r\dot\theta^2)\,\boldsymbol e_r+(r\ddot\theta+2\dot r\dot\theta)\,\boldsymbol e_\theta\end{aligned}`, vars: [[r`r,\ \theta`, '平面極座標'], [r`\boldsymbol e_r,\ \boldsymbol e_\theta`, '動径・方位方向の単位ベクトル']], condition: r`平面運動。$r>0$ で定義。` },
  ] },
  { unit: 'エネルギー・運動量・角運動量', formulas: [
    { name: '力学的エネルギーの保存', tex: r`\frac12mv^2+U(\boldsymbol r)=E`, vars: [['U', '位置エネルギー'], ['E', '力学的エネルギー（一定）']], condition: r`保存力のみが仕事をし、$U$ が時間によらない。` },
    { name: '運動量と力積', tex: r`\boldsymbol p(t_2)-\boldsymbol p(t_1)=\int_{t_1}^{t_2}\boldsymbol F\,dt`, vars: [[r`\boldsymbol p=m\boldsymbol v`, '運動量'], [r`\boldsymbol F`, '合力']], condition: '外力の合計が 0 の質点系では、全運動量が保存する。' },
    { name: '質量が変わる物体', tex: r`\frac{d}{dt}(Mv)=F`, vars: [['M', '動いている部分の質量'], ['F', '外力']], condition: '静止している物質を取り込みながら動く場合（水滴、床から持ち上げるロープなど）。' },
    { name: '角運動量と力のモーメント', tex: r`\frac{d\boldsymbol L}{dt}=\boldsymbol N,\qquad \boldsymbol L=\boldsymbol r\times\boldsymbol p,\quad \boldsymbol N=\boldsymbol r\times\boldsymbol F`, vars: [[r`\boldsymbol L`, '角運動量'], [r`\boldsymbol N`, '力のモーメント']], condition: r`慣性系の固定点まわり（または重心まわり）。$\boldsymbol N=\boldsymbol 0$ なら $\boldsymbol L$ は保存。` },
  ] },
  { unit: '質点系・衝突', source: { label: '元の資料', file: 'classical-mechanics/cm1-exercises.pdf', page: 10 }, formulas: [
    { name: '重心と重心の運動方程式', tex: r`\boldsymbol r_G=\frac1M\sum_jm_j\boldsymbol r_j,\qquad M\ddot{\boldsymbol r}_G=\sum_j\boldsymbol F_j`, vars: [[r`M=\sum_jm_j`, '全質量'], [r`\boldsymbol F_j`, '質点に働く外力']], condition: '内力が作用・反作用の法則に従い、各質点の質量が一定。外力の和が 0 なら重心は等速度運動をする。' },
    { name: '二体問題と換算質量', tex: r`\mu\ddot{\boldsymbol r}=\boldsymbol F,\quad\mu=\frac{m_1m_2}{m_1+m_2},\quad K=\frac12M\dot{\boldsymbol r}_G^2+\frac12\mu\dot{\boldsymbol r}^2`, vars: [[r`\boldsymbol r=\boldsymbol r_2-\boldsymbol r_1`, '相対位置'], [r`\mu`, '換算質量'], [r`\boldsymbol F`, '質点1が質点2に及ぼす力']], condition: '相対運動の式は、外力が働かない2質点の場合。' },
    { name: '運動エネルギー・角運動量の分解', tex: r`K=\frac12Mv_G^2+\frac12\sum_jm_j|\dot{\boldsymbol r}_j'|^2,\qquad\boldsymbol L=\boldsymbol r_G\times\boldsymbol P+\sum_j\boldsymbol r_j'\times\boldsymbol p_j'`, vars: [[r`\boldsymbol r_j'`, '重心から見た位置'], [r`\boldsymbol p_j'=m_j\dot{\boldsymbol r}_j'`, '重心系での運動量'], [r`\boldsymbol P`, '全運動量']], condition: '重心系の軸は慣性系の軸と平行。' },
    { name: 'ロケットの速度', tex: r`v=u\ln\frac{m_0}m`, vars: [['u', 'ロケットに対するガスの噴射速さ（一定）'], [r`m_0,\ m`, '初めと現在の質量']], condition: r`外力なし、$v(0)=0$。鉛直上向きに飛び重力が働く場合は、右辺に $-gt$ が加わる。` },
    { name: '一直線上の弾性衝突', tex: r`v_1'=\frac{(m_1-m_2)v_1+2m_2v_2}{m_1+m_2},\qquad v_2'=\frac{2m_1v_1+(m_2-m_1)v_2}{m_1+m_2}`, vars: [[r`v_1,\ v_2`, '衝突前の速度'], [r`v_1',\ v_2'`, '衝突後の速度']], condition: '運動量と運動エネルギーがともに保存する1次元の衝突。重心系では、各質点の速度の向きだけが反転する。' },
    { name: '散乱角の変換', tex: r`\tan\Phi=\frac{\sin\phi}{\cos\phi+m_2/m_1}`, vars: [[r`\phi`, '入射粒子の重心系での散乱角'], [r`\Phi`, '入射粒子の実験室系での散乱角'], [r`m_1,\ m_2`, '標的粒子・入射粒子の質量']], condition: r`静止した標的への弾性衝突。$m_1=m_2$ なら $\Phi=\phi/2$。` },
  ] },
  { unit: '振動', formulas: [
    { name: '単振動', tex: r`m\ddot x=-kx\ \Rightarrow\ x=A\cos(\omega_0t+\phi),\quad \omega_0=\sqrt{\frac km}`, vars: [['k', 'ばね定数'], ['A', '振幅'], [r`\phi`, '初期位相'], [r`\omega_0`, '固有角振動数']], condition: r`$x$ はつり合い位置からの変位。摩擦・抵抗なし。` },
  ] },
  { unit: '連成振動', source: { label: '元の資料', file: 'classical-mechanics/cm1-exercises.pdf', page: 14 }, formulas: [
    { name: '2質点の連成振動', tex: r`\omega_1=\sqrt{\frac km}\ (x_1=x_2),\qquad\omega_2=\sqrt{\frac{3k}m}\ (x_1=-x_2)`, vars: [['k', '3本のばねのばね定数'], [r`x_1,\ x_2`, 'つり合い位置からの変位']], condition: '質量が等しい2質点を、壁・質点・質点・壁の順に同じばね3本でつないだ場合。' },
    { name: '基準振動の求め方', tex: r`\ddot{\boldsymbol X}=-\omega_0^2A\boldsymbol X\ \Rightarrow\ \det(A-\lambda I)=0,\quad\omega_j=\omega_0\sqrt{\lambda_j}`, vars: [[r`\boldsymbol X`, '変位を並べたベクトル'], ['A', '係数行列'], [r`\lambda_j`, r`$A$ の固有値`], [r`\omega_0=\sqrt{k/m}`, '基準の角振動数']], condition: r`質量がすべて等しく、$A$ が対称な場合。固有ベクトルが各質点の振幅の比になる。` },
  ] },
  { unit: '中心力と非慣性系', formulas: [
    { name: '有効ポテンシャル', tex: r`E=\frac12m\dot r^2+U_{\rm eff}(r),\quad U_{\rm eff}=U(r)+\frac{L^2}{2mr^2}`, vars: [['L', '角運動量の大きさ（一定）'], ['U(r)', '中心力のポテンシャル']], condition: r`中心力 $\boldsymbol F=f(r)\boldsymbol e_r$ のもとでの運動。` },
    { name: '加速する座標系での見かけの力', tex: r`m\boldsymbol a'=\boldsymbol F-m\boldsymbol a_0`, vars: [[r`\boldsymbol a_0`, '座標系の原点の加速度'], [r`\boldsymbol a'`, 'その座標系で見た加速度']], condition: '座標軸が慣性系と平行なまま動く場合（エレベーター、台車など）。' },
    { name: '回転座標系での時間微分', tex: r`\frac{d\boldsymbol A}{dt}=\frac{d^*\boldsymbol A}{dt}+\boldsymbol\omega\times\boldsymbol A`, vars: [['d^*/dt', '回転系で見た時間微分'], [r`\boldsymbol\omega`, '座標系の角速度']], condition: r`任意のベクトル $\boldsymbol A$ で成り立つ。` },
    { name: '回転座標系の運動方程式', tex: r`m\boldsymbol a'=\boldsymbol F-2m\boldsymbol\omega\times\boldsymbol v'-m\boldsymbol\omega\times(\boldsymbol\omega\times\boldsymbol r')-m\dot{\boldsymbol\omega}\times\boldsymbol r'`, vars: [[r`\boldsymbol\omega`, '座標系の角速度'], [r`\boldsymbol r',\boldsymbol v',\boldsymbol a'`, '回転系で見た位置・速度・加速度']], condition: r`原点は慣性系に固定（原点も加速するときは $-m\ddot{\boldsymbol r}_0$ が加わる）。右辺第2項がコリオリ力、第3項が遠心力。` },
  ] },
  { unit: '地球の自転の影響', source: { label: '元の資料', file: 'classical-mechanics/cm1-exercises.pdf', page: 21 }, formulas: [
    { name: '地表の局所座標での運動方程式', tex: r`\begin{aligned}m\ddot x&=X+2m\omega\sin\lambda\,\dot y\\m\ddot y&=Y-2m\omega(\sin\lambda\,\dot x+\cos\lambda\,\dot z)\\m\ddot z&=Z-mg+2m\omega\cos\lambda\,\dot y\end{aligned}`, vars: [[r`x,\ y,\ z`, '南・東・上向きの座標'], [r`\lambda`, '緯度'], [r`\omega`, '地球の自転角速度'], ['X,Y,Z', '重力以外の外力']], condition: r`遠心力は $g$ に含める。` },
    { name: '自由落下の東へのずれ', tex: r`y_f\simeq\frac{\omega g\cos\lambda}3\left(\frac{2h}g\right)^{3/2}`, vars: [['h', '落とす高さ'], [r`\lambda`, '緯度']], condition: r`静かに放し、空気抵抗を無視。$\omega$ の1次までの近似。` },
    { name: 'フーコーの振り子', tex: r`\dot\phi=-\omega\sin\lambda`, vars: [[r`\dot\phi`, '振動面が回る角速度（上から見て反時計回りが正）'], [r`\lambda`, '緯度']], condition: '微小振動。北半球では時計回りに回る。' },
  ] },
];
export default units;
