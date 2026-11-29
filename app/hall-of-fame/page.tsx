import type { Metadata } from "next";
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
      {/* Editorial Header Matching Hero Gradient + Texture */}
      <section className="relative bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream pt-36 pb-20 px-6 border-b border-gold/20 overflow-hidden">
        <div
          className="absolute inset-0 tactile-grain pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs text-gold-light uppercase tracking-[0.35em] block mb-3 font-semibold">
            Trophy Room
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-cream mb-4">
            Hall of Fame
          </h1>
          <p className="font-body text-sm sm:text-base text-cream/90 max-w-2xl mx-auto leading-relaxed">
            A record of {siteConfig.clubName}&rsquo;s delegation honours, gavel wins, and individual commendations across the collegiate MUN circuit.
          </p>
        </div>
      </section>

      {/* Interactive Stats, Year Filters & Awards Grid */}
      <HallOfFameClient />
    </main>
  );
}
