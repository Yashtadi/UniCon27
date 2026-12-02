"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { committeesData } from "@/data/committees";
import { usePage } from "@/engine/next";

export function ConferenceOverview() {
  const rootRef = useRef<HTMLElement>(null);

  usePage(() => {
    const el = rootRef.current;
    if (!el) return;

    el.querySelectorAll<HTMLElement>("[data-count-to]").forEach((node) => {
      const target = parseFloat(node.dataset.countTo || "0");
      const suffix = node.dataset.countSuffix || "";
      const pad = parseInt(node.dataset.countPad || "0", 10);
      const format = node.dataset.countFormat || "plain";
      const obj = { v: 0 };

      gsap.to(obj, {
        v: target,
        duration: 1.5,
        ease: "expo.out",
        scrollTrigger: {
          trigger: node,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          const rounded = Math.round(obj.v);
          const formatted =
            format === "indian"
              ? rounded.toLocaleString("en-IN")
              : pad > 0
                ? String(rounded).padStart(pad, "0")
                : String(rounded);
          node.textContent = formatted + suffix;
        },
      });
    });
  });

  const marqueeItems = [...committeesData, ...committeesData];

  return (
    <section
      ref={rootRef}
      aria-label="Conference stakes and council roster"
      className="border-y border-[rgba(242,236,220,0.14)]"
    >
      {/* Continuous Meridian Ticker */}
      <div className="marquee-wrap overflow-hidden border-b border-[rgba(242,236,220,0.14)] py-4 bg-[rgba(25,32,17,0.55)]">
        <div className="marquee-track flex items-center gap-10 pr-10">
          {marqueeItems.map((c, idx) => (
            <div
              key={`${c.abbreviation}-${idx}`}
              className="flex items-center gap-4 shrink-0"
            >
              <span className="font-mono text-xs text-[#D6A94F] tracking-[0.2em]">
                {c.index}
              </span>
              <span className="font-display text-xl sm:text-2xl text-[#F2ECDC] tracking-[-0.01em]">
                {c.abbreviation}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#B9B29F]">
                {c.type}
              </span>
              <span aria-hidden="true" className="text-[#D6A94F]/60 pl-4">
                /
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Asymmetric Hairline Stakes Strip */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10 py-10 sm:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[rgba(242,236,220,0.14)] divide-y sm:divide-y-0 sm:divide-x divide-[rgba(242,236,220,0.14)]">
          <div className="py-6 sm:px-6 lg:pl-0 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F] block">
              Cash & Honours
            </span>
            <p
              data-count-to="150000"
              data-count-format="indian"
              data-count-suffix="+"
              className="t-num font-display text-4xl sm:text-5xl text-[#F2ECDC] tracking-[-0.03em]"
            >
              1,50,000+
            </p>
            <p className="font-sans text-sm text-[#B9B29F]">
              INR total prize pool across all councils
            </p>
          </div>

          <div className="py-6 sm:px-6 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F] block">
              Deliberation Chambers
            </span>
            <p
              data-count-to="6"
              data-count-pad="2"
              className="t-num font-display text-4xl sm:text-5xl text-[#F2ECDC] tracking-[-0.03em]"
            >
              06
            </p>
            <p className="font-sans text-sm text-[#B9B29F]">
              Simulated international and national organs
            </p>
          </div>

          <div className="py-6 sm:px-6 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F] block">
              Conference Schedule
            </span>
            <p
              data-count-to="2"
              data-count-pad="2"
              className="t-num font-display text-4xl sm:text-5xl text-[#F2ECDC] tracking-[-0.03em]"
            >
              02
            </p>
            <p className="font-sans text-sm text-[#B9B29F]">
              Full days on February 6 and 7, 2027
            </p>
          </div>

          <div className="py-6 sm:px-6 lg:pr-0 space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F] block">
              Transit Link
            </span>
            <p className="font-display text-4xl sm:text-5xl text-[#F2ECDC] tracking-[-0.03em]">
              Yellow Line
            </p>
            <p className="font-sans text-sm text-[#B9B29F]">
              Direct metro access outside PESU-ECC gates
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
