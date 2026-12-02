// Pointer craft: magnetic controls, directional radial fill buttons, and optional cursor follower.
// Native cursor always stays visible.
import { gsap } from "gsap";
import { ease, isTouch, prefersReducedMotion } from "./env";

export function initMagnetic(root: ParentNode = document) {
  if (isTouch() || prefersReducedMotion()) return;
  root.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic || "0.28");
    const x = gsap.quickTo(el, "x", { duration: 0.55, ease: ease.soft });
    const y = gsap.quickTo(el, "y", { duration: 0.55, ease: ease.soft });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * strength);
      y((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    const blur = () => {
      x(0);
      y(0);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("blur", blur);
  });
}

export function initButtonFills(root: ParentNode = document): () => void {
  if (isTouch() || prefersReducedMotion()) return () => {};
  const off: (() => void)[] = [];

  root.querySelectorAll<HTMLElement>("[data-fill]").forEach((btn) => {
    const fill = btn.querySelector<HTMLElement>(".btn__fill");
    if (!fill) return;

    const from = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      return `${e.clientX - r.left}px ${e.clientY - r.top}px`;
    };

    let closed = true;
    const open = (at: string) => {
      if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
      closed = false;
      btn.classList.add("is-filled");
      const label = btn.querySelector<HTMLElement>(".btn__label");
      if (label) {
        gsap.set(label, { color: "#11160B" });
      }
      gsap.to(fill, {
        clipPath: `circle(155% at ${at})`,
        duration: 0.36,
        ease: ease.soft,
        overwrite: true,
      });
    };

    const close = (at: string) => {
      btn.classList.remove("is-filled");
      const label = btn.querySelector<HTMLElement>(".btn__label");
      if (label) {
        gsap.set(label, { clearProps: "color" });
      }
      gsap.to(fill, {
        clipPath: `circle(0% at ${at})`,
        duration: 0.32,
        ease: ease.soft,
        overwrite: true,
        onComplete: () => {
          closed = true;
        },
      });
    };

    const enter = (e: PointerEvent) => open(from(e));
    const leave = (e: PointerEvent) => close(from(e));
    const focus = () => btn.matches(":focus-visible") && open("50% 50%");
    const blur = () => close("50% 50%");

    btn.addEventListener("pointerenter", enter);
    btn.addEventListener("pointerleave", leave);
    btn.addEventListener("focus", focus);
    btn.addEventListener("blur", blur);

    off.push(() => {
      btn.removeEventListener("pointerenter", enter);
      btn.removeEventListener("pointerleave", leave);
      btn.removeEventListener("focus", focus);
      btn.removeEventListener("blur", blur);
    });
  });

  return () => off.forEach((fn) => fn());
}

let follower: HTMLElement | null = null;

export function initCursor() {
  if (follower || isTouch() || prefersReducedMotion()) return;
  follower = document.getElementById("cursor");
  if (!follower) return;

  const label = follower.querySelector<HTMLElement>("[data-cursor-label]");
  const x = gsap.quickTo(follower, "x", { duration: 0.42, ease: ease.soft });
  const y = gsap.quickTo(follower, "y", { duration: 0.42, ease: ease.soft });

  window.addEventListener(
    "pointermove",
    (e) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      const text = target?.dataset.cursor || "";
      follower?.classList.toggle("is-active", Boolean(text));
      if (label && label.textContent !== text) label.textContent = text;
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    follower?.classList.remove("is-active");
  });

  follower.classList.add("is-ready");
}
