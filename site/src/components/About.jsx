import { useState } from "react";
import { profile, roles, stats } from "../data";
import { useCountUp } from "../hooks";
import BorderGlow from "./BorderGlow";
import SectionHead from "./SectionHead";

function Stat({ value, suffix, label }) {
  const { ref, value: current } = useCountUp(value);
  const display =
    current >= 1000 ? current.toLocaleString("en-US") : String(current).padStart(2, "0");
  return (
    <div className="stat" ref={ref}>
      <div className="stat__value">
        {display}
        <span className="stat__suffix">{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}

function CopyRow({ label, value, href, copied, onCopy }) {
  return (
    <div className="crow">
      <span className="crow__label">{label}</span>
      {href ? (
        <a className="crow__value" href={href}>
          {value}
        </a>
      ) : (
        <span className="crow__value">{value}</span>
      )}
      <button
        type="button"
        className={`crow__copy${copied ? " is-copied" : ""}`}
        onClick={onCopy}
        aria-label={`复制${label}`}
      >
        {copied ? "已复制" : "复制"}
      </button>
    </div>
  );
}

export default function About() {
  const [copied, setCopied] = useState("");

  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(key);
    window.setTimeout(() => setCopied(""), 1600);
  };

  return (
    <section id="about" className="section about">
      <div className="shell">
        <SectionHead
          index="01"
          label="PROFILE"
          en="PROFILE"
          title="关于我"
          aside="三年企业视觉经验，服务电力能源与科技制造。"
        />

        <div className="about__grid">
          <figure className="portrait">
            <div className="portrait__frame">
              <img
                src="/media/portrait-original.png"
                alt="陈中梁的棚拍肖像"
                loading="lazy"
                decoding="async"
              />
              <span className="portrait__corner portrait__corner--tl" aria-hidden="true" />
              <span className="portrait__corner portrait__corner--br" aria-hidden="true" />
              <span className="portrait__badge">PORTRAIT / 01</span>
            </div>
            <figcaption>
              <span>陈中梁 · CHEN ZHONGLIANG</span>
              <span>2026, 中国-湖北</span>
            </figcaption>
          </figure>

          <div className="about__body">
            <h3 className="about__hi">个人介绍——视觉设计师</h3>
            <p className="about__text">{profile.intro}</p>
            <p className="about__text">{profile.intro2}</p>

            <div className="crows">
              <CopyRow
                label="EMAIL"
                value={profile.email}
                href={`mailto:${profile.email}`}
                copied={copied === "email"}
                onCopy={() => copy("email", profile.email)}
              />
              <CopyRow
                label="WECHAT"
                value={profile.wechat}
                copied={copied === "wechat"}
                onCopy={() => copy("wechat", profile.wechat)}
              />
              <CopyRow
                label="PHONE"
                value={profile.phone}
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                copied={copied === "phone"}
                onCopy={() => copy("phone", profile.phone)}
              />
            </div>

            <ol className="timeline" aria-label="工作与教育经历">
              {roles.map((role) => (
                <li key={role.period} className="timeline__item">
                  <BorderGlow
                    className="timeline-card"
                    backgroundColor="#0a0a0c"
                    borderRadius={18}
                    glowRadius={30}
                    glowIntensity={1.15}
                    edgeSensitivity={12}
                    coneSpread={22}
                    fillOpacity={0.32}
                    glowColor="12 88 58"
                    colors={["#ff3b16", "#ff7a45", "#e8401f"]}
                  >
                    <span className="timeline__period">{role.period}</span>
                    <span className="timeline__title">{role.title}</span>
                    <span className="timeline__meta">{role.meta}</span>
                  </BorderGlow>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="stats">
          {stats.map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
