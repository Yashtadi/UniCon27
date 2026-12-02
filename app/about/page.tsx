import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Compass, Globe, Instagram, Mail, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/config";
import { awardsData } from "@/data/awards";
import { TeamSection } from "@/components/about/TeamSection";
import { OrbitalAstrolabe } from "@/components/ui/OrbitalAstrolabe";

export const metadata: Metadata = {
  title: "About MUNSoc",
  description:
    "Discover MUNSoc PESU-ECC, founded in 2019 in Bengaluru. Our motto Ad Astra per Aspera, the Celtic Triskele crest, leadership structure, and circuit track record.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const totalAwards = awardsData.reduce(
    (sum, conf) => sum + conf.awards.length,
    0
  );
  const totalConferences = awardsData.length;

  return (
    <main id="main" tabIndex={-1} className="min-h-screen">
      {/* 1. Editorial Page Header */}
      <section className="pt-36 sm:pt-44 pb-20 px-6 sm:px-10 border-b border-[rgba(242,236,220,0.14)]">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[rgba(242,236,220,0.14)] mb-10">
            <span className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[#D6A94F] shrink-0"
              />
              <span>Established {siteConfig.foundedYear} / PES University ECC</span>
            </span>
            <Image
              src="/images/logos/MUNSoc-ECC.svg"
              alt="MUNSoc PESU-ECC Crest"
              width={160}
              height={56}
              priority
              className="h-11 w-auto object-contain"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-6">
            <h1 className="type-hero font-display text-[#F2ECDC]">
              About MUNSoc
            </h1>
            <OrbitalAstrolabe />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <p className="lg:col-span-5 font-display italic text-2xl sm:text-3xl text-[#D6A94F]">
              Ad Astra per Aspera
            </p>
            <p className="lg:col-span-7 font-sans text-base sm:text-lg text-[#B9B29F] leading-relaxed">
              The Model United Nations Society of PES University, Electronic
              City Campus fosters parliamentary rigour, geopolitical research,
              and collegiate diplomacy in Bengaluru.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Origin & Three Open Pillars */}
      <section className="py-24 px-6 sm:px-10 border-b border-[rgba(242,236,220,0.14)]">
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
              Society Origin
            </span>
            <h2
              data-split="words"
              className="type-h2 font-display text-[#F2ECDC]"
            >
              From a founding 2019 cohort to a national circuit force.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-8 font-sans text-base text-[#B9B29F] leading-relaxed">
            <p>
              Founded in {siteConfig.foundedYear} by undergraduates committed to
              international law and structured parliamentary debate,{" "}
              <strong className="text-[#F2ECDC] font-medium">
                {siteConfig.clubName}
              </strong>{" "}
              grew out of weekly classroom simulations into an active collegiate
              contingent across southern and national circuits.
            </p>

            <p>
              Anchored by the motto <em className="text-[#F2ECDC]">{siteConfig.motto}</em>{" "}
              (&ldquo;Through hardships to the stars&rdquo;), the society trains
              first-year speakers, sends award-winning delegations nationwide, and
              convenes{" "}
              <strong className="text-[#F2ECDC] font-medium">UniCon</strong>{" "}
              each winter at Electronic City.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[rgba(242,236,220,0.14)]">
              <div className="space-y-2.5">
                <Globe size={18} className="text-[#D6A94F]" />
                <h3 className="font-display text-2xl text-[#F2ECDC]">
                  Foreign Policy
                </h3>
                <p className="text-sm text-[#B9B29F] leading-relaxed">
                  Treaty law, sanctions doctrine, and crisis simulation
                  craftsmanship.
                </p>
              </div>
              <div className="space-y-2.5">
                <Compass size={18} className="text-[#D6A94F]" />
                <h3 className="font-display text-2xl text-[#F2ECDC]">
                  Mentorship
                </h3>
                <p className="text-sm text-[#B9B29F] leading-relaxed">
                  Weekly RoP drills, research critique, and speech cadence
                  coaching.
                </p>
              </div>
              <div className="space-y-2.5">
                <Sparkles size={18} className="text-[#D6A94F]" />
                <h3 className="font-display text-2xl text-[#F2ECDC]">
                  Diplomacy
                </h3>
                <p className="text-sm text-[#B9B29F] leading-relaxed">
                  Bloc consensus building, amendment negotiation, and floor
                  decorum.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Celtic Triskele Heritage */}
      <section className="py-20 px-6 sm:px-10 bg-[rgba(25,32,17,0.45)]">
        <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-48 h-48 rounded-full border border-[rgba(214,169,79,0.45)] bg-[#11160B] flex items-center justify-center p-6 shadow-[0_0_50px_rgba(214,169,79,0.1)]">
              <div
                data-idle="orbit"
                data-idle-dur="48"
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-dashed border-[rgba(214,169,79,0.3)]"
              />
              <Image
                src="/images/logos/UniCon.svg"
                alt="MUNSoc Celtic Triskele and Laurel Crest"
                width={128}
                height={106}
                className="relative z-10 w-32 h-auto object-contain"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
              Society Emblem
            </span>
            <h2 className="font-display text-3xl sm:text-5xl text-[#F2ECDC] leading-tight">
              The Celtic Triskele Heritage
            </h2>
            <p className="font-sans text-base text-[#B9B29F] leading-relaxed">
              Every MUNSoc crest revolves around the Celtic Triskele: three
              interlocking spirals representing continuous forward motion and
              balance between{" "}
              <strong className="text-[#F2ECDC] font-medium">
                Deliberation, Diplomacy, and Action
              </strong>
              .
            </p>
          </div>
        </div>
      </section>

      {/* 4. Interactive Roster (Parchment Band) */}
      <TeamSection />

      {/* 5. Hall of Fame Closure Bridge + Contact Ledger */}
      <section className="py-24 px-6 sm:px-10">
        <div className="mx-auto max-w-7xl space-y-20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-16 border-b border-[rgba(242,236,220,0.14)]">
            <div className="space-y-3 max-w-xl">
              <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#D6A94F] block">
                Circuit Archive
              </span>
              <h2 className="type-h2 font-display text-[#F2ECDC]">
                {totalAwards}+ Honours Across {totalConferences} Conferences
              </h2>
              <p className="font-sans text-base text-[#B9B29F] leading-relaxed">
                Inspect every recorded gavel win and commendation earned by
                MUNSoc PESU-ECC delegations, anchored by Best Delegation at
                SIBM-B.
              </p>
            </div>

            <Link
              href="/hall-of-fame"
              data-fill=""
              data-magnetic="0.2"
              className="btn btn--brass shrink-0"
            >
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                <span>Open Trophy Ledger</span>
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <a
              href={`mailto:${siteConfig.socials.email}`}
              className="rounded-2xl border border-[rgba(242,236,220,0.16)] bg-[rgba(25,32,17,0.42)] p-7 flex items-start gap-4 hover:border-[#D6A94F] hover:-translate-y-0.5 transition-all"
            >
              <Mail size={18} className="text-[#D6A94F] shrink-0 mt-1" />
              <div className="min-w-0">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B9B29F] block mb-1">
                  Secretariat Mail
                </span>
                <span className="font-sans text-base text-[#F2ECDC] break-all">
                  {siteConfig.socials.email}
                </span>
              </div>
            </a>

            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-[rgba(242,236,220,0.16)] bg-[rgba(25,32,17,0.42)] p-7 flex items-start gap-4 hover:border-[#D6A94F] hover:-translate-y-0.5 transition-all"
            >
              <Instagram size={18} className="text-[#D6A94F] shrink-0 mt-1" />
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B9B29F] block mb-1">
                  Instagram
                </span>
                <span className="font-sans text-base text-[#F2ECDC]">
                  @munsoc_pesuecc
                </span>
              </div>
            </a>

            <a
              href={siteConfig.event.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-[rgba(242,236,220,0.16)] bg-[rgba(25,32,17,0.42)] p-7 flex items-start gap-4 hover:border-[#D6A94F] hover:-translate-y-0.5 transition-all"
            >
              <MapPin size={18} className="text-[#D6A94F] shrink-0 mt-1" />
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#B9B29F] block mb-1">
                  Campus Host
                </span>
                <span className="font-sans text-sm text-[#F2ECDC] leading-relaxed block">
                  {siteConfig.event.venue.name}
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
