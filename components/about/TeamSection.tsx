"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { teamData, teamYears, type ClubMember, type TeamGroup } from "@/data/team";
import { cn } from "@/lib/utils";
import {
  EDITORIAL_EASE,
  StaggeredHeadline,
} from "@/components/motion/MotionPrimitives";

const groupSections: { key: TeamGroup; title: string }[] = [
  { key: "presidents", title: "Presidents" },
  { key: "core", title: "Core" },
  { key: "members", title: "Club Members" },
];

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function MemberCard({ member }: { member: ClubMember }) {
  return (
    <div className="bg-cream rounded-2xl p-4 border border-forest/15 shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.06),0px_0px_0px_1px_rgba(25,28,33,0.04)] hover:-translate-y-0.5 hover:border-forest/40 transition-all duration-200 flex items-center gap-4">
      {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-forest/25 shrink-0"
        />
      ) : (
        <div
          className="w-14 h-14 rounded-full bg-forest text-cream flex items-center justify-center font-display text-lg font-semibold shrink-0"
          aria-hidden="true"
        >
          {getInitials(member.name)}
        </div>
      )}

      <div className="min-w-0">
        <h4 className="font-display text-xl font-semibold text-forest-dark truncate">
          {member.name}
        </h4>
        <p className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted truncate">
          {member.role}
        </p>
      </div>
    </div>
  );
}

export function TeamSection() {
  const [selectedYear, setSelectedYear] = useState<string>(teamYears[0]);

  const yearMembers = teamData.filter((m) => m.year === selectedYear);

  return (
    <section className="py-24 px-6 bg-cream-light border-b border-forest/15">
      <div className="mx-auto max-w-6xl">
        {/* Clean Editorial Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="font-mono text-xs text-forest uppercase tracking-[0.3em] font-semibold block mb-2">
            Society Roster
          </span>
          <StaggeredHeadline
            text="The Team"
            className="font-display text-4xl sm:text-6xl font-light text-forest-dark mb-4"
          />
          <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Meet the presidents, core heads, and club members of MUNSoc PESU-ECC across each academic term.
          </p>
        </div>

        {/* Interactive Year Toggle with Shared Pill Indicator */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {teamYears.map((year) => {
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
                    : "bg-cream border border-forest/20 text-forest-dark hover:bg-forest/12 font-medium"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="teamYearPill"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-forest shadow-sm -z-0"
                  />
                )}
                <span className="relative z-10">{year}</span>
              </button>
            );
          })}
        </div>

        {/* Smooth Transition Between Academic Years */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedYear}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="space-y-12"
          >
            {groupSections.map(({ key, title }) => {
              const members = yearMembers.filter((m) => m.group === key);
              if (members.length === 0) return null;

              return (
                <div key={key}>
                  <div className="flex items-center gap-4 mb-6">
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-forest-dark shrink-0">
                      {title}
                    </h3>
                    <div className="h-px flex-1 bg-forest/20" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {members.map((member) => (
                      <MemberCard
                        key={`${member.year}-${member.group}-${member.name}`}
                        member={member}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
