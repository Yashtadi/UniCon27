"use client";

import { useState } from "react";
import { siteConfig } from "@/data/config";

const days = [
  {
    id: "day1",
    num: "Day 01",
    date: siteConfig.event.dates.startDate,
    attire: siteConfig.event.dressCode.day1,
    summary:
      "Delegations convene at Electronic City Campus in formal Indian wear for check-in, the opening gavel, and initial bloc negotiations.",
    blocks: [
      { time: "08:30 IST", item: "Check-in and Credentials Verification" },
      { time: "09:30 IST", item: "Opening Ceremony and Keynote" },
      { time: "11:00 IST", item: "Committee Sessions I and II" },
      { time: "17:00 IST", item: "Crisis Communiqué Filing and Adjourn" },
    ],
  },
  {
    id: "day2",
    num: "Day 02",
    date: siteConfig.event.dates.endDate,
    attire: siteConfig.event.dressCode.day2,
    summary:
      "Full business attire across working paper amendments, voting bloc procedures, and the closing Valedictory ceremony.",
    blocks: [
      { time: "09:00 IST", item: "Council Roll Call and Working Papers" },
      { time: "11:30 IST", item: "Draft Resolution Amendments" },
      { time: "14:30 IST", item: "Voting Procedure and Closure of Debate" },
      { time: "17:00 IST", item: "Valedictory, Gavels, and Prize Distribution" },
    ],
  },
] as const;

export function ScheduleAttireSection() {
  const [activeId, setActiveId] = useState<"day1" | "day2">("day1");
  const current = days.find((d) => d.id === activeId) ?? days[0];

  return (
    <section
      id="protocol"
      aria-labelledby="protocol-heading"
      className="py-24 sm:py-32 px-6 sm:px-10 border-b border-[rgba(242,236,220,0.14)]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Day Switcher & Attire Directive */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
              Conference Protocol
            </span>
            <h2
              id="protocol-heading"
              data-split="words"
              className="type-h2 font-display text-[#F2ECDC]"
            >
              Two Days. Strict Decorum.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Conference schedule day toggle"
            className="inline-flex rounded-full border border-[rgba(242,236,220,0.18)] p-1.5 bg-[rgba(17,22,11,0.5)]"
          >
            {days.map((d) => {
              const selected = d.id === activeId;
              return (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(d.id)}
                  className={`px-5 py-2.5 min-h-[40px] rounded-full font-mono text-xs uppercase tracking-[0.16em] transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-[#D6A94F] text-[#11160B] font-medium hover:bg-[#E8C574] hover:-translate-y-0.5"
                      : "text-[#B9B29F] hover:text-[#F2ECDC] hover:bg-[rgba(242,236,220,0.08)]"
                  }`}
                >
                  {d.num}
                </button>
              );
            })}
          </div>

          <div className="space-y-3 pt-2 border-t border-[rgba(242,236,220,0.14)]">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B9B29F] block">
              {current.date}
            </span>
            <p className="font-display text-3xl sm:text-4xl text-[#D6A94F]">
              {current.attire}
            </p>
            <p className="font-sans text-sm sm:text-base text-[#B9B29F] leading-relaxed">
              {current.summary}
            </p>
          </div>
        </div>

        {/* Right Timeline Matrix */}
        <div className="lg:col-span-7 border-t border-[rgba(242,236,220,0.16)] divide-y divide-[rgba(242,236,220,0.16)]">
          {current.blocks.map((block) => (
            <div
              key={`${current.id}-${block.time}`}
              className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 group transition-transform duration-300 hover:translate-x-1.5"
            >
              <span className="t-num font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F] shrink-0">
                {block.time}
              </span>
              <span className="font-display text-2xl sm:text-3xl text-[#F2ECDC] group-hover:text-[#E8C574] transition-colors">
                {block.item}
              </span>
            </div>
          ))}

          <div className="py-5 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#B9B29F]">
            <span>Committee-wise exact break timings circulate with Study Guides.</span>
            <span className="text-[#D6A94F]">Protocol Active</span>
          </div>
        </div>
      </div>
    </section>
  );
}
