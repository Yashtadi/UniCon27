"use client";

import { useMemo, useState } from "react";
import { Award, Medal, Star, Trophy } from "lucide-react";
import { awardsData, type ConferenceAward } from "@/data/awards";

function getBadgeTone(awardName: string): string {
  const lower = awardName.toLowerCase();
  if (lower.includes("best delegation")) {
    return "bg-[#D6A94F] text-[#11160B] border-[#967229] font-semibold";
  }
  if (lower.includes("best delegate")) {
    return "bg-[#14190D] text-[#F2ECDC] border-[#14190D] font-medium";
  }
  if (lower.includes("high commendation")) {
    return "bg-[#3E481A] text-[#F2ECDC] border-[#3E481A] font-medium";
  }
  return "bg-[rgba(20,25,13,0.06)] text-[#14190D] border-[rgba(20,25,13,0.2)]";
}

function ConferenceLedgerCard({ item }: { item: ConferenceAward }) {
  return (
    <article
      className={`rounded-3xl p-7 sm:p-8 border transition-all duration-300 flex flex-col justify-between h-full hover:-translate-y-1 ${
        item.isBestDelegation
          ? "bg-[#FAF4E4] border-[#967229] shadow-[0_14px_32px_rgba(20,25,13,0.08)]"
          : "bg-[#F5EFE0] border-[rgba(20,25,13,0.16)] hover:border-[#14190D]"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="t-num font-mono text-xs uppercase tracking-[0.18em] px-3 py-1 rounded-full bg-[rgba(20,25,13,0.08)] text-[#14190D] font-medium">
            {item.year}
          </span>

          {item.isBestDelegation && (
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#D6A94F] text-[#11160B] font-semibold">
              <Trophy size={12} />
              <span>Best Delegation</span>
            </span>
          )}
        </div>

        <h3 className="font-display text-3xl text-[#14190D] mb-1">
          {item.conference}
        </h3>
        {item.edition && (
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#3E481A] mb-6">
            {item.edition}
          </p>
        )}

        <ul className="divide-y divide-[rgba(20,25,13,0.12)] border-t border-[rgba(20,25,13,0.12)]">
          {item.awards.map((entry, idx) => (
            <li
              key={`${item.conference}-${entry.recipient}-${idx}`}
              className="flex items-center justify-between gap-3 py-3"
            >
              <span className="font-sans text-sm sm:text-base font-medium text-[#14190D]">
                {entry.recipient}
              </span>
              <span
                className={`font-mono text-xs px-3 py-1 rounded-full border shrink-0 ${getBadgeTone(
                  entry.award
                )}`}
              >
                {entry.award}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function HallOfFameClient() {
  const [selectedYear, setSelectedYear] = useState<string>("All");

  const years = useMemo(() => {
    const unique = Array.from(new Set(awardsData.map((a) => a.year)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedYear === "All") return awardsData;
    return awardsData.filter((item) => item.year === selectedYear);
  }, [selectedYear]);

  const totalAwards = awardsData.reduce((sum, c) => sum + c.awards.length, 0);
  const bestDelegates = awardsData.reduce(
    (sum, c) =>
      sum + c.awards.filter((a) => a.award === "Best Delegate").length,
    0
  );
  const bestDelegations = awardsData.filter((c) => c.isBestDelegation).length;

  return (
    <section
      data-band="parchment"
      aria-labelledby="trophy-archive-heading"
      className="py-20 sm:py-28 px-6 sm:px-10 border-t border-[rgba(20,25,13,0.14)]"
    >
      <div className="mx-auto max-w-7xl space-y-16">
        {/* Metrics Hairline Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-y border-[rgba(20,25,13,0.18)]">
          <div className="py-6 px-4 sm:px-6 lg:pl-0 border-b lg:border-b-0 border-r border-[rgba(20,25,13,0.18)] space-y-1">
            <Award size={18} className="text-[#3E481A] mb-2" />
            <p className="t-num font-display text-4xl sm:text-5xl text-[#14190D]">
              {totalAwards}+
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#464D38]">
              Recorded Honours
            </p>
          </div>

          <div className="py-6 px-4 sm:px-6 border-b lg:border-b-0 lg:border-r border-[rgba(20,25,13,0.18)] space-y-1">
            <Medal size={18} className="text-[#3E481A] mb-2" />
            <p className="t-num font-display text-4xl sm:text-5xl text-[#14190D]">
              {bestDelegates}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#464D38]">
              Best Delegate Gavels
            </p>
          </div>

          <div className="py-6 px-4 sm:px-6 border-r border-[rgba(20,25,13,0.18)] space-y-1">
            <Trophy size={18} className="text-[#3E481A] mb-2" />
            <p className="t-num font-display text-4xl sm:text-5xl text-[#14190D]">
              {bestDelegations}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#464D38]">
              Best Delegation Trophy
            </p>
          </div>

          <div className="py-6 px-4 sm:px-6 lg:pr-0 space-y-1">
            <Star size={18} className="text-[#3E481A] mb-2" />
            <p className="t-num font-display text-4xl sm:text-5xl text-[#14190D]">
              {awardsData.length}
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#464D38]">
              Major Conferences
            </p>
          </div>
        </div>

        {/* Filter Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#3E481A] font-medium block mb-2">
              Delegation Ledger
            </span>
            <h2
              id="trophy-archive-heading"
              className="font-display text-3xl sm:text-5xl text-[#14190D]"
            >
              Circuit Victories
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter conference awards by year"
            className="flex flex-wrap gap-2"
          >
            {years.map((year) => {
              const isActive = selectedYear === year;
              return (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedYear(year)}
                  className={`t-num px-5 py-2.5 min-h-[40px] rounded-full font-mono text-xs uppercase tracking-[0.16em] transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#14190D] text-[#F2ECDC] border-[#14190D] font-medium shadow-md hover:bg-[#2B3418] hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg"
                      : "bg-transparent text-[#464D38] border-[rgba(20,25,13,0.24)] hover:bg-[rgba(20,25,13,0.1)] hover:border-[#14190D] hover:text-[#14190D] hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-sm"
                  }`}
                >
                  {year}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Masonry Conference Grid (Prevents blank card stretch) */}
        <div className="columns-1 lg:columns-2 gap-8 space-y-8">
          {filtered.map((conf) => (
            <div key={`${conf.year}-${conf.conference}`} className="break-inside-avoid">
              <ConferenceLedgerCard item={conf} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
