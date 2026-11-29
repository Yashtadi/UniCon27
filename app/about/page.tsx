import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/data/config";
import { awardsData } from "@/data/awards";
import { TeamSection } from "@/components/about/TeamSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MUNSoc PESU-ECC — founded in 2019, our motto Ad Astra per Aspera, the Celtic Triskele heritage, our team, and our circuit legacy.",
};

export default function AboutPage() {
  const totalAwards = awardsData.reduce(
    (sum, conf) => sum + conf.awards.length,
    0
  );
  const totalConferences = awardsData.length;

  return (
    <main className="min-h-screen">
      {/* 1. Editorial Page Header (Matching Hero Gradient + Grain + MUNSoc-ECC Logo) */}
      <section className="relative bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream pt-36 pb-20 px-6 border-b border-gold/20 overflow-hidden">
        <div
          className="absolute inset-0 tactile-grain pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center">
          <Image
            src="/images/logos/MUNSoc-ECC.svg"
            alt="MUNSoc PESU-ECC"
            width={220}
            height={78}
            priority
            className="h-14 sm:h-16 w-auto object-contain mb-6"
          />
          <span className="font-mono text-xs text-gold-light uppercase tracking-[0.35em] block mb-3 font-semibold">
            Established {siteConfig.foundedYear} &bull; PES University ECC
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-cream mb-4">
            About MUNSoc
          </h1>
          <p className="font-display text-2xl sm:text-3xl text-gold-light italic mb-6">
            &ldquo;{siteConfig.motto}&rdquo;
          </p>
          <p className="font-body text-sm sm:text-base text-cream/90 max-w-2xl mx-auto leading-relaxed">
            The Model United Nations Society of PES University, Electronic City Campus — cultivating diplomatic rigour, foreign policy literacy, and persuasive leadership since 2019.
          </p>
        </div>
      </section>

      {/* 2. Society Origin & Philosophy (Open Editorial Layout) */}
      <section className="py-24 px-6 bg-cream-light border-b border-forest/15">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs text-forest uppercase tracking-[0.3em] block font-semibold">
                Society Origin
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-forest-dark leading-tight">
                From a founding cohort in 2019 to a circuit force.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <p>
                Founded in {siteConfig.foundedYear} by students passionate about international relations and parliamentary debate, <strong className="text-forest-dark">{siteConfig.clubName}</strong> began with classroom simulations and a shared drive to put Electronic City Campus on the national MUN map.
              </p>
              <p>
                Guided by our motto, <em>{siteConfig.motto}</em> (&ldquo;Through hardships to the stars&rdquo;), the society has grown into one of Bengaluru&rsquo;s most active collegiate MUN communities — mentoring first-time delegates each semester, winning Best Delegation honours across India, and hosting <strong className="text-forest-dark">UniCon</strong> on campus.
              </p>

              {/* Open Divided Pillars (No Box Clutter) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-forest/15">
                <div className="space-y-2">
                  <Globe size={18} className="text-forest" />
                  <h3 className="font-display text-xl font-semibold text-forest-dark">
                    Foreign Policy
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    Evidence-backed research across security, human rights, and crisis cabinets.
                  </p>
                </div>
                <div className="space-y-2">
                  <Compass size={18} className="text-forest" />
                  <h3 className="font-display text-xl font-semibold text-forest-dark">
                    Mentorship
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    Peer-led RoP drills, speech coaching, and bloc-building workshops.
                  </p>
                </div>
                <div className="space-y-2">
                  <Sparkles size={18} className="text-forest" />
                  <h3 className="font-display text-xl font-semibold text-forest-dark">
                    Diplomacy
                  </h3>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    Principled negotiation, consensus drafting, and parliamentary decorum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Celtic Triskele Heritage */}
      <section className="py-20 px-6 bg-cream border-b border-forest/15">
        <div className="mx-auto max-w-5xl">
          <div className="bg-cream-light rounded-3xl p-8 sm:p-12 border border-forest/15 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Triskele / UniCon Emblem */}
            <div className="md:col-span-4 flex justify-center">
              <div className="w-40 h-40 rounded-full bg-[radial-gradient(circle_at_top,_#636B33_0%,_#2C331A_100%)] flex items-center justify-center border-2 border-gold/50 shadow-md p-6">
                <svg
                  viewBox="0 0 100 100"
                  className="w-24 h-24 text-gold-light"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  aria-label="Celtic Triskele Symbol"
                >
                  <circle cx="50" cy="50" r="5" fill="currentColor" />
                  <path d="M50 50 C50 32, 65 20, 56 14 C48 9, 40 18, 45 25" />
                  <path d="M50 50 C65 59, 68 78, 77 73 C85 69, 82 57, 74 58" />
                  <path d="M50 50 C35 59, 17 52, 17 62 C17 71, 29 74, 32 66" />
                </svg>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <span className="font-mono text-xs text-forest uppercase tracking-[0.28em] block font-semibold">
                Our Emblem
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-forest-dark">
                The Celtic Triskele Heritage
              </h2>
              <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
                At the heart of MUNSoc PESU-ECC&rsquo;s crest sits the <strong className="text-forest-dark">Celtic Triskele</strong> — a triple-spiral motif symbolizing continuous forward motion, resilience, and growth through challenge.
              </p>
              <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
                Its three interlocking arms represent the three pillars our delegates strive to balance: <strong className="text-forest-dark">Deliberation</strong>, <strong className="text-forest-dark">Diplomacy</strong>, and <strong className="text-forest-dark">Action</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Team (Interactive Year Toggle + Presidents / Core / Club Members) */}
      <TeamSection />

      {/* 5. Hall of Fame Teaser (Textured Olive Gradient Matching Hero) */}
      <section className="relative py-20 px-6 bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream overflow-hidden">
        <div
          className="absolute inset-0 tactile-grain pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-5xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-gold-light font-mono text-xs uppercase tracking-[0.28em] font-semibold block">
              Circuit Track Record
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-cream">
              Hall of Fame
            </h2>
            <p className="font-body text-sm sm:text-base text-cream/90 leading-relaxed">
              Explore {totalAwards}+ individual and delegation honours earned by MUNSoc PESU-ECC across {totalConferences} regional and national conferences, including Best Delegation at SIBM-B.
            </p>
          </div>

          <Link
            href="/hall-of-fame"
            className="whitespace-nowrap inline-flex items-center gap-2 bg-gold text-forest-dark font-sans font-semibold text-xs uppercase tracking-wider px-7 py-4 rounded-full hover:bg-gold-light hover:-translate-y-0.5 transition-all shadow-md shrink-0"
          >
            <span>View Trophy Room</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 6. Contact Us */}
      <section className="py-24 px-6 bg-cream">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <span className="font-mono text-xs text-forest uppercase tracking-[0.3em] block mb-2 font-semibold">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-forest-dark mb-3">
              Contact Us
            </h2>
            <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Reach out for delegation queries, inter-collegiate collaborations, or society information.
            </p>
          </div>

          <div className="bg-cream-light rounded-3xl p-8 border border-forest/15 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-body text-charcoal shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)]">
            <a
              href={`mailto:${siteConfig.socials.email}`}
              className="flex items-start gap-3 hover:text-forest transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-forest/12 flex items-center justify-center text-forest-dark shrink-0">
                <Mail size={18} />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted block">
                  Email
                </span>
                <span className="font-medium break-all">
                  {siteConfig.socials.email}
                </span>
              </div>
            </a>

            <a
              href={siteConfig.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 hover:text-forest transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-forest/12 flex items-center justify-center text-forest-dark shrink-0">
                <Instagram size={18} />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted block">
                  Instagram
                </span>
                <span className="font-medium">@munsoc_pesuecc</span>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-forest/12 flex items-center justify-center text-forest-dark shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted block">
                  Campus
                </span>
                <span className="text-xs sm:text-sm text-charcoal-muted leading-relaxed block">
                  {siteConfig.event.venue.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
