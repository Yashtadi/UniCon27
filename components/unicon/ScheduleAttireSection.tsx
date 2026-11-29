"use client";

import { motion } from "framer-motion";
import { Clock, AlertCircle } from "lucide-react";
import { siteConfig } from "@/data/config";
import {
  EDITORIAL_EASE,
  StaggeredHeadline,
} from "@/components/motion/MotionPrimitives";

const days = [
  {
    index: "01",
    date: "Saturday • February 6, 2027",
    title: "Day One",
    attire: siteConfig.event.dressCode.day1,
    description:
      "Traditional formal attire including Kurtas, Sarees, Bandhgalas, or formal Indian ethnic wear.",
    reporting: "08:30 AM IST",
  },
  {
    index: "02",
    date: "Sunday • February 7, 2027",
    title: "Day Two",
    attire: siteConfig.event.dressCode.day2,
    description:
      "Formal western suits, blazers, formal trousers, formal shirts, ties, and business formals.",
    reporting: "08:30 AM IST",
  },
];

export function ScheduleAttireSection() {
  return (
    <section className="py-24 px-6 bg-cream-light border-b border-forest/15">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Sticky Editorial Column */}
        <div className="lg:col-span-5 space-y-5 lg:sticky lg:top-28">
          <span className="text-forest font-mono text-xs uppercase tracking-[0.3em] block font-semibold">
            Protocols &amp; Schedule
          </span>
          <StaggeredHeadline
            text="Attire & Itinerary"
            className="font-display text-4xl sm:text-6xl text-forest-dark font-light leading-[1.05]"
          />
          <p className="font-body text-charcoal-muted text-sm sm:text-base leading-relaxed">
            UniCon observes distinct diplomatic dress codes across both days of the conference.
          </p>

          {/* Integrated 48h Timeline Note */}
          <div className="pt-4">
            <div className="rounded-2xl bg-cream p-5 border-l-4 border-forest flex items-start gap-3.5">
              <AlertCircle size={18} className="text-forest shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono text-[11px] text-forest-dark uppercase tracking-wider font-semibold block">
                  Itinerary Status
                </span>
                <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  Full session timings, ceremony schedules, and meals breakdown release{" "}
                  <strong className="text-charcoal font-semibold">48 hours prior</strong>{" "}
                  to conference commencement.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Editorial Ledger Rows (No Identical Card Boxes) */}
        <div className="lg:col-span-7 divide-y divide-forest/20 border-t border-b border-forest/20">
          {days.map((day, idx) => (
            <motion.div
              key={day.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EDITORIAL_EASE }}
              className="py-8 sm:py-10 flex flex-col sm:flex-row sm:items-start justify-between gap-6"
            >
              <div className="flex items-baseline gap-5">
                <span className="font-display text-3xl sm:text-4xl font-light text-forest">
                  {day.index}
                </span>
                <div className="space-y-2 max-w-md">
                  <span className="font-mono text-xs text-forest uppercase tracking-wider block font-medium">
                    {day.date}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-semibold text-forest-dark">
                    {day.title} — {day.attire}
                  </h3>
                  <p className="font-body text-sm text-charcoal-muted leading-relaxed">
                    {day.description}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-forest-dark bg-cream px-3.5 py-1.5 rounded-full border border-forest/15 shrink-0 self-start">
                <Clock size={13} className="text-forest" />
                <span>{day.reporting}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
