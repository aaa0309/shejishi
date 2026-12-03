import { useEffect, useState } from "react";
import { nav, profile } from "../data";
import { useActiveSection } from "../hooks";

const SECTION_IDS = nav.map((item) => item.id);

export default function Header() {
  const active = useActiveSection(SECTION_IDS);
  const [docked, setDocked] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setDocked(!entry.isIntersecting),
      { rootMargin: "-92px 0px 0px 0px", threshold: 0 },
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`site-head${docked ? " is-docked" : ""}`}>
      <div className="site-head__inner shell">
        <a className="brand" href="#top" aria-label="陈中梁，回到首页">
          <span className="brand__mark" aria-hidden="true">
            CZ
          </span>
          <span className="brand__text">
            <strong>{profile.name}</strong>
            <small>GRAPHIC DESIGNER</small>
          </span>
        </a>

        <nav className="nav" aria-label="主导航">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav__link${active === item.id ? " is-active" : ""}`}
            >
              <span className="nav__index">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="contact-btn" href="#contact">
          <span className="contact-btn__dot" aria-hidden="true" />
          联系我
          <span className="contact-btn__arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </header>
  );
}
