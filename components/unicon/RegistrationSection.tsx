"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/config";
import { User, Users, ArrowUpRight, Trophy, Check } from "lucide-react";
import {
  EDITORIAL_EASE,
  StaggeredHeadline,
} from "@/components/motion/MotionPrimitives";

export function RegistrationSection() {
  const delegateUrl = siteConfig.registration.delegateUrl || "#individual-registration";
  const delegationUrl = siteConfig.registration.delegationUrl || "#delegation-registration";
  const isDelegateExternal = Boolean(siteConfig.registration.delegateUrl);
  const isDelegationExternal = Boolean(siteConfig.registration.delegationUrl);
  const quota = siteConfig.registration.delegationQuota;

  return (
    <section id="register" className="py-24 px-6 bg-cream scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-forest font-semibold block mb-2">
            Conference Registration
          </span>
          <StaggeredHeadline
            text="Register for UniCon"
            className="font-display text-4xl sm:text-6xl text-forest-dark font-light mb-3"
          />
          <p className="font-body text-charcoal-muted text-sm sm:text-base leading-relaxed">
            Choose between an Individual Delegate application or an official Institutional Delegation.
          </p>
        </div>

        {/* Symmetrical Equal-Height Two-Track Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* 1. Individual Delegate (Warm Cream Card) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="bg-cream-light rounded-3xl p-8 sm:p-10 border border-forest/15 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-4 pb-6 mb-6 border-b border-forest/15">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-forest/12 flex items-center justify-center text-forest-dark shrink-0">
                    <User size={22} />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-forest uppercase tracking-wider block font-semibold">
                      Single Delegate
                    </span>
                    <h3 className="font-display text-3xl font-semibold text-forest-dark">
                      Individual Application
                    </h3>
                  </div>
                </div>
              </div>

              <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed mb-6">
                Apply independently and select your preferred committees across UniCon 2027&rsquo;s 6 offerings.
              </p>

              <ul className="space-y-3 mb-8 text-sm font-body text-charcoal">
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-forest shrink-0" />
                  <span>Full 2-day conference access (Feb 6–7, 2027)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-forest shrink-0" />
                  <span>Up to 2 committee &amp; portfolio preferences</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check size={16} className="text-forest shrink-0" />
                  <span>Eligible for all individual committee awards</span>
                </li>
              </ul>
            </div>

            <a
              href={delegateUrl}
              target={isDelegateExternal ? "_blank" : undefined}
              rel={isDelegateExternal ? "noopener noreferrer" : undefined}
              className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full font-sans text-xs font-semibold uppercase tracking-wider bg-forest text-cream-light hover:bg-forest-dark hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <span>Register Individual</span>
              <ArrowUpRight size={15} />
            </a>
          </motion.div>

          {/* 2. Institutional Delegation (Contrasting Forest Card) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream rounded-3xl p-8 sm:p-10 border border-gold/30 shadow-[0px_14px_34px_rgba(20,24,10,0.22)] flex flex-col justify-between"
          >
            <div
              className="absolute inset-0 tactile-grain pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-cream/15">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-gold/20 flex items-center justify-center text-gold-light shrink-0">
                    <Users size={22} />
                  </div>
                  <div>
                    <span className="font-mono text-[11px] text-gold-light uppercase tracking-wider block font-semibold">
                      Institutional Contingent
                    </span>
                    <h3 className="font-display text-3xl font-medium text-cream">
                      Delegation Application
                    </h3>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold-light font-medium">
                  <Trophy size={12} />
                  Best Delegation
                </span>
              </div>

              <p className="font-body text-sm sm:text-base text-cream/90 leading-relaxed mb-6">
                Represent your school or college contingent competing for the Best Delegation Trophy and ₹1,50,000+ prize pool.
              </p>

              {/* Clean Criteria Row */}
              <div className="rounded-2xl bg-forest-dark/55 border border-cream/15 p-5 mb-8">
                <span className="font-mono text-[11px] uppercase tracking-widest text-gold-light font-semibold block mb-3">
                  Delegation Criteria
                </span>
                <div className="grid grid-cols-3 gap-3 divide-x divide-cream/15 text-center">
                  <div className="px-1">
                    <span className="font-display text-2xl sm:text-3xl font-medium text-cream block">
                      {quota.min}–{quota.max}
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-cream/80 mt-0.5 block">
                      Delegates
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="font-display text-2xl sm:text-3xl font-medium text-cream block">
                      {quota.minPerCommittee}+
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-cream/80 mt-0.5 block">
                      Per Committee
                    </span>
                  </div>
                  <div className="px-1">
                    <span className="font-display text-2xl sm:text-3xl font-medium text-cream block">
                      6/6
                    </span>
                    <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-cream/80 mt-0.5 block">
                      Committees
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <a
              href={delegationUrl}
              target={isDelegationExternal ? "_blank" : undefined}
              rel={isDelegationExternal ? "noopener noreferrer" : undefined}
              className="relative z-10 w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full font-sans text-xs font-semibold uppercase tracking-wider bg-gold text-forest-dark hover:bg-gold-light hover:-translate-y-0.5 transition-all shadow-md"
            >
              <span>Register Delegation</span>
              <ArrowUpRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
