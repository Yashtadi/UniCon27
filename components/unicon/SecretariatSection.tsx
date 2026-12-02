"use client";

import Image from "next/image";
import { secretariatData } from "@/data/secretariat";

export function SecretariatSection() {
  return (
    <section
      id="secretariat"
      data-band="parchment"
      aria-labelledby="secretariat-heading"
      className="py-24 sm:py-32 px-6 sm:px-10 border-y border-[rgba(20,25,13,0.14)]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Manifesto */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="flex items-center gap-4">
            <div
              data-idle="orbit"
              data-idle-dur="44"
              className="w-12 h-12 rounded-full bg-[#14190D] border border-[rgba(20,25,13,0.2)] flex items-center justify-center shrink-0"
            >
              <Image
                src="/images/logos/UniCon.svg"
                alt=""
                width={26}
                height={22}
                className="w-6 h-6 object-contain"
              />
            </div>
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#3E481A] font-medium">
              Conference Directorate
            </span>
          </div>

          <h2
            id="secretariat-heading"
            data-split="words"
            className="type-h2 font-display text-[#14190D]"
          >
            Six Offices. One Protocol.
          </h2>

          <p className="font-sans text-base text-[#464D38] leading-relaxed max-w-md">
            Each office inside the UniCon 2027 Secretariat oversees debate
            continuity, Executive Board standards, and delegate logistics across
            both conference days.
          </p>

          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#3E481A] border-t border-[rgba(20,25,13,0.16)] pt-4">
            Individual officeholder announcements release alongside background
            guides.
          </p>
        </div>

        {/* Right Open Roster Ledger */}
        <div className="lg:col-span-7 border-t border-[rgba(20,25,13,0.18)] divide-y divide-[rgba(20,25,13,0.18)]">
          {secretariatData.map((officer, idx) => (
            <div
              key={officer.name}
              data-reveal="up"
              data-delay={String(idx * 0.04)}
              className="py-7 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group transition-transform duration-300 hover:translate-x-1.5"
            >
              <div className="flex items-center gap-5">
                <span className="t-num w-12 h-12 rounded-full border border-[rgba(20,25,13,0.22)] flex items-center justify-center font-mono text-xs font-medium tracking-wider text-[#14190D] group-hover:border-[#14190D] transition-colors shrink-0">
                  {officer.initials}
                </span>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#14190D] leading-tight">
                    {officer.name}
                  </h3>
                  <p className="font-sans text-sm text-[#464D38] mt-1">
                    {officer.portfolio}
                  </p>
                </div>
              </div>

              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#3E481A] sm:text-right">
                {officer.role}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
