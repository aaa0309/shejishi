import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const STATIC = new URLSearchParams(window.location.search).has("static");

export function useMotion() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const opening = document.querySelector(".opening");

    if (REDUCED || STATIC) {
      root.classList.add(REDUCED ? "motion-reduced" : "motion-static");
      if (opening) opening.remove();
      return;
    }

    root.classList.add("motion-ready");

    const isMobile = window.matchMedia("(max-width: 760px)").matches;
    const ctx = gsap.context(() => {
      gsap.ticker.lagSmoothing(500, 33);
      ScrollTrigger.config({ ignoreMobileResize: true });

      // ---------- opening curtain ----------
      if (opening) {
        opening.style.display = "block";
        const intro = gsap
          .timeline({
            defaults: { ease: "expo.out" },
            onComplete: () => {
              opening.style.display = "none";
            },
          })
          .from(".opening__name", {
            yPercent: 130,
            autoAlpha: 0,
            duration: 1.05,
          })
          .from(
            ".opening__rule",
            { scaleX: 0, duration: 1.05, ease: "power2.out" },
            0
          )
          .from(
            ".opening__meta",
            { yPercent: 130, autoAlpha: 0, duration: 0.9 },
            0.14
          )
          .to(
            ".opening__mark",
            { autoAlpha: 0, duration: 0.4, ease: "power2.inOut" },
            0.88
          )
          .to(
            ".opening__panel--top",
            { yPercent: -100, duration: 1.1, ease: "expo.inOut" },
            0.64
          )
          .to(
            ".opening__panel--bottom",
            { yPercent: 100, duration: 1.1, ease: "expo.inOut" },
            0.64
          );
        if (import.meta.env.DEV) window.__intro = intro;
      }

      // ---------- hero opening ----------
      gsap.set(".hero__video", { scale: 1.12, autoAlpha: 0.35 });
      gsap.set(".hero__name", {
        yPercent: 14,
        scaleX: 1.12,
        transformOrigin: "left bottom",
        clipPath: "inset(0% 0% 100% 0%)",
      });
      gsap.set(".hero__name span", { yPercent: 118 });
      gsap.set(".hero__masthead-meta span", { y: 16, autoAlpha: 0 });
      gsap.set(".hero__eyebrow", { y: 20, autoAlpha: 0 });
      gsap.set(".hero__line > span", { yPercent: 118 });
      gsap.set(".hero__lede", { y: 22, autoAlpha: 0 });
      gsap.set(".hero__meta", { y: 24, autoAlpha: 0 });
      gsap.set(".hero__foot", { y: 24, autoAlpha: 0 });
      gsap.set(".site-head", { y: -18, autoAlpha: 0 });

      const heroIntro = gsap
        .timeline({ delay: opening ? 1.02 : 0.2, defaults: { ease: "expo.out" } })
        .to(
          ".hero__video",
          { scale: 1, autoAlpha: 1, duration: 2.6, ease: "power2.out" },
          0
        )
        .to(
          ".hero__name",
          {
            clipPath: "inset(0% 0% 0% 0%)",
            yPercent: 0,
            scaleX: 1,
            duration: 2.1,
          },
          0.04
        )
        .to(
          ".hero__name span",
          { yPercent: 0, duration: 1.55, stagger: 0.1 },
          0.1
        )
        .to(
          ".hero__masthead-meta span",
          { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 },
          0.78
        )
        .to(".hero__eyebrow", { y: 0, autoAlpha: 1, duration: 1 }, 0.72)
        .to(
          ".hero__line > span",
          { yPercent: 0, duration: 1.25, stagger: 0.12 },
          0.86
        )
        .to(".hero__lede", { y: 0, autoAlpha: 1, duration: 1 }, 1.08)
        .to(".hero__meta", { y: 0, autoAlpha: 1, duration: 1 }, 1.16)
        .to(".hero__foot", { y: 0, autoAlpha: 1, duration: 1 }, 1.24)
        .to(
          ".site-head",
          { y: 0, autoAlpha: 1, duration: 1.1, ease: "power2.out" },
          1.05
        );

      if (import.meta.env.DEV) window.__heroIntro = heroIntro;

      // ---------- section heads ----------
      document.querySelectorAll(".shead").forEach((head) => {
        const en = head.querySelector(".shead__en");
        const title = head.querySelector(".shead__title");
        const label = head.querySelector(".shead__label");
        const aside = head.querySelector(".shead__aside");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: head, start: "top 84%", once: true },
        });

        if (en) {
          tl.from(
            en,
            {
              yPercent: 85,
              autoAlpha: 0,
              duration: 1.45,
              ease: "expo.out",
            },
            0
          );
        }
        if (title) {
          tl.from(
            title,
            {
              yPercent: 42,
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1.25,
              ease: "expo.out",
            },
            en ? 0.16 : 0
          );
        }
        if (label) {
          tl.from(
            label,
            { y: 24, autoAlpha: 0, duration: 1, ease: "power3.out" },
            0.3
          );
        }
        if (aside) {
          tl.from(
            aside,
            { y: 24, autoAlpha: 0, duration: 1, ease: "power3.out" },
            0.4
          );
        }
      });

      // ---------- about ----------
      const about = document.querySelector(".about");
      if (about) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: about, start: "top 74%", once: true },
        });
        tl.from(
          ".portrait img",
          {
            scale: 1.12,
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 1.7,
            ease: "expo.out",
          },
          0
        )
          .from(
            ".about__hi",
            { y: 46, autoAlpha: 0, duration: 1.15, ease: "power3.out" },
            0.12
          )
          .from(
            ".about__text",
            {
              y: 32,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
            },
            0.28
          )
          .from(
            ".crow",
            {
              y: 24,
              autoAlpha: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.48
          )
          .from(
            ".timeline__item",
            {
              y: 54,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
            },
            0.58
          )
          .from(
            ".stat",
            {
              y: 28,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.72
          );
      }

      // ---------- work ----------
      document.querySelectorAll(".project").forEach((project) => {
        const image = project.querySelector(".project__media img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: project, start: "top 82%", once: true },
        });

        tl.from(
          project,
          { y: 72, autoAlpha: 0, duration: 1.2, ease: "power3.out" },
          0
        );
        if (image) {
          tl.fromTo(
            image,
            { scale: 1.14, clipPath: "inset(0% 0% 100% 0%)" },
            {
              scale: 1.06,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.7,
              ease: "expo.out",
            },
            0.08
          );
        }
        tl.from(
          project.querySelectorAll(".project__no, .project__names, .project__meta"),
          {
            y: 22,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.07,
            ease: "power3.out",
          },
          0.48
        );
      });

      const more = document.querySelector(".work__more");
      if (more) {
        gsap.from(".work__more-head", {
          y: 42,
          autoAlpha: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: more, start: "top 84%", once: true },
        });

        document.querySelectorAll(".work-card").forEach((card) => {
          const image = card.querySelector(".work-card__media img");
          const tl = gsap.timeline({
            scrollTrigger: { trigger: card, start: "top 86%", once: true },
          });

          tl.from(
            card,
            { y: 54, autoAlpha: 0, duration: 1.05, ease: "power3.out" },
            0
          );
          if (image) {
            tl.fromTo(
              image,
              { scale: 1.12, clipPath: "inset(0% 0% 100% 0%)" },
              {
                scale: 1.04,
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.45,
                ease: "expo.out",
              },
              0.06
            );
          }
          tl.from(
            card.querySelectorAll(
              ".work-card__no, .work-card__names, .work-card__tags"
            ),
            {
              y: 18,
              autoAlpha: 0,
              duration: 0.8,
              stagger: 0.06,
              ease: "power3.out",
            },
            0.4
          );
        });
      }

      const aside = document.querySelector(".work__aside");
      if (aside) {
        gsap.from(aside, {
          y: 54,
          autoAlpha: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: { trigger: aside, start: "top 84%", once: true },
        });
      }

      // ---------- capabilities ----------
      const caps = document.querySelector("#capabilities");
      if (caps) {
        gsap.from(".cap", {
          y: 52,
          autoAlpha: 0,
          duration: 1.05,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: caps, start: "top 72%", once: true },
        });
      }

      // ---------- contact ----------
      const contact = document.querySelector("#contact");
      if (contact) {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: contact, start: "top 70%", once: true },
        });
        tl.from(
          ".contact__title",
            {
              yPercent: 48,
              clipPath: "inset(0% 0% 100% 0%)",
              duration: 1.3,
              ease: "expo.out",
            },
            0.12
          )
          .from(
            ".contact__lede, .contact__mail",
            {
              y: 30,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.1,
              ease: "power3.out",
            },
            0.45
          )
          .from(
            ".contact__side > *",
            {
              y: 26,
              autoAlpha: 0,
              duration: 1,
              stagger: 0.08,
              ease: "power3.out",
            },
            0.58
          );
      }

      // ---------- image parallax ----------
      if (!isMobile) {
        gsap.utils
          .toArray(".project__media img, .work-card__media img, .portrait img")
          .forEach((image) => {
            gsap.fromTo(
              image,
              { yPercent: 2.2 },
              {
                yPercent: -2.2,
                ease: "none",
                scrollTrigger: {
                  trigger: image.closest(".project__media, .work-card__media, .portrait"),
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                  invalidateOnRefresh: true,
                },
              }
            );
          });
      }
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    const refreshTimer = window.setTimeout(refresh, 800);

    return () => {
      window.clearTimeout(refreshTimer);
      window.removeEventListener("load", refresh);
      ctx.revert();
      root.classList.remove("motion-ready");
      if (opening) {
        opening.style.display = "";
      }
    };
  }, []);
}
