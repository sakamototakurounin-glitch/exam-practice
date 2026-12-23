const LAND = ['house', 'fir', 'fir', 'fir', 'tree', 'snowman', 'gift', 'bear', 'deer', 'penguin', 'santa'];

/** クリスマスの背景。ほかのデザインでは CSS で隠れ、画像も読み込まれない */
export const ChristmasScene = () => (
  <div className="xmas" aria-hidden="true">
    <i className="moon" /><i className="snow s1" /><i className="snow s2" /><i className="snow s3" />
    <div className="land">{LAND.map((name, i) => <i key={i} className={name} />)}</div>
  </div>
);
