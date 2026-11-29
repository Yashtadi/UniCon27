import { Navigation, Train } from "lucide-react";
import { siteConfig } from "@/data/config";

export function VenueSection() {
  return (
    <section className="py-20 px-6 bg-cream-light border-t border-forest/15">
      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#3B421D_65%,_#2C331A_100%)] text-cream-light rounded-3xl p-8 sm:p-12 border border-gold/30 shadow-[0px_14px_34px_rgba(20,24,10,0.22)] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div
            className="absolute inset-0 tactile-grain pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-3 max-w-xl">
            <span className="text-gold-light font-mono text-xs uppercase tracking-[0.28em] block font-semibold">
              Official Conference Venue
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-cream font-medium">
              {siteConfig.event.venue.name}
            </h3>
            <p className="font-body text-xs sm:text-sm text-cream/90 leading-relaxed">
              {siteConfig.event.venue.address}
            </p>

            {/* Primary Transit Advantage */}
            <div className="inline-flex items-center gap-2 text-xs font-mono text-gold-light pt-1">
              <Train size={14} />
              <span>Metro Station Right Outside Campus</span>
            </div>
          </div>

          <a
            href={siteConfig.event.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 whitespace-nowrap inline-flex items-center gap-2 bg-gold text-forest-dark font-sans font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-gold-light hover:-translate-y-0.5 transition-all shadow-md shrink-0"
          >
            <Navigation size={15} />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
