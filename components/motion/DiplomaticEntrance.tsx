"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EDITORIAL_EASE } from "./MotionPrimitives";

interface EntranceContextValue {
  introRevealed: boolean;
}

const EntranceContext = createContext<EntranceContextValue>({
  introRevealed: true,
});

export function useEntrance() {
  return useContext(EntranceContext);
}

/** Cinematic curtain lift curve (power4.inOut equivalent) */
const CURTAIN_LIFT_EASE = [0.76, 0, 0.24, 1] as const;

export function DiplomaticEntranceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [showCurtain, setShowCurtain] = useState(true);
  const [introRevealed, setIntroRevealed] = useState(false);

  const dismissCurtain = () => {
    setIntroRevealed(true);
    setShowCurtain(false);
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      dismissCurtain();
      return;
    }

    // Begin Hero reveal slightly as curtain starts lifting (~1.65s)
    const handoffTimer = window.setTimeout(() => {
      setIntroRevealed(true);
    }, 1700);

    // Trigger curtain upward sweep at ~1.65s (completes ~2.45s total)
    const liftTimer = window.setTimeout(() => {
      setShowCurtain(false);
    }, 1650);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissCurtain();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(handoffTimer);
      window.clearTimeout(liftTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [prefersReducedMotion]);

  return (
    <EntranceContext.Provider value={{ introRevealed }}>
      <AnimatePresence>
        {showCurtain && !prefersReducedMotion && (
          <motion.div
            key="diplomatic-curtain"
            role="presentation"
            onClick={dismissCurtain}
            initial={{ y: "0%" }}
            exit={{
              y: "-100%",
              transition: { duration: 0.85, ease: CURTAIN_LIFT_EASE },
            }}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream px-6 cursor-pointer select-none overflow-hidden"
          >
            {/* Tactile Grain Texture matching Hero */}
            <div
              className="absolute inset-0 tactile-grain pointer-events-none"
              aria-hidden="true"
            />

            {/* Architectural Corner Framing Ticks */}
            <div
              className="hidden sm:block absolute inset-8 border border-gold/20 pointer-events-none"
              aria-hidden="true"
            />

            {/* Centerpiece Sequence */}
            <div className="relative z-10 flex flex-col items-center text-center max-w-lg w-full">
              {/* 1. UniCon Crest Reveal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
                className="mb-5"
              >
                <Image
                  src="/images/logos/UniCon.svg"
                  alt="UniCon Crest"
                  width={120}
                  height={100}
                  priority
                  className="w-20 sm:w-24 h-auto object-contain drop-shadow-[0_10px_24px_rgba(20,24,10,0.45)]"
                />
              </motion.div>

              {/* 2. Masked Wordmark Reveal */}
              <div className="overflow-hidden mb-3 px-2">
                <motion.div
                  initial={{ y: "105%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.25,
                    ease: EDITORIAL_EASE,
                  }}
                >
                  <Image
                    src="/images/logos/unicon-wordmark.png"
                    alt="UniCon"
                    width={420}
                    height={120}
                    priority
                    className="w-56 sm:w-72 h-auto object-contain mx-auto"
                  />
                </motion.div>
              </div>

              {/* 3. Edition & Dates */}
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.45,
                  ease: EDITORIAL_EASE,
                }}
                className="font-mono text-[11px] sm:text-xs tracking-[0.34em] uppercase text-gold-light mb-8"
              >
                February 6–7, 2027 &bull; Bengaluru
              </motion.p>

              {/* 4. Sleek Golden Hairline Progress Bar */}
              <div className="w-48 sm:w-64 h-[2px] bg-cream/15 rounded-full overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 1.45,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full w-full bg-gradient-to-r from-gold via-gold-light to-cream origin-left will-change-transform"
                />
              </div>
            </div>

            {/* Subtle Bottom Prompt */}
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="absolute bottom-8 font-mono text-[10px] tracking-[0.28em] uppercase text-cream/70"
            >
              MUNSoc PESU-ECC &bull; Click to enter
            </motion.span>

            {/* Fine Golden Bottom Edge Seam Seen During Upward Sweep */}
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold-light/80 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </EntranceContext.Provider>
  );
}
