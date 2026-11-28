"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/config";
import { Countdown } from "./Countdown";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-[radial-gradient(ellipse_at_top,_#5B7248_0%,_#3B4D30_55%,_#2E3D26_100%)] overflow-hidden pt-28 pb-20 px-6">
      {/* Left Vertical Guide Line with ✦ Star Sparkle */}
      <div className="absolute left-6 sm:left-14 top-0 bottom-0 flex flex-col items-center pointer-events-none z-10">
        <div className="w-px h-full bg-cream/20" />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: "spring" }}
          className="absolute top-1/3 text-gold-light text-lg sm:text-xl font-display"
        >
          ✦
        </motion.div>
      </div>

      {/* Right Vertical Guide Line */}
      <div className="absolute right-6 sm:right-14 top-0 bottom-0 flex flex-col items-center pointer-events-none z-10">
        <div className="w-px h-full bg-cream/20" />
      </div>

      {/* Subtle Editorial Frame */}
      <div className="absolute inset-x-10 sm:inset-x-20 inset-y-24 border border-gold/15 rounded-3xl pointer-events-none z-10 hidden md:block" />

      {/* Main Content */}
      <div className="relative z-20 text-center max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-xl sm:text-2xl text-cream/85 italic mb-3"
        >
          The countdown begins...
        </motion.p>

        {/* Wordmark + Edition Year */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mb-8"
        >
          <h1 className="font-display text-7xl sm:text-9xl md:text-[10.5rem] font-light tracking-wide text-cream-light leading-[0.9]">
            UniCon
          </h1>
          <div className="font-display text-5xl sm:text-7xl md:text-8xl font-light text-gold-light tracking-[0.22em] mt-2">
            2027
          </div>
        </motion.div>

        {/* Classic UniCon Framed Date Display */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="inline-flex flex-col items-center border border-gold/50 bg-forest-dark/35 backdrop-blur-xs rounded-full px-10 sm:px-16 py-4 sm:py-5 mb-12 shadow-lg"
        >
          <div className="flex items-center gap-3 sm:gap-4 w-full justify-center mb-1">
            <span className="h-px w-8 sm:w-14 bg-gold/60" />
            <span className="font-display text-sm sm:text-base tracking-[0.35em] text-cream-light/90 uppercase">
              February
            </span>
            <span className="h-px w-8 sm:w-14 bg-gold/60" />
          </div>
          <p className="font-display text-3xl sm:text-5xl font-medium text-gold-light tracking-wider">
            6TH &amp; 7TH, 2027
          </p>
          <span className="font-mono text-[11px] sm:text-xs text-cream-light/80 tracking-[0.25em] uppercase mt-1.5">
            Bengaluru &bull; PES University ECC
          </span>
        </motion.div>

        {/* Live Countdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="mb-12"
        >
          <Countdown targetDate={siteConfig.event.dates.targetDate} />
        </motion.div>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/#register"
            className="w-full sm:w-auto px-9 py-3.5 rounded-full bg-gold text-forest-dark font-body font-semibold text-xs uppercase tracking-wider hover:bg-gold-light transition-all shadow-md text-center"
          >
            Register for UniCon
          </Link>
          <a
            href="#committees"
            className="w-full sm:w-auto px-9 py-3.5 rounded-full border border-cream/35 text-cream-light font-body font-semibold text-xs uppercase tracking-wider hover:bg-cream/10 transition-all text-center flex items-center justify-center gap-2"
          >
            <span>Explore 6 Committees</span>
            <ArrowDown size={14} />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.95 }}
          className="font-mono text-[11px] text-cream-light/70 tracking-widest uppercase mt-10"
        >
          Hosted by {siteConfig.clubName} &bull; PES University ECC
        </motion.p>
      </div>
    </section>
  );
}
