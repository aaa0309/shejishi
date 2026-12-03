import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function ProjectModal({ project, total, onClose, onPrev, onNext }) {
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  const panelRef = useRef(null);
  const open = Boolean(project);
  const [pageIndex, setPageIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  const pages = project?.gallery?.length ? project.gallery : project ? [project.image] : [];
  const pageCount = pages.length;
  const hasGallery = pageCount > 1;
  const currentPage = pages[pageIndex] || project?.image;

  const stepPage = (delta) =>
    setPageIndex((current) => Math.min(Math.max(current + delta, 0), pageCount - 1));

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") {
        if (zoomed) setZoomed(false);
        else onClose();
      }
      if (event.key === "ArrowRight") {
        if (hasGallery) stepPage(1);
        else onNext();
      }
      if (event.key === "ArrowLeft") {
        if (hasGallery) stepPage(-1);
        else onPrev();
      }

      if (event.key === "Tab") {
        const nodes = panelRef.current?.querySelectorAll(
          'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes?.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
      if (opener instanceof HTMLElement && document.contains(opener)) opener.focus();
    };
  }, [open, onClose, onPrev, onNext, zoomed, hasGallery, pageCount]);

  useEffect(() => {
    if (!open) return;
    setPageIndex(0);
    setZoomed(false);
    bodyRef.current?.scrollTo({ top: 0 });
  }, [open, project?.id]);

  useEffect(() => {
    if (!open || !hasGallery) return;
    [pageIndex - 1, pageIndex + 1].forEach((i) => {
      const src = pages[(i + pageCount) % pageCount];
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [open, hasGallery, pageIndex, pageCount, pages]);

  if (!project) return null;

  return createPortal(
    <>
      <div
        className="pmodal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pmodal-title"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div
          className={`pmodal__panel${hasGallery ? " pmodal__panel--gallery" : ""}`}
          ref={panelRef}
          onMouseDown={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            className="pmodal__close"
            onClick={onClose}
            ref={closeRef}
            aria-label="关闭案例"
          >
            关闭 <span aria-hidden="true">✕</span>
          </button>

          <figure className="pmodal__figure">
            <div className="pmodal__stage">
              <img
                key={currentPage}
                className="pmodal__page"
                src={currentPage}
                alt={project.alt}
                decoding="async"
                onClick={() => setZoomed(true)}
              />
              {hasGallery && (
                <>
                  <button
                    type="button"
                    className="pmodal__pagebtn pmodal__pagebtn--prev"
                    onClick={() => stepPage(-1)}
                    disabled={pageIndex === 0}
                    aria-label="上一页"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="pmodal__pagebtn pmodal__pagebtn--next"
                    onClick={() => stepPage(1)}
                    disabled={pageIndex === pageCount - 1}
                    aria-label="下一页"
                  >
                    →
                  </button>
                  <button
                    type="button"
                    className="pmodal__expand"
                    onClick={() => setZoomed(true)}
                  >
                    放大查看 ↗
                  </button>
                </>
              )}
            </div>
            <figcaption>
              <span>
                CASE {project.index} / {project.year}
              </span>
              <span>
                {hasGallery
                  ? `PAGE ${String(pageIndex + 1).padStart(2, "0")} / ${String(pageCount).padStart(2, "0")}`
                  : project.tags.join(" · ")}
              </span>
            </figcaption>
          </figure>

        <div className="pmodal__body" ref={bodyRef}>
          <span className="pmodal__index">
            {project.index} / {String(total).padStart(2, "0")}
          </span>
          <h2 className="pmodal__title" id="pmodal-title">
            {project.title}
          </h2>
          <p className="pmodal__cn">{project.cn}</p>

          <dl className="pmodal__meta">
            <div>
              <dt>YEAR</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>ROLE</dt>
              <dd>{project.role}</dd>
            </div>
          </dl>

          <p className="pmodal__summary">{project.summary}</p>

          <ul className="pmodal__deliverables">
            {project.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="pmodal__note">
            {hasGallery
              ? "← → 翻页，点击画面可放大查看。"
              : project.pending
                ? "这一组方向的完整案例图正在整理，后续会替换为真实项目画面。"
                : "完整案例与过程稿，可在面谈时查看。"}
          </p>

          <div className="pmodal__nav">
            {hasGallery ? (
              <>
                <button
                  type="button"
                  onClick={() => stepPage(-1)}
                  disabled={pageIndex === 0}
                >
                  <span aria-hidden="true">←</span> 上一页
                </button>
                <span className="pmodal__pageno">
                  {String(pageIndex + 1).padStart(2, "0")} /{" "}
                  {String(pageCount).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => stepPage(1)}
                  disabled={pageIndex === pageCount - 1}
                >
                  下一页 <span aria-hidden="true">→</span>
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={onPrev}>
                  <span aria-hidden="true">←</span> 上一个
                </button>
                <button type="button" onClick={onNext}>
                  下一个 <span aria-hidden="true">→</span>
                </button>
              </>
            )}
          </div>
        </div>
        </div>
      </div>
      {zoomed && (
        <div
          className="pmodal__zoom"
          role="dialog"
          aria-modal="true"
          aria-label="放大查看画册内页"
          onClick={() => setZoomed(false)}
        >
          <img
            src={currentPage}
            alt={project.alt}
            decoding="async"
            onClick={(event) => event.stopPropagation()}
          />
          <button
            type="button"
            className="pmodal__zoom-close"
            onClick={(event) => {
              event.stopPropagation();
              setZoomed(false);
            }}
          >
            关闭预览 <span aria-hidden="true">✕</span>
          </button>
          <span className="pmodal__zoom-hint">
            点击背景或按 Esc 关闭 · ← → 翻页
          </span>
        </div>
      )}
    </>,
    document.body,
  );
}
