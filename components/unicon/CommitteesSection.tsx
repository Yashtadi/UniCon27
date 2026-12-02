"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { committeesData, type Committee } from "@/data/committees";
import { scrollToTarget } from "@/engine";

const tracks = [
  "All",
  "Crisis Committee",
  "Security Council",
  "General Assembly",
  "Human Rights",
  "Indian Committee",
] as const;

export function CommitteesSection() {
  const [filter, setFilter] = useState<string>("All");
  const [hovered, setHovered] = useState<Committee>(committeesData[0]);
  const [expanded, setExpanded] = useState<string | null>(null);

  const visible =
    filter === "All"
      ? committeesData
      : committeesData.filter((c) => c.type === filter);

  const toggleRow = (c: Committee) => {
    setHovered(c);
    setExpanded((prev) => (prev === c.abbreviation ? null : c.abbreviation));
  };

  const activeIdx =
    committeesData.findIndex((c) => c.abbreviation === hovered.abbreviation) +
    1;

  return (
    <section
      id="committees"
      aria-labelledby="committees-heading"
      className="pt-14 sm:pt-20 pb-24 sm:pb-28 px-6 sm:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Category Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[rgba(242,236,220,0.14)]">
          <div className="space-y-3 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
              2027 Committee Roster
            </span>
            <h2
              id="committees-heading"
              data-split="words"
              className="type-h2 font-display text-[#F2ECDC]"
            >
              Six Councils Convening
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter committees by type"
            className="flex flex-wrap gap-2"
          >
            {tracks.map((track) => {
              const active = filter === track;
              const short =
                track === "Crisis Committee"
                  ? "Crisis"
                  : track === "Security Council"
                    ? "Security"
                    : track === "General Assembly"
                      ? "GA"
                      : track === "Human Rights"
                        ? "Rights"
                        : track === "Indian Committee"
                          ? "Indian"
                          : "All";

              return (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(track)}
                  className={`px-4 py-2 min-h-[40px] rounded-full font-mono text-xs uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer border ${
                    active
                      ? "bg-[#D6A94F] text-[#11160B] border-[#D6A94F] font-medium shadow-md hover:bg-[#E8C574] hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg"
                      : "bg-transparent text-[#B9B29F] border-[rgba(242,236,220,0.22)] hover:bg-[#D6A94F]/15 hover:border-[#D6A94F] hover:text-[#F2ECDC] hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-md"
                  }`}
                >
                  {short}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Index + Sticky Procedural WebGL Intelligence Dossier Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4 items-start">
          {/* Index Rows */}
          <div className="lg:col-span-8 divide-y divide-[rgba(242,236,220,0.14)] border-b border-[rgba(242,236,220,0.14)]">
            {visible.map((c) => {
              const isOpen = expanded === c.abbreviation;
              const isHighlighted = hovered.abbreviation === c.abbreviation;

              return (
                <div
                  key={c.abbreviation}
                  onMouseEnter={() => setHovered(c)}
                  onFocus={() => setHovered(c)}
                  className="transition-colors duration-300"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`dossier-${c.abbreviation}`}
                    onClick={() => toggleRow(c)}
                    data-cursor={isOpen ? "Close" : "Inspect"}
                    className="w-full py-6 sm:py-7 text-left flex items-center justify-between gap-4 group cursor-pointer transition-transform duration-300 hover:translate-x-1.5"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                      <span
                        className={`t-num font-mono text-xs tracking-[0.2em] shrink-0 transition-colors ${
                          isHighlighted ? "text-[#D6A94F]" : "text-[#B9B29F]"
                        }`}
                      >
                        {c.index}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                          <span
                            className={`font-display text-3xl sm:text-4xl tracking-[-0.02em] transition-colors ${
                              isHighlighted
                                ? "text-[#D6A94F]"
                                : "text-[#F2ECDC] group-hover:text-[#D6A94F]"
                            }`}
                          >
                            {c.abbreviation}
                          </span>
                          <span className="font-sans text-sm sm:text-base text-[#B9B29F]">
                            {c.name}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <span className="hidden sm:inline font-mono text-xs uppercase tracking-[0.16em] text-[#B9B29F]">
                        {c.type}
                      </span>
                      <span
                        className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-[#D6A94F] border-[#D6A94F] text-[#11160B]"
                            : "border-[rgba(242,236,220,0.22)] text-[#F2ECDC] group-hover:border-[#D6A94F] group-hover:text-[#D6A94F]"
                        }`}
                      >
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      id={`dossier-${c.abbreviation}`}
                      className="pb-8 pl-0 sm:pl-12 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
                    >
                      <div className="sm:col-span-8 space-y-3">
                        <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-[#D6A94F]">
                          <span>{c.track}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="text-[#F2ECDC]">{c.quorum}</span>
                        </div>
                        <p className="font-sans text-sm sm:text-base text-[#B9B29F] leading-relaxed">
                          {c.mandate}
                        </p>
                      </div>

                      <div className="sm:col-span-4 flex sm:justify-end">
                        <button
                          type="button"
                          onClick={() => scrollToTarget("#registration")}
                          data-fill=""
                          className="btn btn--ghost !px-5 !py-2.5 !text-xs whitespace-nowrap"
                        >
                          <span className="btn__fill" aria-hidden="true" />
                          <span className="btn__label">
                            <span>Claim Seat</span>
                            <ArrowUpRight size={13} />
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Sticky Procedural WebGL Dossier Stage (Desktop) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-32 hidden lg:block">
            <div
              data-gl="procedural"
              data-gl-instant=""
              data-colors="#11160B,#434E21,#D6A94F"
              data-seed={String(hovered.seed)}
              className="relative rounded-2xl border border-[rgba(214,169,79,0.32)] p-7 min-h-[430px] flex flex-col justify-between bg-transparent overflow-hidden"
            >
              <div className="relative z-10 space-y-4">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F]">
                  <span>Docket {hovered.index} / 06</span>
                  <span>{hovered.abbreviation}</span>
                </div>

                {/* Docket indicator rail */}
                <div className="w-full h-px bg-[rgba(242,236,220,0.16)] overflow-hidden">
                  <div
                    className="h-full bg-[#D6A94F] transition-all duration-300"
                    style={{ width: `${(activeIdx / 6) * 100}%` }}
                  />
                </div>
              </div>

              <div className="relative z-10 my-5 flex items-center gap-5">
                <div className="w-24 h-24 rounded-full border border-[rgba(214,169,79,0.4)] flex items-center justify-center p-4 bg-[rgba(17,22,11,0.68)] backdrop-blur-md shrink-0">
                  <Image
                    src={hovered.logo}
                    alt={`${hovered.name} Seal`}
                    width={64}
                    height={64}
                    className="w-14 h-14 object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#D6A94F] block">
                    {hovered.type}
                  </span>
                  <p className="font-display text-2xl text-[#F2ECDC] leading-snug">
                    {hovered.name}
                  </p>
                </div>
              </div>

              <div className="relative z-10 space-y-3 border-t border-[rgba(242,236,220,0.18)] pt-4">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#E8C574]">
                  {hovered.track}
                </p>
                <p className="font-sans text-xs text-[#F2ECDC]/90 leading-relaxed">
                  {hovered.mandate}
                </p>
                <p className="font-mono text-xs text-[#B9B29F] pt-1">
                  {hovered.quorum}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
