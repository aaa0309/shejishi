import { useCallback, useState } from "react";
import { projects, studies } from "../data";
import ProjectModal from "./ProjectModal";
import SectionHead from "./SectionHead";

export default function Work() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [studyIndex, setStudyIndex] = useState(null);
  const active = activeIndex === null ? null : projects[activeIndex];
  const study = studyIndex === null ? null : studies[studyIndex];

  const close = useCallback(() => setActiveIndex(null), []);
  const closeStudy = useCallback(() => setStudyIndex(null), []);
  const stepStudy = useCallback(
    (delta) =>
      setStudyIndex((current) =>
        current === null ? current : (current + delta + studies.length) % studies.length,
      ),
    [],
  );
  const step = useCallback(
    (delta) =>
      setActiveIndex((current) =>
        current === null ? current : (current + delta + projects.length) % projects.length,
      ),
    [],
  );
  const prev = useCallback(() => step(-1), [step]);
  const next = useCallback(() => step(1), [step]);

  return (
    <section id="work" className="section work">
      <div className="shell">
        <SectionHead
          index="02"
          label="SELECTED WORK"
          en="SELECTED WORK"
          title="精选项目"
          aside="2023 — 2026 / 两组企业案例与四个视觉方向。"
        />

        <div className="work__grid">
          {projects.map((project, i) => (
            <article className="project" key={project.id}>
              <button
                type="button"
                className="project__media"
                onClick={() => setActiveIndex(i)}
                aria-label={`查看 ${project.title} ${project.cn} 案例`}
              >
                <img src={project.image} alt={project.alt} loading="lazy" decoding="async" />
                <span className="project__shade" aria-hidden="true" />
                <span className="project__cta" aria-hidden="true">
                  查看案例 <i>↗</i>
                </span>
              </button>

              <div className="project__caption">
                <span className="project__no">{project.index}</span>
                <div className="project__names">
                  <h3>{project.title}</h3>
                  <span>{project.cn}</span>
                </div>
                <div className="project__meta">
                  <span>{project.tags.join(" · ")}</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </article>
          ))}

          <aside className="work__aside">
            <span className="work__aside-label">FIELD NOTE / 06</span>
            <p className="work__aside-quote serif">
              版式，
              <br />
              是信息的秩序。
            </p>
            <p className="work__aside-text">
              在企业画册里，设计的价值不是装饰，而是让复杂的内容在翻页之间被读懂。
            </p>
            <span className="work__aside-coord">30.59°N / 114.30°E</span>
          </aside>
        </div>

        <div className="work__more">
          <div className="work__more-head">
            <div>
              <span className="work__more-kicker">03 — 06 / MORE DISCIPLINES</span>
              <h3>更多视觉板块</h3>
            </div>
            <p>
              折页、海报与展架、Logo、电商详情页。四组方向均可点开，按页翻阅真实项目案例。
            </p>
          </div>

          <div className="work__more-grid">
            {studies.map((item, i) => (
              <article className="work-card" key={item.id}>
                <button
                  type="button"
                  className="work-card__media"
                  onClick={() => setStudyIndex(i)}
                  aria-label={`查看 ${item.title} 方向`}
                >
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
                  <span className="work-card__shade" aria-hidden="true" />
                  <span className="work-card__cta" aria-hidden="true">
                    查看方向 <i>↗</i>
                  </span>
                </button>

                <div className="work-card__caption">
                  <span className="work-card__no">{item.index}</span>
                  <div className="work-card__names">
                    <h4>{item.title}</h4>
                    <span>{item.cn}</span>
                  </div>
                  <div className="work-card__tags">{item.tags.join(" · ")}</div>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>

      <ProjectModal
        project={active}
        total={projects.length}
        onClose={close}
        onPrev={prev}
        onNext={next}
      />

      <ProjectModal
        project={study}
        total={projects.length + studies.length}
        onClose={closeStudy}
        onPrev={() => stepStudy(-1)}
        onNext={() => stepStudy(1)}
      />
    </section>
  );
}
