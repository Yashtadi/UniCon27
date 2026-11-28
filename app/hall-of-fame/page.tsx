import type { Metadata } from "next";
import { Trophy } from "lucide-react";
import { siteConfig } from "@/data/config";
import { HallOfFameClient } from "@/components/hall-of-fame/HallOfFameClient";

export const metadata: Metadata = {
  title: "Hall of Fame",
  description:
    "Explore MUNSoc PESU-ECC's circuit awards, Best Delegate honours, and Best Delegation trophies across Indian Model United Nations conferences.",
};

export default function HallOfFamePage() {
  return (
    <main className="min-h-screen">
      {/* Editorial Header */}
      <section className="bg-[radial-gradient(ellipse_at_top,_#5B7248_0%,_#3B4D30_60%,_#2E3D26_100%)] text-cream-light pt-36 pb-20 px-6 border-b border-gold/20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 border border-gold/40 bg-forest-dark/40 px-3.5 py-1 rounded-full text-gold-light font-mono text-xs uppercase tracking-widest mb-4">
            <Trophy size={13} />
            <span>Trophy Room</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-cream-light mb-4">
            Hall of Fame
          </h1>
          <p className="font-body text-sm sm:text-base text-cream-light/90 max-w-2xl mx-auto leading-relaxed">
            A record of {siteConfig.clubName}&rsquo;s delegation honours, gavel wins, and individual commendations across the collegiate MUN circuit.
          </p>
        </div>
      </section>

      {/* Interactive Stats, Year Filters & Awards Grid */}
      <HallOfFameClient />
    </main>
  );
}
