import { profile } from "../data";
import { useClock } from "../hooks";

export default function Contact() {
  const clock = useClock();

  return (
    <section id="contact" className="contact">
      <div className="contact__glow" aria-hidden="true" />

      <div className="shell contact__inner">
        <div className="contact__top">
          <span className="contact__label">
            <i>04</i> CONTACT
          </span>
          <span className="mono">中国-湖北 / 30.59°N 114.30°E</span>
        </div>

        <div className="contact__center">
          <div className="contact__main">
            <p className="eyebrow">
              <span aria-hidden="true">—</span> LET&apos;S MAKE SOMETHING CLEAR
            </p>
            <h2 className="contact__title">
              一起聊聊<i className="contact__dot" aria-hidden="true" />
            </h2>
            <p className="contact__lede">
              如果你正在准备一本画册、一套产品物料，或一场需要被看见的活动，欢迎写信给我。
              <br />
              我通常会在 24 小时内回复。
            </p>
            <a className="contact__mail" href={`mailto:${profile.email}`}>
              <span>{profile.email}</span>
              <i aria-hidden="true">↗</i>
            </a>
          </div>

          <aside className="contact__side">
            <span className="contact__status">
              <i aria-hidden="true" /> 2026 · 可接新项目
            </span>
            <dl className="contact__facts">
              <div>
                <dt>BASED IN</dt>
                <dd>中国-湖北</dd>
              </div>
              <div>
                <dt>RESPONSE</dt>
                <dd>24 小时内</dd>
              </div>
              <div>
                <dt>FOCUS</dt>
                <dd>企业画册 / 品牌视觉 / 活动物料</dd>
              </div>
            </dl>
            <p className="contact__side-note">
              如果只需要一次短咨询，也可以在邮件里直接说明。
            </p>
          </aside>
        </div>

        <div className="contact__bottom">
          <div className="contact__col">
            <span className="label">WECHAT</span>
            <span>{profile.wechat}</span>
          </div>
          <div className="contact__col">
            <span className="label">PHONE</span>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
          </div>
          <div className="contact__col">
            <span className="label">EMAIL</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
          <div className="contact__col contact__col--time">
            <span className="label">LOCAL TIME</span>
            <span className="mono">{clock || "--:--:--"} CST</span>
          </div>
        </div>

        <footer className="foot">
          <span>© 2026 陈中梁 CHEN ZHONGLIANG. 保留所有权利。</span>
          <span className="foot__mid">DESIGNED &amp; BUILT WITH REACT + VITE</span>
          <a href="#top">
            回到顶部 <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </section>
  );
}
