import { Shirt, Clock, AlertCircle } from "lucide-react";
import { siteConfig } from "@/data/config";

export function ScheduleAttireSection() {
  return (
    <section className="py-24 px-6 bg-cream-light border-b border-charcoal/10">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-forest font-mono text-xs uppercase tracking-widest block mb-2 font-semibold">
            Protocols &amp; Schedule
          </span>
          <h2 className="font-display text-4xl sm:text-6xl text-forest-dark font-light mb-4">
            Attire &amp; Itinerary
          </h2>
          <p className="font-body text-charcoal-muted text-sm sm:text-base leading-relaxed">
            UniCon observes formal diplomatic dress codes across both conference days.
          </p>
        </div>

        {/* Attire Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Day 1: Indian Formals */}
          <div className="bg-cream-paper rounded-3xl p-8 border border-charcoal/10 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-charcoal/10 mb-6">
                <div>
                  <span className="font-mono text-xs text-forest uppercase tracking-wider block">
                    Saturday &bull; February 6, 2027
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-forest-dark mt-1">
                    Day One
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-forest/10 flex items-center justify-center text-forest">
                  <Shirt size={22} />
                </div>
              </div>

              <div className="space-y-3 font-body text-sm text-charcoal">
                <div className="flex items-baseline justify-between py-2 border-b border-charcoal/5">
                  <span className="text-charcoal-muted font-medium">Mandatory Attire</span>
                  <span className="font-semibold text-forest text-base">
                    {siteConfig.event.dressCode.day1}
                  </span>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed pt-2">
                  Traditional formal attire including Kurtas, Sarees, Bandhgalas, or formal Indian ethnic wear representing parliamentary and cultural dignity.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-charcoal/10 mt-6 font-mono text-xs text-charcoal-muted flex items-center gap-1.5">
              <Clock size={13} className="text-forest" />
              <span>Reporting: 08:30 AM IST</span>
            </div>
          </div>

          {/* Day 2: Western Formals */}
          <div className="bg-cream-paper rounded-3xl p-8 border border-charcoal/10 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-charcoal/10 mb-6">
                <div>
                  <span className="font-mono text-xs text-forest uppercase tracking-wider block">
                    Sunday &bull; February 7, 2027
                  </span>
                  <h3 className="font-display text-3xl font-semibold text-forest-dark mt-1">
                    Day Two
                  </h3>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-forest/10 flex items-center justify-center text-forest">
                  <Shirt size={22} />
                </div>
              </div>

              <div className="space-y-3 font-body text-sm text-charcoal">
                <div className="flex items-baseline justify-between py-2 border-b border-charcoal/5">
                  <span className="text-charcoal-muted font-medium">Mandatory Attire</span>
                  <span className="font-semibold text-forest text-base">
                    {siteConfig.event.dressCode.day2}
                  </span>
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed pt-2">
                  Formal western suits, blazers, formal trousers, formal shirts, ties, and western business formals fitting international UN protocol.
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-charcoal/10 mt-6 font-mono text-xs text-charcoal-muted flex items-center gap-1.5">
              <Clock size={13} className="text-forest" />
              <span>Reporting: 08:30 AM IST</span>
            </div>
          </div>
        </div>

        {/* Schedule Notice Banner (Releasing 48 hours prior) */}
        <div className="rounded-2xl bg-forest text-cream-light p-6 sm:p-8 border border-forest-dark/20 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-cream-light/15 flex items-center justify-center text-gold-light shrink-0">
            <AlertCircle size={20} />
          </div>
          <div>
            <span className="font-mono text-xs text-gold-light uppercase tracking-widest block font-semibold mb-0.5">
              Detailed Timeline Status
            </span>
            <p className="font-body text-sm text-cream-light/95 leading-relaxed">
              The detailed committee session timings, opening ceremony schedule, and delegate meals breakdown will be released <strong>48 hours prior to conference commencement</strong>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
