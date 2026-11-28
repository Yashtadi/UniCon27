import { MapPin, Navigation } from "lucide-react";
import { siteConfig } from "@/data/config";

export function VenueSection() {
  return (
    <section className="py-20 px-6 bg-cream-paper text-charcoal border-t border-forest/15">
      <div className="mx-auto max-w-5xl">
        <div className="bg-forest text-cream-light rounded-3xl p-8 sm:p-12 border border-forest-dark/20 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-gold-light font-mono text-xs uppercase tracking-widest block font-semibold">
              Official Conference Venue
            </span>
            <h3 className="font-display text-3xl sm:text-4xl text-cream-light font-medium">
              {siteConfig.event.venue.name}
            </h3>
            <p className="font-body text-xs sm:text-sm text-cream-light/90 leading-relaxed">
              {siteConfig.event.venue.address}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-cream-light/85 pt-1">
              <span>&bull; Air-Conditioned Simulation Chambers</span>
              <span>&bull; Campus Parking Available</span>
              <span>&bull; BMTC &amp; Metro Connectivity</span>
            </div>
          </div>

          <a
            href={siteConfig.event.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap inline-flex items-center gap-2 bg-cream-light text-forest-dark font-body font-semibold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full hover:bg-cream transition-all shadow-md shrink-0"
          >
            <Navigation size={15} />
            <span>Open in Google Maps</span>
          </a>
        </div>
      </div>
    </section>
  );
}
