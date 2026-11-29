"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { committeesData } from "@/data/committees";
import {
  EDITORIAL_EASE,
  StaggeredHeadline,
} from "@/components/motion/MotionPrimitives";

export function CommitteesSection() {
  return (
    <section id="committees" className="py-24 px-6 bg-cream-light scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        {/* Clean Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-forest font-semibold block mb-2">
            UniCon 2027
          </span>
          <StaggeredHeadline
            text="Committees"
            className="font-display text-4xl sm:text-6xl text-forest-dark font-light mb-3"
          />
          <p className="font-body text-charcoal-muted text-sm sm:text-base">
            Six committees across international security, human rights, crisis, and Indian politics.
          </p>
        </div>

        {/* Simple, Logo-First Committee Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {committeesData.map((committee, index) => (
            <motion.div
              key={committee.abbreviation}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.055, ease: EDITORIAL_EASE }}
              className="group bg-cream rounded-3xl p-8 border border-forest/15 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)] hover:-translate-y-1 hover:border-forest/40 transition-all duration-300 flex flex-col items-center text-center justify-between"
            >
              <div className="flex flex-col items-center">
                {/* Dark Olive Medallion holding Cream SVG Committee Emblem */}
                <div className="w-28 h-28 rounded-full bg-[radial-gradient(circle_at_top,_#636B33_0%,_#2C331A_100%)] p-5 mb-6 flex items-center justify-center border border-gold/40 shadow-sm group-hover:scale-105 transition-transform duration-300">
                  <Image
                    src={committee.logo}
                    alt={`${committee.abbreviation} emblem`}
                    width={84}
                    height={84}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Abbreviation */}
                <span className="font-mono text-xs tracking-[0.28em] uppercase text-forest font-bold mb-1.5">
                  {committee.abbreviation}
                </span>

                {/* Committee Full Name */}
                <h3 className="font-display text-2xl sm:text-[1.65rem] font-semibold text-forest-dark leading-snug">
                  {committee.name}
                </h3>
              </div>

              {/* Clean Footer Action */}
              <div className="pt-6 mt-6 border-t border-forest/10 w-full flex justify-center">
                <Link
                  href="/#register"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark hover:text-forest transition-colors"
                >
                  <span>Apply</span>
                  <ArrowRight
                    size={13}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
