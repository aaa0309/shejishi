import { useEffect, useRef, useState } from "react";
import { useClock } from "../hooks";

const TAGS = ["企业画册", "品牌视觉", "产品手册", "活动物料"];

export default function Hero() {
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const time = useClock();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData;
    if (reduce || saveData) return;

    let idleId;
    // Let the poster, typography and opening animation paint before competing for bandwidth.
    const timer = window.setTimeout(() => {
      const start = () => setVideoReady(true);
      idleId = window.requestIdleCallback
        ? window.requestIdleCallback(start, { timeout: 1200 })
        : window.setTimeout(start, 200);
    }, 1200);

    return () => {
      window.clearTimeout(timer);
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoReady) return;
    video.load();
    video.play().catch(() => {});
  }, [videoReady]);

  return (
    <section className="hero" id="top">
      <div className="hero__media" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero__video"
          src={videoReady ? "/media/hero.mp4" : undefined}
          poster="/media/hero-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
        />
        <div className="hero__scrim" />
      </div>

      <div className="hero__inner shell">
        <div className="hero__masthead">
          <div className="hero__name-wrap">
            <h1 className="hero__name" aria-label="陈中梁，平面设计师">
              <span>CHEN</span>
              <span>ZHONGLIANG</span>
            </h1>
          </div>

          <div className="hero__masthead-meta">
            <span>[ 陈中梁 / 平面设计师 ]</span>
            <span>[ PORTFOLIO 2026 — HUBEI, CHINA ]</span>
          </div>
        </div>

        <div className="hero__stage">
          <div className="hero__statement">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-mark" aria-hidden="true" />
              GRAPHIC DESIGNER
              <span aria-hidden="true">—</span>
              BRAND VISUAL
              <span aria-hidden="true">—</span>
              EDITORIAL
            </p>

            <h2 className="hero__phrase">
              <span className="hero__line hero__line--serif">
                <span style={{ animationDelay: "0.18s" }}>把复杂，</span>
              </span>
              <span className="hero__line">
                <span style={{ animationDelay: "0.32s" }}>
                  讲清楚<i className="hero__dot" aria-hidden="true" />
                </span>
              </span>
            </h2>

            <p className="hero__lede">
              企业画册、产品手册与品牌物料。
              <br />
              让技术信息被读懂，让设计落地到印刷。
            </p>
          </div>

          <div className="hero__meta">
            <div className="hero__meta-row">
              <span className="mono label">BASED IN</span>
              <span>中国-湖北</span>
            </div>
            <div className="hero__meta-row">
              <span className="mono label">LOCAL TIME</span>
              <span>{time} CST</span>
            </div>
            <div className="hero__meta-row">
              <span className="mono label">STATUS</span>
              <span className="hero__status">
                <i aria-hidden="true" />
                可接 2026 年新项目
              </span>
            </div>
          </div>
        </div>

        <div className="hero__foot">
          <ul className="hero__tags" aria-label="服务范围">
            {TAGS.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          <a className="hero__scroll" href="#about" aria-label="向下滚动到关于我">
            <span>SCROLL</span>
            <i aria-hidden="true" />
          </a>

          <p className="hero__foot-note">SELECTED WORK / 2023 — 2026</p>
        </div>
      </div>
    </section>
  );
}
