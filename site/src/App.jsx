import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Work from "./components/Work";
import Capabilities from "./components/Capabilities";
import Contact from "./components/Contact";
import Cursor from "./components/Cursor";
import Grainient from "./components/Grainient";
import { useMotion } from "./useMotion";

export default function App() {
  useMotion();

  return (
    <>
      <div className="opening" aria-hidden="true">
        <div className="opening__panel opening__panel--top" />
        <div className="opening__panel opening__panel--bottom" />
        <div className="opening__mark">
          <span className="opening__name">CHEN ZHONGLIANG</span>
          <span className="opening__meta">PORTFOLIO 2026 — HUBEI, CHINA</span>
          <span className="opening__rule" />
        </div>
      </div>
      <a className="skip" href="#about">
        跳到主要内容
      </a>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <Hero />
        <div className="ambient">
          <div className="ambient__bg" aria-hidden="true">
            <Grainient
              colors={["#060607", "#100609", "#240a07", "#47130a", "#6e1e0d"]}
              type="linear"
              angle={115}
              speed={0.28}
              flow={0.75}
              scale={1.25}
              softness={0.95}
              silk={0.3}
              grainAmount={0.06}
              grainSize={1.3}
              contrast={1.08}
              saturation={1}
              variation={0.6}
              stir={0.9}
              clickSwirl={false}
              intro
              dpr={1.1}
            />
          </div>
          <div className="ambient__scrim" aria-hidden="true" />
          <Marquee />
          <About />
        </div>
        <Work />
        <Capabilities />
        <Contact />
      </main>
    </>
  );
}
