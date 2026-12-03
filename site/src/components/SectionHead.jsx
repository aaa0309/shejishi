export default function SectionHead({ index, label, title, en, aside }) {
  return (
    <header className="shead">
      <div className="shead__label">
        <span className="shead__index">{index}</span>
        <span className="shead__name">{label}</span>
      </div>
      <div className="shead__main">
        {en ? (
          <span className="shead__en" aria-hidden="true">
            {en}
          </span>
        ) : null}
        <h2 className="shead__title">{title}</h2>
      </div>
      {aside ? <p className="shead__aside">{aside}</p> : null}
    </header>
  );
}
