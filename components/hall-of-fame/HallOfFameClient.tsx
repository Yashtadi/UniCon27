"use client";

import { useState, useMemo } from "react";
import { Award, Medal, Star, Trophy } from "lucide-react";
import { awardsData, type ConferenceAward } from "@/data/awards";
import { cn } from "@/lib/utils";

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
  return "bg-cream-paper text-charcoal-muted border border-forest/15";
}

function ConferenceCard({ item }: { item: ConferenceAward }) {
  return (
    <div
      className={cn(
        "rounded-3xl p-7 sm:p-8 border transition-all shadow-xs flex flex-col justify-between",
        item.isBestDelegation
          ? "bg-cream-light border-gold/60 ring-1 ring-gold/30"
          : "bg-cream-light border-forest/15 hover:border-forest/35"
      )}
    >
      <div>
        {/* Top Row: Year + Best Delegation Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-forest/10 text-forest font-semibold">
            {item.year}
          </span>

          {item.isBestDelegation && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-gold/25 text-forest-dark border border-gold/50 font-semibold">
              <Trophy size={12} className="text-forest-dark" />
              <span>Best Delegation</span>
            </span>
          )}
        </div>

        {/* Conference Title & Edition */}
        <h3 className="font-display text-3xl font-semibold text-forest-dark mb-1">
          {item.conference}
        </h3>
        {item.edition && (
          <p className="font-mono text-xs text-charcoal-muted uppercase tracking-wider mb-6">
            {item.edition}
          </p>
        )}

        {/* Awards List */}
        <ul className="space-y-2.5">
          {item.awards.map((entry, idx) => (
            <li
              key={`${item.conference}-${entry.recipient}-${idx}`}
              className="flex items-center justify-between gap-3 py-2 border-b border-forest/10 last:border-b-0"
            >
              <span className="font-body text-sm font-medium text-charcoal">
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
          <div className="bg-cream-light p-5 rounded-2xl border border-forest/15 text-center">
            <Award size={20} className="text-forest mx-auto mb-2" />
            <span className="font-display text-3xl font-semibold text-forest-dark block">
              {totalAwards}+
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted">
              Total Honours
            </span>
          </div>

          <div className="bg-cream-light p-5 rounded-2xl border border-forest/15 text-center">
            <Medal size={20} className="text-forest mx-auto mb-2" />
            <span className="font-display text-3xl font-semibold text-forest-dark block">
              {awardsData.length}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted">
              Conferences
            </span>
          </div>

          <div className="bg-cream-light p-5 rounded-2xl border border-forest/15 text-center">
            <Star size={20} className="text-forest mx-auto mb-2" />
            <span className="font-display text-3xl font-semibold text-forest-dark block">
              {bestDelegatesCount}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted">
              Best Delegates
            </span>
          </div>

          <div className="bg-cream-light p-5 rounded-2xl border border-gold/50 text-center">
            <Trophy size={20} className="text-forest-dark mx-auto mb-2" />
            <span className="font-display text-3xl font-semibold text-forest-dark block">
              {bestDelegationsCount}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted">
              Best Delegation
            </span>
          </div>
        </div>
      </section>

      {/* Filter & Trophy Grid */}
      <section className="py-20 px-6 bg-cream">
        <div className="mx-auto max-w-6xl">
          {/* Year Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
            {years.map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  onClick={() => setSelectedYear(year)}
                  className={cn(
                    "px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer",
                    isActive
                      ? "bg-forest text-cream-light shadow-sm font-semibold"
                      : "bg-cream-light border border-forest/20 text-forest-dark hover:bg-forest/10"
                  )}
                >
                  {year === "All" ? "All Years" : year}
                </button>
              );
            })}
          </div>

          {/* Conference Awards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredConferences.map((item) => (
              <ConferenceCard
                key={`${item.year}-${item.conference}`}
                item={item}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
