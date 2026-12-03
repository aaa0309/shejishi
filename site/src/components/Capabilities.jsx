import { capabilities } from "../data";
import SectionHead from "./SectionHead";

export default function Capabilities() {
  return (
    <section id="capabilities" className="section caps">
      <div className="shell">
        <SectionHead
          index="03"
          label="CAPABILITIES"
          en="CAPABILITIES"
          title={
            <>
              把信息，
              <br />
              变成可读的秩序。
            </>
          }
          aside="不止交付一张图，而是让内容从文件走到印刷与现场。"
        />

        <div className="caps__grid">
          {capabilities.map((cap, i) => (
            <article className="cap" key={cap.index}>
              <div className="cap__top">
                <span className="cap__index">{cap.index}</span>
                <span className="cap__plus" aria-hidden="true">
                  +
                </span>
              </div>
              <h3 className="cap__title">{cap.title}</h3>
              <p className="cap__desc">{cap.desc}</p>
              <ul className="cap__tags">
                {cap.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
