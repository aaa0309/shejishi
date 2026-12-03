export default function Marquee() {
  const items = ["企业画册", "品牌视觉", "产品手册", "活动物料", "社媒内容", "印刷落地"];
  const row = (
    <span className="marquee__row" aria-hidden="true">
      {items.map((item) => (
        <span className="marquee__item" key={item}>
          {item}
          <i />
        </span>
      ))}
    </span>
  );

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}
        {row}
      </div>
    </div>
  );
}
