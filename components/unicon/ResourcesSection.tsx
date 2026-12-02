"use client";

import Link from "next/link";
import { ArrowUpRight, BookOpen, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/config";

export function ResourcesSection() {
  const hasGuides = Boolean(siteConfig.resources.backgroundGuidesUrl);
  const hasEquity = Boolean(siteConfig.resources.equityPolicyUrl);

  return (
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="py-20 sm:py-28 px-6 sm:px-10 border-b border-[rgba(242,236,220,0.14)] bg-[rgba(25,32,17,0.42)]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
              Delegate Repository
            </span>
            <h2
              id="resources-heading"
              data-split="words"
              className="type-h2 font-display text-[#F2ECDC]"
            >
              Briefings and Conduct
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#B9B29F] leading-relaxed max-w-md pt-1">
              Official background guides and the equity charter govern every
              council chamber on campus.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Background Guides */}
            <div
              data-reveal="up"
              className="rounded-2xl border border-[rgba(242,236,220,0.16)] bg-[rgba(17,22,11,0.58)] p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full border border-[rgba(214,169,79,0.4)] flex items-center justify-center text-[#D6A94F]">
                  <BookOpen size={17} />
                </div>
                <h3 className="font-display text-2xl text-[#F2ECDC]">
                  Background Guides
                </h3>
                <p className="font-sans text-sm text-[#B9B29F] leading-relaxed">
                  Study dossiers, portfolio matrices, and agenda briefs across all
                  six councils.
                </p>
              </div>

              {hasGuides ? (
                <a
                  href={siteConfig.resources.backgroundGuidesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-fill=""
                  className="btn btn--brass w-fit"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    <span>Open Drive Archive</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              ) : (
                <Link
                  href="/posts"
                  data-fill=""
                  className="btn btn--ghost w-fit whitespace-nowrap"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    <span>Read Briefings</span>
                    <ArrowUpRight size={14} />
                  </span>
                </Link>
              )}
            </div>

            {/* Equity Policy */}
            <div
              data-reveal="up"
              data-delay="0.08"
              className="rounded-2xl border border-[rgba(242,236,220,0.16)] bg-[rgba(17,22,11,0.58)] p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-full border border-[rgba(214,169,79,0.4)] flex items-center justify-center text-[#D6A94F]">
                  <ShieldCheck size={17} />
                </div>
                <h3 className="font-display text-2xl text-[#F2ECDC]">
                  Equity Policy Charter
                </h3>
                <p className="font-sans text-sm text-[#B9B29F] leading-relaxed">
                  Standards of parliamentary conduct, zero-tolerance grievance
                  protocol, and Equity Officer access.
                </p>
              </div>

              {hasEquity ? (
                <a
                  href={siteConfig.resources.equityPolicyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-fill=""
                  className="btn btn--brass w-fit"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    <span>Read Charter PDF</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              ) : (
                <a
                  href={`mailto:${siteConfig.socials.email}?subject=UniCon%202027%20Equity%20Policy%20Inquiry`}
                  data-fill=""
                  className="btn btn--ghost w-fit whitespace-nowrap"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    <span>Equity Office</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
