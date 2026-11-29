"use client";

import { motion } from "framer-motion";
import { FolderOpen, ShieldCheck, ArrowUpRight, Download } from "lucide-react";
import { siteConfig } from "@/data/config";
import {
  EDITORIAL_EASE,
  StaggeredHeadline,
} from "@/components/motion/MotionPrimitives";

export function ResourcesSection() {
  const bgGuidesHref =
    siteConfig.resources.backgroundGuidesUrl || "#background-guides-drive";
  const isBgGuidesExternal = Boolean(siteConfig.resources.backgroundGuidesUrl);

  const equityHref =
    siteConfig.resources.equityPolicyUrl || "#equity-policy-download";
  const isEquityExternal = Boolean(siteConfig.resources.equityPolicyUrl);

  return (
    <section className="relative py-24 px-6 bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream overflow-hidden">
      <div
        className="absolute inset-0 tactile-grain pointer-events-none z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Title Column */}
        <div className="lg:col-span-5 space-y-4">
          <span className="text-gold-light font-mono text-xs uppercase tracking-[0.3em] block font-semibold">
            Preparation Material
          </span>
          <StaggeredHeadline
            text="Delegate Resources"
            className="font-display text-4xl sm:text-6xl text-cream font-light leading-[1.05]"
          />
          <p className="font-body text-cream/90 text-sm sm:text-base leading-relaxed">
            Access committee background guides, Rules of Procedure, and conduct standards for UniCon 2027.
          </p>
        </div>

        {/* Right Horizontal Resource Rows */}
        <div className="lg:col-span-7 space-y-5">
          {/* 1. Background Guides (Google Drive Link) */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
            className="bg-cream-light text-charcoal rounded-3xl p-6 sm:p-8 shadow-[0px_10px_28px_rgba(18,22,9,0.24)] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4 max-w-md">
              <div className="w-12 h-12 rounded-2xl bg-forest/15 flex items-center justify-center text-forest-dark shrink-0">
                <FolderOpen size={22} />
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-forest-dark mb-1">
                  Background Guide
                </h3>
                <p className="font-body text-sm text-charcoal-muted leading-relaxed">
                  Study guides and research resources for all 6 committees in one shared Drive folder.
                </p>
              </div>
            </div>

            <a
              href={bgGuidesHref}
              target={isBgGuidesExternal ? "_blank" : undefined}
              rel={isBgGuidesExternal ? "noopener noreferrer" : undefined}
              className="whitespace-nowrap inline-flex items-center justify-center gap-2 bg-gold text-forest-dark font-sans text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded-full hover:bg-gold-light hover:-translate-y-0.5 transition-all shadow-sm shrink-0"
            >
              <span>Open Drive</span>
              <ArrowUpRight size={14} />
            </a>
          </motion.div>

          {/* 2. Equity & Conduct Policy */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EDITORIAL_EASE }}
            className="bg-cream-light text-charcoal rounded-3xl p-6 sm:p-8 shadow-[0px_10px_28px_rgba(18,22,9,0.24)] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4 max-w-md">
              <div className="w-12 h-12 rounded-2xl bg-forest/15 flex items-center justify-center text-forest-dark shrink-0">
                <ShieldCheck size={22} />
              </div>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-forest-dark mb-1">
                  Equity &amp; Conduct Policy
                </h3>
                <p className="font-body text-sm text-charcoal-muted leading-relaxed">
                  Standards ensuring an inclusive, safe, and respectful environment across all committees.
                </p>
              </div>
            </div>

            <a
              href={equityHref}
              target={isEquityExternal ? "_blank" : undefined}
              rel={isEquityExternal ? "noopener noreferrer" : undefined}
              className="whitespace-nowrap inline-flex items-center justify-center gap-2 bg-forest text-cream-light font-sans text-xs font-semibold uppercase tracking-wider py-3.5 px-6 rounded-full hover:bg-forest-dark hover:-translate-y-0.5 transition-all shadow-sm shrink-0"
            >
              <Download size={14} />
              <span>Equity Policy (PDF)</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
