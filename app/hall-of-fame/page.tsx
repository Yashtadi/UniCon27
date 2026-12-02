import type { Metadata } from "next";
import { siteConfig } from "@/data/config";
import { HallOfFameClient } from "@/components/hall-of-fame/HallOfFameClient";
import { OrbitalAstrolabe } from "@/components/ui/OrbitalAstrolabe";

export const metadata: Metadata = {
  title: "Hall of Fame",
  description:
    "Explore MUNSoc PESU-ECC circuit awards, Best Delegate honours, and Best Delegation trophies across collegiate Model United Nations conferences.",
  alternates: {
    canonical: "/hall-of-fame",
  },
};

export default function HallOfFamePage() {
  return (
    <main id="main" tabIndex={-1} className="min-h-screen">
      <section className="pt-28 sm:pt-40 pb-12 sm:pb-18 px-6 sm:px-10">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-5 sm:space-y-6">
            <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-[#D6A94F]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[#D6A94F] shrink-0"
              />
              <span>Trophy Archive / 2021 to 2023</span>
            </span>

            <h1 className="type-hero font-display text-[#F2ECDC]">
              Hall of Fame
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#B9B29F] max-w-2xl leading-relaxed">
              Recorded individual gavels, commendations, and delegation honours
              earned by {siteConfig.clubName} across inter-collegiate circuits.
            </p>
          </div>

          <OrbitalAstrolabe />
        </div>
      </section>

      <HallOfFameClient />
    </main>
  );
}
