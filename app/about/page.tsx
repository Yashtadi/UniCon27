import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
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
      {/* 1. Editorial Page Header (Forest Canvas matching Navbar) */}
      <section className="bg-[radial-gradient(ellipse_at_top,_#5B7248_0%,_#3B4D30_60%,_#2E3D26_100%)] text-cream-light pt-36 pb-20 px-6 border-b border-gold/20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs text-gold-light uppercase tracking-[0.35em] block mb-3 font-semibold">
            Established {siteConfig.foundedYear} &bull; PES University ECC
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-cream-light mb-5">
            About {siteConfig.clubName}
          </h1>
          <p className="font-display text-2xl sm:text-3xl text-gold-light italic mb-6">
            &ldquo;{siteConfig.motto}&rdquo;
          </p>
          <p className="font-body text-sm sm:text-base text-cream-light/90 max-w-2xl mx-auto leading-relaxed">
            The official Model United Nations Society of PES University, Electronic City Campus — cultivating diplomatic rigour, geopolitical literacy, and persuasive leadership since 2019.
          </p>
        </div>
      </section>

      {/* 2. Society Origin & Philosophy */}
      <section className="py-20 px-6 bg-cream-light border-b border-forest/15">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs text-forest uppercase tracking-widest block font-semibold">
                Society Origin
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-light text-forest-dark leading-tight">
                From a founding cohort in 2019 to a circuit force.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <p>
                Founded in {siteConfig.foundedYear} by a small group of students passionate about international relations and parliamentary debate, <strong>{siteConfig.clubName}</strong> began with informal classroom simulations and a determination to put Electronic City Campus on the national MUN map.
              </p>
              <p>
                Guided by our motto, <em>{siteConfig.motto}</em> (&ldquo;Through hardships to the stars&rdquo;), the society has grown into one of Bengaluru&rsquo;s most active collegiate MUN communities — mentoring dozens of first-time delegates each year, winning Best Delegation honours across India, and hosting <strong>UniCon</strong> on home turf.
              </p>

              {/* 3 Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="bg-cream p-5 rounded-2xl border border-forest/15">
                  <Globe size={18} className="text-forest mb-2.5" />
                  <h3 className="font-display text-lg font-semibold text-forest-dark mb-1">
                    Foreign Policy
                  </h3>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    Evidence-backed research across security, human rights, and crisis cabinets.
                  </p>
                </div>
                <div className="bg-cream p-5 rounded-2xl border border-forest/15">
                  <Compass size={18} className="text-forest mb-2.5" />
                  <h3 className="font-display text-lg font-semibold text-forest-dark mb-1">
                    Mentorship
                  </h3>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    Peer-led RoP drills, speech coaching, and bloc-building workshops.
                  </p>
                </div>
                <div className="bg-cream p-5 rounded-2xl border border-forest/15">
                  <Sparkles size={18} className="text-forest mb-2.5" />
                  <h3 className="font-display text-lg font-semibold text-forest-dark mb-1">
                    Diplomacy
                  </h3>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    Principled negotiation, consensus drafting, and parliamentary decorum.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Celtic Triskele Heritage */}
      <section className="py-20 px-6 bg-cream-paper border-b border-forest/15">
        <div className="mx-auto max-w-5xl">
          <div className="bg-cream-light rounded-3xl p-8 sm:p-12 border border-forest/15 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Triskele Emblem */}
            <div className="md:col-span-4 flex justify-center">
              <div className="w-40 h-40 rounded-full bg-forest flex items-center justify-center border-4 border-gold/50 shadow-md">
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

            {/* Meaning */}
            <div className="md:col-span-8 space-y-3">
              <span className="font-mono text-xs text-forest uppercase tracking-widest block font-semibold">
                Our Emblem
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-forest-dark">
                The Celtic Triskele Heritage
              </h2>
              <p className="font-body text-sm text-charcoal-muted leading-relaxed">
                At the heart of MUNSoc PESU-ECC&rsquo;s crest sits the <strong>Celtic Triskele</strong> — an ancient triple-spiral motif symbolizing continuous forward motion, resilience, and growth through cycles of challenge.
              </p>
              <p className="font-body text-sm text-charcoal-muted leading-relaxed">
                Its three interlocking arms represent the three pillars every delegate in our society strives to balance: <strong>Deliberation</strong> (rigorous research), <strong>Diplomacy</strong> (persuasive empathy), and <strong>Action</strong> (decisive leadership).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. The Team (Interactive Year Toggle + Presidents / Core / Club Members) */}
      <TeamSection />

      {/* 5. Hall of Fame Teaser */}
      <section className="py-20 px-6 bg-forest text-cream-light">
        <div className="mx-auto max-w-5xl">
          <div className="bg-forest-dark/40 rounded-3xl p-8 sm:p-12 border border-gold/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-2 text-gold-light font-mono text-xs uppercase tracking-widest font-semibold">
                <Award size={14} />
                <span>Circuit Track Record</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-light text-cream-light">
                Hall of Fame
              </h2>
              <p className="font-body text-sm text-cream-light/90 leading-relaxed">
                Explore {totalAwards}+ individual and delegation honours earned by MUNSoc PESU-ECC delegates across {totalConferences} national and regional conferences, including Best Delegation at SIBM-B.
              </p>
            </div>

            <Link
              href="/hall-of-fame"
              className="whitespace-nowrap inline-flex items-center gap-2 bg-gold text-forest-dark font-body font-semibold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full hover:bg-gold-light transition-all shadow-md shrink-0"
            >
              <span>View Trophy Room</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Contact Us */}
      <section className="py-24 px-6 bg-cream">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <span className="font-mono text-xs text-forest uppercase tracking-widest block mb-2 font-semibold">
              Get in Touch
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-light text-forest-dark mb-3">
              Contact Us
            </h2>
            <p className="font-body text-sm sm:text-base text-charcoal-muted leading-relaxed">
              Reach out for delegation queries, inter-collegiate collaborations, or club membership information.
            </p>
          </div>

          <div className="bg-cream-light rounded-3xl p-8 border border-forest/15 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm font-body text-charcoal shadow-xs">
            <a
              href={`mailto:${siteConfig.socials.email}`}
              className="flex items-start gap-3 hover:text-forest transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest shrink-0">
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
              <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest shrink-0">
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
              <div className="w-10 h-10 rounded-xl bg-forest/10 flex items-center justify-center text-forest shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-charcoal-muted block">
                  Campus
                </span>
                <span className="text-xs text-charcoal-muted leading-relaxed block">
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
