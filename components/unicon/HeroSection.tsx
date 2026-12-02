"use client";

import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/config";
import { scrollToTarget } from "@/engine";
import { usePage } from "@/engine/next";
import { startIdle } from "@/motion/idle";
import { Countdown } from "./Countdown";
import { DaysLeftBadge } from "./DaysLeftBadge";

export function HeroSection() {
  usePage(() => {
    return startIdle();
  });

  return (
    <section
      aria-labelledby="hero-title"
      className="relative min-h-[86svh] sm:min-h-[92svh] flex items-center pt-20 sm:pt-32 pb-8 sm:pb-12 px-6 sm:px-10 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center">
        {/* Left Editorial Monument (First above the fold on both Mobile & Desktop) */}
        <div className="lg:col-span-7 space-y-4 sm:space-y-7 relative z-10 order-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[rgba(242,236,220,0.14)] pb-3 sm:pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B9B29F]">
              {siteConfig.clubName}
            </span>
            <span aria-hidden="true" className="text-[#D6A94F]">
              &middot;
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2ECDC]">
              Feb 6 and 7, 2027
            </span>
            <span aria-hidden="true" className="text-[#D6A94F]">
              &middot;
            </span>
            <DaysLeftBadge />
          </div>

          <div className="space-y-3 sm:space-y-4">
            <h1
              id="hero-title"
              className="type-hero font-display text-[#F2ECDC] font-normal"
            >
              UniCon{" "}
              <span className="italic text-[#D6A94F] font-normal">2027</span>
            </h1>

            <p className="font-display italic text-xl sm:text-2xl text-[#E8C574]">
              Ad Astra per Aspera
            </p>
          </div>

          <p className="type-lead font-sans text-[#B9B29F] max-w-xl">
            Six multilateral councils convening diplomatic rigour, live crisis
            directives, and collegiate debate at PES University Electronic City
            Campus, Bengaluru.
          </p>

          <div className="max-w-lg">
            <Countdown />
          </div>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => scrollToTarget("#registration")}
              data-fill=""
              data-magnetic="0.18"
              className="btn btn--brass whitespace-nowrap"
            >
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                <span>
                  {siteConfig.registration.isOpen
                    ? "Register Delegate"
                    : "Registration Desk"}
                </span>
                <ArrowUpRight size={15} />
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToTarget("#committees")}
              data-fill=""
              data-magnetic="0.18"
              className="btn btn--ghost whitespace-nowrap"
            >
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                <span>Explore Councils</span>
                <ArrowDownRight size={15} />
              </span>
            </button>

            <Link
              href="/posts"
              className="draw font-mono text-xs uppercase tracking-[0.18em] text-[#B9B29F] hover:text-[#F2ECDC] min-h-[36px] px-2"
            >
              Read Briefings
            </Link>
          </div>
        </div>

        {/* Right Interactive 3D Geodesic Meridian Sphere + Triple Triskele Rings */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center relative order-2">
          <div
            data-gl-globe=""
            className="relative w-full max-w-[440px] h-[205px] sm:h-[320px] lg:h-[460px] flex items-center justify-center bg-transparent"
          >
            {/* Full-scale smoked obsidian & brass meridian SVG fallback when reduced-motion is enabled */}
            <svg
              viewBox="0 0 360 360"
              aria-hidden="true"
              className="globe-fallback w-56 h-56 sm:w-72 sm:h-72 lg:w-[340px] lg:h-[340px] text-[#D6A94F]"
              fill="none"
            >
              <defs>
                <radialGradient id="orbGlow" cx="42%" cy="38%" r="58%">
                  <stop offset="0%" stopColor="#2A3318" stopOpacity="0.88" />
                  <stop offset="72%" stopColor="#14190D" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#D6A94F" stopOpacity="0.22" />
                </radialGradient>
              </defs>
              <ellipse
                cx="180"
                cy="180"
                rx="156"
                ry="62"
                transform="rotate(-24 180 180)"
                stroke="currentColor"
                strokeOpacity="0.52"
                strokeWidth="1.5"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="156"
                ry="62"
                transform="rotate(34 180 180)"
                stroke="currentColor"
                strokeOpacity="0.52"
                strokeWidth="1.5"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="168"
                ry="54"
                transform="rotate(82 180 180)"
                stroke="#636B33"
                strokeOpacity="0.5"
                strokeWidth="1.2"
              />
              <circle
                cx="180"
                cy="180"
                r="108"
                fill="url(#orbGlow)"
                stroke="currentColor"
                strokeOpacity="0.58"
                strokeWidth="1.5"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="108"
                ry="34"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              <ellipse
                cx="180"
                cy="180"
                rx="46"
                ry="108"
                stroke="currentColor"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
              <line
                x1="72"
                y1="180"
                x2="288"
                y2="180"
                stroke="currentColor"
                strokeOpacity="0.6"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          <div className="mt-2 w-full max-w-[360px] flex items-center justify-between font-mono text-xs text-[#B9B29F] border-t border-[rgba(242,236,220,0.14)] pt-3">
            <span>12.8614 N / 77.6647 E</span>
            <span className="text-[#D6A94F]">Triskele Meridian 3D</span>
          </div>
        </div>
      </div>
    </section>
  );
}
