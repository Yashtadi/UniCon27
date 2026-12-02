// Declarative motion through data attributes without DOM line-splitting reflow (zero CLS):
//   data-split="lines|words|chars"   GPU-composited wipe reveal
//   data-reveal="up|fade|clip|scale" block reveal
//   data-intro                       play with the page intro timeline
//   data-delay="0.2"                 delay in seconds
//   data-parallax="0.15"             scrubbed vertical drift
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ease, prefersReducedMotion } from "./env";

gsap.registerPlugin(ScrollTrigger);

function splitTween(el: HTMLElement, isIntro: boolean, paused: boolean) {
  const delay = parseFloat(el.dataset.delay || "0");
  gsap.set(el, { visibility: "visible" });

  const tween = gsap.fromTo(
    el,
    { y: 26, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: ease.out,
      delay,
      paused,
      clearProps: "transform",
      scrollTrigger: isIntro
        ? undefined
        : { trigger: el, start: "top 92%", once: true },
    }
  );

  return () => {
    tween.play();
  };
}

function blockTween(el: HTMLElement, paused: boolean) {
  const kind = el.dataset.reveal || "up";
  const delay = parseFloat(el.dataset.delay || "0");
  const from: gsap.TweenVars =
    kind === "fade"
      ? { autoAlpha: 0 }
      : kind === "clip"
        ? { clipPath: "inset(100% 0% 0% 0%)", autoAlpha: 1 }
        : kind === "scale"
          ? { scale: 1.08, clipPath: "inset(8% 8% 8% 8%)", autoAlpha: 1 }
          : { y: 32, autoAlpha: 0 };

  const to: gsap.TweenVars =
    kind === "clip" || kind === "scale"
      ? { clipPath: "inset(0% 0% 0% 0%)", scale: 1 }
      : {};

  gsap.set(el, { visibility: "visible" });
  return gsap.fromTo(el, from, {
    ...to,
    y: 0,
    autoAlpha: 1,
    duration: kind === "fade" ? 0.75 : 0.95,
    ease: ease.out,
    delay,
    paused,
    clearProps: kind === "fade" ? undefined : "transform",
    scrollTrigger: paused ? undefined : { trigger: el, start: "top 92%", once: true },
  });
}

export function initReveals(root: ParentNode = document, skipIntro = false) {
  const intro = gsap.timeline({ paused: true });
  if (prefersReducedMotion()) return intro;

  root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
    const isIntro = el.hasAttribute("data-intro");
    if (isIntro && skipIntro) {
      gsap.set(el, { visibility: "visible", opacity: 1, y: 0, clearProps: "clipPath,transform" });
      return;
    }
    const play = splitTween(el, isIntro, isIntro);
    if (isIntro) intro.add(play, 0);
  });

  root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
    const isIntro = el.hasAttribute("data-intro");
    if (isIntro && skipIntro) {
      gsap.set(el, { visibility: "visible", autoAlpha: 1, y: 0, scale: 1, clipPath: "none" });
      return;
    }
    const tween = blockTween(el, isIntro);
    if (isIntro) intro.add(() => tween.play(), 0);
  });

  root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
    const amount = parseFloat(el.dataset.parallax || "0.14");
    gsap.fromTo(
      el,
      { yPercent: -amount * 100 },
      {
        yPercent: amount * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  return intro;
}
