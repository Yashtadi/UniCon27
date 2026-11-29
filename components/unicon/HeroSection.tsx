"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/config";
import { DaysLeftBadge } from "./DaysLeftBadge";
import {
  CrestInteractive3D,
  EDITORIAL_EASE,
} from "@/components/motion/MotionPrimitives";
import { useEntrance } from "@/components/motion/DiplomaticEntrance";

function SubtleWavyRail({
  side,
  showStar = false,
}: {
  side: "left" | "right";
  showStar?: boolean;
}) {
  const isLeft = side === "left";
  const posClass = isLeft
    ? "left-3 sm:left-8 lg:left-12"
    : "right-3 sm:right-8 lg:right-12";

  return (
    <div
      className={`hidden sm:flex absolute ${posClass} top-20 bottom-8 w-6 flex-col items-center pointer-events-none z-10`}
      aria-hidden="true"
    >
      <span className="w-1 h-1 rounded-full bg-gold/60 shrink-0" />

      <div className="relative flex-1 w-full overflow-hidden">
        <svg
          viewBox="0 0 24 800"
          preserveAspectRatio="none"
          className="w-full h-full text-gold/35"
          fill="none"
        >
          <motion.path
            d="M12 0 C 16 130, 8 270, 12 400 C 16 530, 8 670, 12 800"
            stroke="currentColor"
            strokeWidth="1.1"
            animate={{
              d: [
                "M12 0 C 16 130, 8 270, 12 400 C 16 530, 8 670, 12 800",
                "M12 0 C 8 130, 16 270, 12 400 C 8 530, 16 670, 12 800",
                "M12 0 C 16 130, 8 270, 12 400 C 16 530, 8 670, 12 800",
              ],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: isLeft ? 0 : 3,
            }}
          />
        </svg>

        {showStar && (
          <motion.span
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.9 }}
            transition={{ delay: 0.45, duration: 0.6, ease: EDITORIAL_EASE }}
            className="absolute top-1/3 left-1/2 -translate-x-1/2 text-gold-light text-base font-display"
          >
            ✦
          </motion.span>
        )}
      </div>

      <span className="w-1 h-1 rounded-full bg-gold/60 shrink-0" />
    </div>
  );
}

export function HeroSection() {
  const { introRevealed } = useEntrance();
  const initialState = introRevealed ? false : { opacity: 0, y: 18 };

  return (
    <section className="relative min-h-[94vh] flex items-center bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] overflow-hidden pt-32 pb-20 px-8 sm:px-16 lg:px-24">
      <div
        className="absolute inset-0 tactile-grain pointer-events-none z-0"
        aria-hidden="true"
      />

      <SubtleWavyRail side="left" showStar />
      <SubtleWavyRail side="right" />

      {/* Asymmetric Editorial Split Layout */}
      <div className="relative z-20 mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* LEFT COLUMN: Choreographed Wordmark, 2027, Days Left & Solid CTAs */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <motion.p
            initial={initialState}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="font-mono text-xs tracking-[0.34em] uppercase text-gold-light/95 mb-5"
          >
            {siteConfig.clubName} Presents
          </motion.p>

          <motion.div
            initial={initialState}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE }}
            className="mb-8 w-full flex flex-col items-center lg:items-start"
          >
            <Image
              src="/images/logos/unicon-wordmark.png"
              alt="UniCon"
              width={780}
              height={225}
              priority
              className="w-[290px] sm:w-[460px] xl:w-[560px] h-auto object-contain"
            />
            <span className="font-display text-5xl sm:text-6xl xl:text-7xl font-light text-gold-light tracking-[0.22em] leading-none mt-3">
              2027
            </span>
          </motion.div>

          <motion.div
            initial={initialState}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EDITORIAL_EASE }}
            className="mb-10"
          >
            <DaysLeftBadge targetDate={siteConfig.event.dates.targetDate} />
          </motion.div>

          <motion.div
            initial={initialState}
            animate={introRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EDITORIAL_EASE }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="/#register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gold text-forest-dark font-sans font-semibold text-xs uppercase tracking-wider hover:bg-gold-light hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 shadow-md inline-flex items-center justify-center gap-2"
            >
              <span>Register Now</span>
              <ArrowUpRight size={15} />
            </Link>
            <a
              href="#committees"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-cream text-forest-dark font-sans font-semibold text-xs uppercase tracking-wider hover:bg-cream-light hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] transition-all duration-200 shadow-md inline-flex items-center justify-center gap-2"
            >
              <span>Explore Committees</span>
              <ArrowDown size={14} />
            </a>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Subtle 3D Pointer-Tilt Crest + Dates */}
        <motion.div
          initial={initialState}
          animate={
            introRevealed
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 18, scale: 0.98 }
          }
          transition={{ duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE }}
          className="lg:col-span-5 flex flex-col items-center text-center"
        >
          <CrestInteractive3D>
            <div className="relative flex items-center justify-center p-6 sm:p-8 mb-5 rounded-full bg-[radial-gradient(circle,_rgba(244,229,196,0.08)_0%,_rgba(244,229,196,0.02)_52%,_transparent_70%)] cursor-default">
              <Image
                src="/images/logos/UniCon.svg"
                alt="UniCon 2027 Emblem"
                width={260}
                height={215}
                priority
                className="w-44 sm:w-56 md:w-60 h-auto object-contain drop-shadow-[0_12px_26px_rgba(20,24,10,0.45)]"
              />
            </div>
          </CrestInteractive3D>

          <div className="space-y-2">
            <span className="font-mono text-xs sm:text-sm tracking-[0.38em] uppercase text-gold-light font-medium block">
              February 2027
            </span>

            <p className="font-display text-6xl sm:text-7xl xl:text-[5rem] font-normal text-cream tracking-wide leading-none">
              6th &amp; 7th
            </p>

            <p className="font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-cream/85 pt-2">
              PES University ECC &bull; Bengaluru
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
