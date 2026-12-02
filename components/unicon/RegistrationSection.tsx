"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { siteConfig } from "@/data/config";

export function RegistrationSection() {
  const { isOpen, delegateUrl, delegationUrl, delegationQuota } =
    siteConfig.registration;

  return (
    <section
      id="registration"
      aria-labelledby="registration-heading"
      className="py-24 sm:py-32 px-6 sm:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-14 border-b border-[rgba(242,236,220,0.14)] items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
              Delegate Allocation
            </span>
            <h2
              id="registration-heading"
              data-split="words"
              className="type-h2 font-display text-[#F2ECDC]"
            >
              Claim Your Seat on the Floor
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F] border border-[rgba(214,169,79,0.34)] rounded-full px-4 py-2">
              {isOpen ? "Round I Portal Live" : "Allocation Rounds Opening Soon"}
            </span>
          </div>
        </div>

        {/* Asymmetric Dual Track Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-12 items-stretch">
          {/* Individual Delegate */}
          <article
            data-reveal="up"
            className="lg:col-span-5 rounded-3xl border border-[rgba(242,236,220,0.16)] bg-[rgba(25,32,17,0.45)] p-8 sm:p-10 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B9B29F] block">
                Track 01 / Solo Allocation
              </span>
              <h3 className="font-display text-3xl sm:text-4xl text-[#F2ECDC]">
                Individual Delegate
              </h3>
              <p className="font-sans text-sm sm:text-base text-[#B9B29F] leading-relaxed">
                For solo competitors seeking single-portfolio assignment across
                CCC, UNSC, UNODC, UNHRC, DISEC, or AIPPM.
              </p>

              <ul className="space-y-3 pt-2 text-sm font-sans text-[#F2ECDC] border-t border-[rgba(242,236,220,0.12)]">
                <li className="flex items-center gap-3 pt-2">
                  <Check size={15} className="text-[#D6A94F] shrink-0" />
                  <span>Direct portfolio preference ranking</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={15} className="text-[#D6A94F] shrink-0" />
                  <span>Full conference kit, credential badge, and meals</span>
                </li>
                <li className="flex items-center gap-3">
                  <Check size={15} className="text-[#D6A94F] shrink-0" />
                  <span>Eligible for Best Delegate and Cash Honours</span>
                </li>
              </ul>
            </div>

            {isOpen && delegateUrl ? (
              <a
                href={delegateUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-fill=""
                data-magnetic="0.18"
                className="btn btn--brass w-fit"
              >
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">
                  <span>Register Individual</span>
                  <ArrowUpRight size={14} />
                </span>
              </a>
            ) : (
              <a
                href={`mailto:${siteConfig.socials.email}?subject=UniCon%202027%20Individual%20Delegate%20Desk`}
                data-fill=""
                className="btn btn--ghost w-fit whitespace-nowrap"
              >
                <span className="btn__fill" aria-hidden="true" />
                <span className="btn__label">
                  <span>Delegate Waitlist</span>
                  <ArrowUpRight size={14} />
                </span>
              </a>
            )}
          </article>

          {/* Institutional Delegation */}
          <article
            data-reveal="up"
            data-delay="0.08"
            className="lg:col-span-7 rounded-3xl border border-[rgba(214,169,79,0.45)] bg-[rgba(30,38,18,0.68)] p-8 sm:p-10 flex flex-col justify-between gap-8"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F]">
                  Track 02 / Contingent Slate
                </span>
                <span className="t-num font-mono text-xs uppercase tracking-[0.16em] text-[#11160B] bg-[#D6A94F] px-3 py-1 rounded-full font-medium">
                  {delegationQuota.min} to {delegationQuota.max} Delegates
                </span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl text-[#F2ECDC]">
                Institutional Delegation
              </h3>

              <p className="font-sans text-sm sm:text-base text-[#B9B29F] leading-relaxed max-w-xl">
                Coordinated contingent scoring for university and collegiate
                delegations competing for the UniCon 2027 Best Delegation
                trophy.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[rgba(242,236,220,0.14)]">
                <div>
                  <span className="t-num font-display text-3xl text-[#D6A94F] block">
                    {delegationQuota.min}
                  </span>
                  <span className="font-mono text-xs text-[#B9B29F]">
                    Minimum contingent size
                  </span>
                </div>
                <div>
                  <span className="t-num font-display text-3xl text-[#D6A94F] block">
                    {delegationQuota.max}
                  </span>
                  <span className="font-mono text-xs text-[#B9B29F]">
                    Maximum contingent cap
                  </span>
                </div>
                <div>
                  <span className="t-num font-display text-3xl text-[#D6A94F] block">
                    {delegationQuota.minPerCommittee}+
                  </span>
                  <span className="font-mono text-xs text-[#B9B29F]">
                    Required in every council
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {isOpen && delegationUrl ? (
                <a
                  href={delegationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-fill=""
                  data-magnetic="0.18"
                  className="btn btn--brass"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    <span>Register Delegation</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              ) : (
                <a
                  href={`mailto:${siteConfig.socials.email}?subject=UniCon%202027%20Head%20Delegate%20Contingent%20Desk`}
                  data-fill=""
                  className="btn btn--brass whitespace-nowrap"
                >
                  <span className="btn__fill" aria-hidden="true" />
                  <span className="btn__label">
                    <span>Contingent Desk</span>
                    <ArrowUpRight size={14} />
                  </span>
                </a>
              )}

              <Link
                href="/hall-of-fame"
                className="draw font-mono text-xs uppercase tracking-[0.16em] text-[#F2ECDC] hover:text-[#D6A94F] py-2"
              >
                Inspect Past Winners
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
