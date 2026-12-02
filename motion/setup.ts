import { gsap } from "gsap";
import { ease, hideGL, onPage, onScroll, setBackground, setLoaderFormat, setTransition } from "@/engine";
import { diplomaticSkyFragment } from "@/engine/gl/shaders";
import { startIdle } from "@/motion/idle";

export function setupMotion() {
  setLoaderFormat((p) => `${String(Math.round(p)).padStart(3, "0")}`);
  onPage(() => startIdle());

  // Engraved deep-cypress assembly curtain that tracks click origin or wipes vertically
  let point = {
    x: typeof window !== "undefined" ? window.innerWidth / 2 : 500,
    y: typeof window !== "undefined" ? window.innerHeight / 2 : 400,
  };
  window.addEventListener(
    "pointerdown",
    (e) => {
      point = { x: e.clientX, y: e.clientY };
    },
    { passive: true }
  );

  setTransition({
    leave: (c) => {
      hideGL(0.45);
      return gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .set(c.querySelector(".curtain__panel"), { yPercent: 0 })
        .fromTo(
          c.querySelector(".curtain__panel"),
          { clipPath: `circle(0% at ${point.x}px ${point.y}px)` },
          {
            clipPath: `circle(155% at ${point.x}px ${point.y}px)`,
            duration: 0.72,
            ease: ease.inOut,
          }
        );
    },
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector(".curtain__panel"), {
          clipPath: "circle(0% at 50% 50%)",
          duration: 0.76,
          ease: ease.inOut,
        })
        .set(c, { autoAlpha: 0 }),
  });

  // Step aside header on downward scroll (>160px) to keep viewport clean
  let lastY = 0;
  onScroll(({ y }) => {
    if (Math.abs(y - lastY) < 4) return;
    document.documentElement.classList.toggle("frame-away", y > 160 && y > lastY);
    lastY = y;
  });

  const bg = setBackground(diplomaticSkyFragment);
  if (!bg) {
    document.documentElement.style.background = "#11160B";
  }
}
