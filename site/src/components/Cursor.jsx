import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    document.body.classList.add("cursor-ready");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf = 0;
    let visible = false;

    const move = (event) => {
      mx = event.clientX;
      my = event.clientY;
      if (!visible) {
        visible = true;
        rx = mx;
        ry = my;
        document.body.classList.add("cursor-visible");
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      }
    };

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };

    const over = (event) => {
      const target = event.target.closest("a, button, [data-cursor]");
      if (!target) return;
      document.body.classList.add("cursor-active");
    };

    const out = (event) => {
      const next = event.relatedTarget;
      if (
        next &&
        next.closest &&
        next.closest("a, button, [data-cursor]")
      ) {
        return;
      }
      document.body.classList.remove("cursor-active");
    };

    const leave = () => {
      document.body.classList.remove("cursor-visible");
    };
    const enter = () => {
      document.body.classList.add("cursor-visible");
    };

    document.body.classList.add("cursor-ready");
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
      cancelAnimationFrame(raf);
      document.body.classList.remove("cursor-ready", "cursor-visible", "cursor-active");
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
