"use client";

import { useState, useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Award, Medal, Star, Trophy } from "lucide-react";
import { awardsData, type ConferenceAward } from "@/data/awards";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

function getAwardBadgeStyle(awardName: string): string {
  const lower = awardName.toLowerCase();
  if (lower.includes("best delegation")) {
    return "bg-gold text-forest-dark font-semibold border border-gold-light";
  }
  if (lower.includes("best delegate")) {
    return "bg-forest text-cream-light font-semibold border border-forest-dark/20";
  }
  if (lower.includes("high commendation")) {
    return "bg-forest/15 text-forest-dark font-medium border border-forest/25";
  }
  return "bg-cream-paper text-charcoal font-medium border border-forest/15";
}

function ConferenceCard({ item }: { item: ConferenceAward }) {
  return (
    <div
      className={cn(
        "rounded-3xl p-7 sm:p-8 border transition-all duration-200 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)] flex flex-col justify-between h-full hover:-translate-y-0.5",
        item.isBestDelegation
          ? "bg-cream-light border-gold ring-1 ring-gold/40"
          : "bg-cream-light border-forest/15 hover:border-forest/35"
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-forest/12 text-forest-dark font-semibold">
            {item.year}
          </span>

          {item.isBestDelegation && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-gold text-forest-dark font-semibold">
              <Trophy size={12} />
              <span>Best Delegation</span>
            </span>
          )}
        </div>

        <h3 className="font-display text-3xl font-semibold text-forest-dark mb-1">
          {item.conference}
        </h3>
        {item.edition && (
          <p className="font-mono text-xs text-charcoal-muted uppercase tracking-wider mb-6">
            {item.edition}
          </p>
        )}

        <ul className="space-y-2.5">
          {item.awards.map((entry, idx) => (
            <li
              key={`${item.conference}-${entry.recipient}-${idx}`}
              className="flex items-center justify-between gap-3 py-2 border-b border-forest/10 last:border-b-0"
            >
              <span className="font-body text-sm sm:text-base font-medium text-charcoal">
                {entry.recipient}
              </span>
              <span
                className={cn(
                  "font-mono text-[11px] px-2.5 py-0.5 rounded-full shrink-0",
                  getAwardBadgeStyle(entry.award)
                )}
              >
                {entry.award}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function HallOfFameClient() {
  const [selectedYear, setSelectedYear] = useState<string>("All");

  const years = useMemo(() => {
    const uniqueYears = Array.from(new Set(awardsData.map((a) => a.year)));
    return ["All", ...uniqueYears];
  }, []);

  const filteredConferences = useMemo(() => {
    if (selectedYear === "All") return awardsData;
    return awardsData.filter((item) => item.year === selectedYear);
  }, [selectedYear]);

  const totalAwards = awardsData.reduce(
    (sum, conf) => sum + conf.awards.length,
    0
  );
  const bestDelegatesCount = awardsData.reduce(
    (sum, conf) =>
      sum +
      conf.awards.filter((a) => a.award.toLowerCase().includes("best delegate"))
        .length,
    0
  );
  const bestDelegationsCount = awardsData.filter(
    (c) => c.isBestDelegation
  ).length;

  return (
    <>
      {/* Summary Stats Strip */}
      <section className="bg-cream-paper py-12 px-6 border-b border-forest/15">
        <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { icon: Award, value: `${totalAwards}+`, label: "Total Honours", gold: false },
            { icon: Medal, value: `${awardsData.length}`, label: "Conferences", gold: false },
            { icon: Star, value: `${bestDelegatesCount}`, label: "Best Delegates", gold: false },
            { icon: Trophy, value: `${bestDelegationsCount}`, label: "Best Delegation", gold: true },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05, ease: EDITORIAL_EASE }}
                className={cn(
                  "bg-cream-light p-5 rounded-2xl border shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.06)] text-center",
                  stat.gold ? "border-gold/60" : "border-forest/15"
                )}
              >
                <Icon size={20} className="text-forest-dark mx-auto mb-2" />
                <span className="font-display text-3xl font-semibold text-forest-dark block">
                  {stat.value}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Filter & Trophy Grid */}
      <section className="py-20 px-6 bg-cream">
        <div className="mx-auto max-w-6xl">
          {/* Year Filter Pills with Shared Indicator */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
            {years.map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={cn(
                    "relative px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-wider transition-colors cursor-pointer",
                    isActive
                      ? "text-cream-light font-semibold"
                      : "bg-cream-light border border-forest/20 text-forest-dark hover:bg-forest/12 font-medium"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="awardsYearPill"
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="absolute inset-0 rounded-full bg-forest shadow-sm"
                    />
                  )}
                  <span className="relative z-10">
                    {year === "All" ? "All Years" : year}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Filtered Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedYear}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              {filteredConferences.map((item) => (
                <ConferenceCard
                  key={`${item.year}-${item.conference}`}
                  item={item}
                />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
