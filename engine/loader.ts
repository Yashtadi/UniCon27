// First-load sequence tied to real fonts and critical assets, bounded cleanly under 2.4s.
import { gsap } from "gsap";
import { ease, isMobile, prefersReducedMotion } from "./env";

let format = (p: number) => String(Math.round(p)).padStart(3, "0");
export const setLoaderFormat = (fn: (p: number) => string) => {
  format = fn;
};

let exitFn: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
export const setLoaderExit = (fn: (root: HTMLElement) => gsap.core.Timeline) => {
  exitFn = fn;
};

const MIN = 0.18;
const MAX = 0.45;

function criticalAssets(): Promise<unknown>[] {
  const imgs = [
    ...document.querySelectorAll<HTMLImageElement>(
      "img[data-critical], [data-intro] img, [data-gl-instant] img"
    ),
  ];
  return [
    document.fonts.ready,
    ...imgs.map((img) =>
      img.complete ? Promise.resolve() : img.decode().catch(() => {})
    ),
  ];
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));

function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add("is-loaded");
}

export async function runLoader(): Promise<void> {
  const root = document.getElementById("loader");
  if (!root || !document.documentElement.classList.contains("has-loader")) {
    if (root) root.hidden = true;
    document.documentElement.classList.add("is-loaded");
    return;
  }

  if (prefersReducedMotion()) {
    await Promise.race([Promise.all(criticalAssets()), wait(0.35)]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.16 });
    return finish(root);
  }

  const count = root.querySelector<HTMLElement>("[data-loader-count]");
  const bar = root.querySelector<HTMLElement>("[data-loader-bar]");
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };

  tasks.forEach((t) =>
    t.then(() => {
      done += 1;
      target.v = (done / Math.max(tasks.length, 1)) * 100;
    })
  );

  const minDur = isMobile() ? 0.12 : MIN;
  const maxDur = isMobile() ? 0.25 : MAX;
  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      const timeCap = Math.min(100, (elapsed / minDur) * 100);
      const goal = elapsed > maxDur ? 100 : Math.min(target.v, timeCap);
      shown.v += (goal - shown.v) * 0.34;
      if (goal === 100 && shown.v > 98.5) shown.v = 100;
      if (count) count.textContent = format(shown.v);
      if (bar) bar.style.transform = `scaleX(${shown.v / 100})`;
      if (shown.v >= 100) {
        gsap.ticker.remove(tick);
        resolve();
      }
    };
    gsap.ticker.add(tick);
  });

  if (exitFn) {
    await exitFn(root);
    return finish(root);
  }

  await gsap
    .timeline()
    .to(root.querySelectorAll("[data-loader-out]"), {
      yPercent: -110,
      duration: 0.22,
      ease: ease.inOut,
      stagger: 0.02,
    })
    .to(
      root,
      {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.28,
        ease: ease.inOut,
      },
      "-=0.14"
    );

  finish(root);
}
