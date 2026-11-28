import Link from "next/link";
import { committeesData } from "@/data/committees";
import { ArrowRight, Shield } from "lucide-react";

export function CommitteesSection() {
  return (
    <section id="committees" className="py-24 px-6 bg-cream-light scroll-mt-20">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 border border-forest/20 bg-forest/5 px-3 py-1 rounded-full text-forest font-mono text-xs uppercase tracking-widest mb-4">
            <Shield size={12} />
            <span>Deliberation Chambers</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-forest-dark font-light mb-4">
            The 6 Committees
          </h2>
          <p className="font-body text-charcoal-muted text-sm sm:text-base leading-relaxed">
            From fast-paced continuous crisis management to international disarmament and Indian parliamentary politics, each chamber is structured for rigorous diplomatic discourse.
          </p>
        </div>

        {/* 6 Committees Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {committeesData.map((committee) => (
            <div
              key={committee.abbreviation}
              className="bg-cream-paper rounded-3xl p-8 border border-charcoal/10 hover:border-forest/50 transition-all duration-300 flex flex-col justify-between shadow-xs hover:shadow-md group"
            >
              <div>
                {/* Header row: Abbreviation & Badge */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-sm tracking-widest text-forest font-bold bg-forest/10 px-3 py-1 rounded-full">
                    {committee.abbreviation}
                  </span>
                  {committee.badge && (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-charcoal-muted">
                      {committee.badge}
                    </span>
                  )}
                </div>

                {/* Committee Full Name */}
                <h3 className="font-display text-2xl font-semibold text-forest-dark mb-4 leading-snug group-hover:text-forest transition-colors">
                  {committee.name}
                </h3>

                {/* Description */}
                <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                  {committee.description}
                </p>
              </div>

              {/* Action Link */}
              <div className="pt-4 border-t border-charcoal/10">
                <Link
                  href="/#register"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-forest hover:text-forest-dark transition-colors"
                >
                  <span>Apply for {committee.abbreviation}</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
