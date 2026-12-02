"use client";

import { ArrowUpRight, MapPin, Train } from "lucide-react";
import { siteConfig } from "@/data/config";

export function VenueSection() {
  return (
    <section
      id="venue"
      data-band="parchment"
      aria-labelledby="venue-heading"
      className="py-24 sm:py-32 px-6 sm:px-10 border-t border-[rgba(20,25,13,0.14)]"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#3E481A] font-medium block">
            Campus Arrival | Bengaluru
          </span>

          <h2
            id="venue-heading"
            data-split="words"
            className="type-h2 font-display text-[#14190D]"
          >
            {siteConfig.event.venue.name}
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#464D38] max-w-xl leading-relaxed flex items-start gap-3">
            <MapPin size={20} className="text-[#3E481A] shrink-0 mt-1" />
            <span>{siteConfig.event.venue.address}</span>
          </p>
        </div>

        <div className="lg:col-span-3 space-y-6 border-t lg:border-t-0 lg:border-l border-[rgba(20,25,13,0.16)] pt-6 lg:pt-0 lg:pl-8">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#3E481A] font-medium flex items-center gap-2">
              <Train size={15} />
              <span>Metro Proximity</span>
            </span>
            <p className="font-sans text-sm text-[#464D38] leading-relaxed">
              Served directly by Namma Metro Yellow Line right outside the campus
              entrance on Hosur Road.
            </p>
          </div>

          <a
            href={siteConfig.event.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-fill=""
            data-magnetic="0.2"
            className="btn btn--dark w-fit whitespace-nowrap"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">
              <span>Open Campus Coordinates</span>
              <ArrowUpRight size={14} />
            </span>
          </a>
        </div>

        {/* Architectural Transit Meridian Diagram Plate */}
        <div className="lg:col-span-3 hidden sm:flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[260px] rounded-2xl border border-[rgba(20,25,13,0.18)] bg-[#E6DEC8] p-5 space-y-3">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#3E481A]">
              <span>PESU-ECC</span>
              <span>SECTOR VII</span>
            </div>
            <svg
              viewBox="0 0 220 130"
              aria-hidden="true"
              className="w-full h-auto text-[#14190D]"
              fill="none"
            >
              <line x1="16" y1="98" x2="204" y2="34" stroke="#967229" strokeWidth="1.5" strokeDasharray="4 4" />
              <line x1="22" y1="22" x2="198" y2="22" stroke="currentColor" strokeOpacity="0.16" />
              <line x1="22" y1="108" x2="198" y2="108" stroke="currentColor" strokeOpacity="0.16" />
              <line x1="110" y1="14" x2="110" y2="116" stroke="currentColor" strokeOpacity="0.14" />
              <circle cx="110" cy="66" r="32" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1" />
              <circle cx="110" cy="66" r="14" stroke="#3E481A" strokeWidth="1.5" />
              <circle cx="110" cy="66" r="4" fill="#967229" />
              <circle cx="62" cy="82" r="4.5" fill="#14190D" />
              <text x="20" y="74" fill="#3E481A" fontSize="8" fontFamily="monospace" letterSpacing="1">
                YELLOW LINE
              </text>
              <text x="128" y="60" fill="#14190D" fontSize="8" fontFamily="monospace" letterSpacing="1">
                CAMPUS GATE
              </text>
            </svg>
            <div className="flex items-center justify-between border-t border-[rgba(20,25,13,0.14)] pt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#464D38]">
              <span>Hosur Rd</span>
              <span>Feb 6-7, 2027</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
