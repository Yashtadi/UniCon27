"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/config";
import { DaysLeftBadge } from "./DaysLeftBadge";

function VerticalGuideRail({
  side,
  showStar = false,
}: {
  side: "left" | "right";
  showStar?: boolean;
}) {
  const posClass =
    side === "left" ? "left-4 sm:left-10 lg:left-14" : "right-4 sm:right-10 lg:right-14";

  return (
    <div
      className={`absolute ${posClass} top-20 bottom-10 flex flex-col items-center pointer-events-none z-10`}
      aria-hidden="true"
    >
      {/* Top Architectural Corner Square */}
      <span className="w-1.5 h-1.5 bg-gold/75 shrink-0" />

      {/* Vertical Line Track with Traveling Golden Shimmer */}
      <div className="relative w-px flex-1 bg-gold/25 overflow-hidden">
        <motion.div
          animate={{ y: ["-25%", "450%"] }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: side === "right" ? 1.8 : 0,
          }}
          className="w-full h-24 bg-gradient-to-b from-transparent via-gold-light to-transparent opacity-90 motion-reduce:hidden"
        />
      </div>

      {/* Optional Left Star Sparkle */}
      {showStar && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="absolute top-1/3 text-gold-light text-lg sm:text-xl font-display drop-shadow-[0_0_10px_rgba(226,195,107,0.45)]"
        >
          ✦
        </motion.div>
      )}

      {/* Bottom Architectural Corner Square */}
      <span className="w-1.5 h-1.5 bg-gold/75 shrink-0" />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative min-h-[94vh] flex items-center bg-[linear-gradient(155deg,_#636B33_0%,_#4A5224_52%,_#2C331A_100%)] overflow-hidden pt-32 pb-20 px-10 sm:px-16 lg:px-24">
      {/* Subtle Tactile Paper Grain Overlay */}
      <div
        className="absolute inset-0 tactile-grain pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Soft Upper Warm Ambient Lighting */}
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[radial-gradient(circle,_rgba(244,229,196,0.12)_0%,_transparent_68%)] pointer-events-none z-0"
        aria-hidden="true"
      />

      {/* Oversized Low-Opacity Background Crest Watermark */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-[0.06]"
        aria-hidden="true"
      >
        <Image
          src="/images/logos/UniCon.svg"
          alt=""
          width={760}
          height={630}
          className="w-[460px] sm:w-[680px] h-auto object-contain select-none"
        />
      </div>

      {/* Animated Golden Architectural Container Lines */}
      <VerticalGuideRail side="left" showStar />
      <VerticalGuideRail side="right" />

      {/* Asymmetric Editorial Split Layout */}
      <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN: Bold Wordmark, 2027, Days Left & Solid CTAs */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-px w-8 bg-gold/75" />
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.32em] uppercase text-gold-light">
              {siteConfig.clubName} Presents
            </span>
          </motion.div>

          {/* Wordmark + Edition Year */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mb-7 w-full flex flex-col items-center lg:items-start"
          >
            <Image
              src="/images/logos/unicon-wordmark.png"
              alt="UniCon"
              width={780}
              height={225}
              priority
              className="w-[290px] sm:w-[460px] xl:w-[560px] h-auto object-contain"
            />
            <div className="flex items-center gap-5 mt-3">
              <span className="font-display text-5xl sm:text-6xl xl:text-7xl font-light text-gold-light tracking-[0.22em] leading-none">
                2027
              </span>
              <span className="hidden sm:block h-px w-20 bg-gold/45" />
            </div>
          </motion.div>

          {/* Visual Hierarchy Divider & Days To Go */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mb-9 pt-5 border-t border-cream/15 w-full max-w-md"
          >
            <DaysLeftBadge targetDate={siteConfig.event.dates.targetDate} />
          </motion.div>

          {/* Solid Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/#register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold text-forest-dark font-sans font-semibold text-xs uppercase tracking-wider hover:bg-gold-light hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md inline-flex items-center justify-center gap-2"
            >
              <span>Register Now</span>
              <ArrowUpRight size={15} />
            </Link>
            <a
              href="#committees"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-cream text-forest-dark font-sans font-semibold text-xs uppercase tracking-wider hover:bg-cream-light hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-md inline-flex items-center justify-center gap-2"
            >
              <span>Explore Committees</span>
              <ArrowDown size={14} />
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Luminous Foreground UniCon Crest + Prominent Dates */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="lg:col-span-5 flex flex-col items-center text-center"
        >
          {/* Warm Halo Behind UniCon Crest for Maximum Visibility */}
          <div className="relative flex items-center justify-center p-8 sm:p-10 mb-6 rounded-full bg-[radial-gradient(circle,_rgba(244,229,196,0.28)_0%,_rgba(244,229,196,0.08)_55%,_transparent_72%)]">
            <Image
              src="/images/logos/UniCon.svg"
              alt="UniCon 2027 Emblem"
              width={240}
              height={198}
              priority
              className="w-40 sm:w-52 md:w-56 h-auto object-contain drop-shadow-[0_12px_28px_rgba(20,24,10,0.45)]"
            />
          </div>

          {/* Uncrowded Editorial Date Highlight */}
          <div className="space-y-2">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gold/65" />
              <span className="font-mono text-xs tracking-[0.35em] uppercase text-gold-light font-medium">
                February 2027
              </span>
              <span className="h-px w-8 bg-gold/65" />
            </div>

            <p className="font-display text-5xl sm:text-6xl font-normal text-cream tracking-wide leading-none">
              6th &amp; 7th
            </p>

            <p className="font-mono text-xs tracking-[0.22em] uppercase text-cream/85 pt-2">
              PES University ECC &bull; Bengaluru
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
