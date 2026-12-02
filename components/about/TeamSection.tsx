"use client";

import { useState } from "react";
import { teamData, teamYears, type ClubMember, type TeamGroup } from "@/data/team";

const groupSections: { key: TeamGroup; title: string }[] = [
  { key: "presidents", title: "Presidency" },
  { key: "core", title: "Core Directorate" },
  { key: "members", title: "Delegate Corps" },
];

function MemberRow({ member }: { member: ClubMember }) {
  return (
    <div className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 border-b border-[rgba(20,25,13,0.14)] transition-transform duration-300 hover:translate-x-1">
      <div className="flex items-start sm:items-center gap-4 min-w-0">
        <span
          className="t-num w-11 h-11 rounded-full border border-[rgba(20,25,13,0.22)] flex items-center justify-center font-mono text-xs font-medium text-[#14190D] shrink-0"
          aria-hidden="true"
        >
          {member.code}
        </span>

        <div className="min-w-0">
          <p className="font-display text-xl sm:text-2xl text-[#14190D] leading-snug">
            {member.name}
          </p>
          {member.wing && (
            <p className="font-sans text-xs sm:text-sm text-[#464D38] mt-0.5">
              {member.wing}
            </p>
          )}
        </div>
      </div>

      <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#3E481A] sm:text-right pl-[60px] sm:pl-0 shrink-0">
        {member.role}
      </span>
    </div>
  );
}

export function TeamSection() {
  const [selectedYear, setSelectedYear] = useState<string>(teamYears[0]);
  const yearMembers = teamData.filter((m) => m.year === selectedYear);

  return (
    <section
      data-band="parchment"
      aria-labelledby="roster-heading"
      className="py-24 sm:py-28 px-6 sm:px-10 border-y border-[rgba(20,25,13,0.14)]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header & Academic Term Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-[rgba(20,25,13,0.16)]">
          <div className="space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#3E481A] font-medium block">
              Society Roster
            </span>
            <h2
              id="roster-heading"
              data-split="words"
              className="type-h2 font-display text-[#14190D]"
            >
              Leadership and Wings
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Select academic term roster"
            className="inline-flex flex-wrap gap-2"
          >
            {teamYears.map((year) => {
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

        {/* Grouped Wing Ledgers */}
        <div className="space-y-14 pt-12">
          {groupSections.map(({ key, title }) => {
            const members = yearMembers.filter((m) => m.group === key);
            if (members.length === 0) return null;

            return (
              <div
                key={`${selectedYear}-${key}`}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
              >
                <div className="lg:col-span-4 flex items-center justify-between lg:block border-b lg:border-b-0 border-[rgba(20,25,13,0.14)] pb-3 lg:pb-0">
                  <h3 className="font-display text-2xl sm:text-3xl text-[#14190D]">
                    {title}
                  </h3>
                  <span className="t-num font-mono text-xs uppercase tracking-[0.2em] text-[#3E481A] mt-1 block">
                    {members.length} {members.length === 1 ? "Unit" : "Units"}
                  </span>
                </div>

                <div className="lg:col-span-8 border-t border-[rgba(20,25,13,0.16)]">
                  {members.map((member, idx) => (
                    <MemberRow
                      key={`${member.year}-${member.name}-${idx}`}
                      member={member}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
