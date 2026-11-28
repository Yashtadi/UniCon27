import { siteConfig } from "@/data/config";
import { User, Users, AlertTriangle, ArrowUpRight } from "lucide-react";

export function RegistrationSection() {
  const isRegistrationOpen = siteConfig.registration.isOpen;
  const delegateLink = siteConfig.registration.delegateUrl || "#";
  const delegationLink = siteConfig.registration.delegationUrl || "#";

  return (
    <section id="register" className="py-24 px-6 bg-cream-light scroll-mt-20">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-3 bg-forest/10 border border-forest/30 text-forest font-semibold">
            {isRegistrationOpen ? "Registrations Open" : "Registrations Opening Soon"}
          </div>
          <h2 className="font-display text-4xl sm:text-6xl text-forest-dark font-light mb-4">
            Conference Registration
          </h2>
          <p className="font-body text-charcoal-muted text-sm sm:text-base leading-relaxed">
            Apply independently as an Individual Delegate or register an official delegation representing your school or university.
          </p>
        </div>

        {/* Registration Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* 1. Individual Delegate */}
          <div className="bg-cream-paper rounded-3xl p-8 border border-charcoal/10 hover:border-forest/50 transition-all flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-forest/10 flex items-center justify-center text-forest mb-6">
                <User size={26} />
              </div>
              <span className="font-mono text-xs text-forest uppercase tracking-wider block mb-1 font-semibold">
                Single Delegate
              </span>
              <h3 className="font-display text-3xl font-semibold text-forest-dark mb-3">
                Individual Application
              </h3>
              <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                Apply as an independent delegate and select your top two committee preferences across our 6 chambers.
              </p>
            </div>

            <div>
              {isRegistrationOpen && siteConfig.registration.delegateUrl ? (
                <a
                  href={delegateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 px-6 rounded-full font-body text-xs font-semibold uppercase tracking-wider bg-forest text-cream hover:bg-forest-dark transition-colors shadow-sm"
                >
                  <span>Proceed to Payment</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <div className="p-4 rounded-2xl bg-cream border border-charcoal/10 text-center font-mono text-xs text-charcoal-muted">
                  Round 1 Delegate Registrations Opening Soon
                </div>
              )}
            </div>
          </div>

          {/* 2. Institutional Delegation */}
          <div className="bg-cream-paper rounded-3xl p-8 border border-charcoal/10 hover:border-gold/60 transition-all flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-gold/15 flex items-center justify-center text-forest mb-6">
                <Users size={26} />
              </div>
              <span className="font-mono text-xs text-forest uppercase tracking-wider block mb-1 font-semibold">
                Institutional Contingent
              </span>
              <h3 className="font-display text-3xl font-semibold text-forest-dark mb-3">
                Delegation Application
              </h3>
              <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-4">
                Register a contingent representing your university or school competing for the UniCon 2027 Best Delegation Trophy.
              </p>

              {/* Crucial Delegation Rule */}
              <div className="p-3.5 rounded-2xl bg-cream border border-gold/40 text-xs text-charcoal-muted mb-6 flex items-start gap-2.5">
                <AlertTriangle size={16} className="text-gold shrink-0 mt-0.5" />
                <span>
                  <strong>Requirement:</strong> {siteConfig.registration.delegationQuota.min} to {siteConfig.registration.delegationQuota.max} delegates, with at least {siteConfig.registration.delegationQuota.minPerCommittee} delegate represented in each of the 6 committees.
                </span>
              </div>
            </div>

            <div>
              {isRegistrationOpen && siteConfig.registration.delegationUrl ? (
                <a
                  href={delegationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-1.5 py-3.5 px-6 rounded-full font-body text-xs font-semibold uppercase tracking-wider bg-gold text-forest-dark hover:bg-gold-light transition-colors shadow-sm"
                >
                  <span>Register Delegation</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <div className="p-4 rounded-2xl bg-cream border border-charcoal/10 text-center font-mono text-xs text-charcoal-muted">
                  Delegation Registration Link Opening Soon
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
