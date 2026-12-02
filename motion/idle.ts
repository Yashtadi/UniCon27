// Continuous ambient motion for architectural emblems and live telemetry markers.
// GPU-only transforms and opacity; torn down automatically on route transitions.
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/engine";

export function startIdle(root: ParentNode = document): () => void {
  if (prefersReducedMotion()) return () => {};

  const ctx = gsap.context(() => {
    root.querySelectorAll<HTMLElement>("[data-idle='orbit']").forEach((el) => {
      const dur = parseFloat(el.dataset.idleDur || "36");
      const dir = el.dataset.idleDir === "ccw" ? -360 : 360;
      gsap.to(el, {
        rotation: dir,
        duration: dur,
        ease: "none",
        repeat: -1,
        transformOrigin: "50% 50%",
      });
    });

    root.querySelectorAll<HTMLElement>("[data-idle='breathe']").forEach((el, i) => {
      gsap.to(el, {
        scale: 1.03,
        opacity: 0.92,
        duration: 3.4,
        delay: i * 0.35,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });
    });
  }, root instanceof Element ? root : undefined);

  return () => ctx.revert();
}
