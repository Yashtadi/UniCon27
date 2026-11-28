"use client";

import { useState } from "react";
import { Users } from "lucide-react";
import { teamData, teamYears, type ClubMember, type TeamGroup } from "@/data/team";
import { cn } from "@/lib/utils";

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
    <div className="bg-cream rounded-2xl p-4 border border-forest/15 hover:border-forest/40 transition-all shadow-xs flex items-center gap-4">
      {/* Small Member Photo (or Initials Fallback) */}
      {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          className="w-14 h-14 rounded-full object-cover border-2 border-forest/25 shrink-0"
        />
      ) : (
        <div
          className="w-14 h-14 rounded-full bg-forest/15 border-2 border-forest/25 flex items-center justify-center font-display text-lg font-semibold text-forest-dark shrink-0"
          aria-hidden="true"
        >
          {getInitials(member.name)}
        </div>
      )}

      <div className="min-w-0">
        <h4 className="font-display text-xl font-semibold text-forest-dark truncate">
          {member.name}
        </h4>
        <p className="font-mono text-[11px] uppercase tracking-wider text-forest truncate">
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
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 border border-forest/20 bg-forest/5 px-3 py-1 rounded-full text-forest font-mono text-xs uppercase tracking-widest mb-4">
            <Users size={12} />
            <span>Society Leadership</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl font-light text-forest-dark mb-4">
            The Team
          </h2>
          <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
            Meet the presidents, core heads, and club members steering MUNSoc PESU-ECC across each academic term.
          </p>
        </div>

        {/* Year Toggle */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {teamYears.map((year) => {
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
                    : "bg-cream border border-forest/20 text-forest-dark hover:bg-forest/10"
                )}
              >
                {year}
              </button>
            );
          })}
        </div>

        {/* Grouped Sections: Presidents, Core, Club Members */}
        <div className="space-y-12">
          {groupSections.map(({ key, title }) => {
            const members = yearMembers.filter((m) => m.group === key);
            if (members.length === 0) return null;

            return (
              <div key={key}>
                <div className="flex items-center gap-4 mb-6">
                  <h3 className="font-display text-2xl sm:text-3xl font-medium text-forest-dark shrink-0">
                    {title}
                  </h3>
                  <div className="h-px flex-1 bg-forest/15" />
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
        </div>
      </div>
    </section>
  );
}
