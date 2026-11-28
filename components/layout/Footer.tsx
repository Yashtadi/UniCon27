import Link from "next/link";
import { Instagram, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/config";

export function Footer() {
  return (
    <footer className="bg-forest text-cream-light border-t border-forest-dark/20">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-cream-light/20">
          {/* Column 1: Society & Conference Identity */}
          <div className="md:col-span-2 space-y-4">
            <span className="font-mono text-xs text-gold-light uppercase tracking-widest block font-semibold">
              Model United Nations Society
            </span>
            <h3 className="font-display text-3xl font-light text-cream-light">
              {siteConfig.clubName}
            </h3>
            <p className="font-display text-lg text-gold-light italic">
              &ldquo;{siteConfig.motto}&rdquo;
            </p>
            <p className="font-body text-xs sm:text-sm text-cream-light/90 max-w-md leading-relaxed">
              Organizers of {siteConfig.event.fullName}, welcoming student diplomats across India to engage in rigorous debate, multilateral crisis negotiation, and foreign policy formulation.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs text-gold-light uppercase tracking-widest font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-body text-cream-light/85">
              <li>
                <Link href="/" className="hover:text-cream-light transition-colors">
                  UniCon 2027 Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-cream-light transition-colors">
                  About MUNSoc &amp; The Team
                </Link>
              </li>
              <li>
                <Link href="/hall-of-fame" className="hover:text-cream-light transition-colors">
                  Hall of Fame (Awards)
                </Link>
              </li>
              <li>
                <Link href="/posts" className="hover:text-cream-light transition-colors">
                  Geopolitical Publications
                </Link>
              </li>
              <li>
                <Link href="/#register" className="hover:text-cream-light transition-colors">
                  Registration Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs text-gold-light uppercase tracking-widest font-semibold">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs font-body text-cream-light/85">
              <a
                href={`mailto:${siteConfig.socials.email}`}
                className="flex items-center gap-2 hover:text-cream-light transition-colors"
              >
                <Mail size={14} className="text-gold-light shrink-0" />
                <span className="truncate">{siteConfig.socials.email}</span>
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-cream-light transition-colors"
              >
                <Instagram size={14} className="text-gold-light shrink-0" />
                <span>@munsoc_pesuecc</span>
              </a>

              <div className="flex items-start gap-2 pt-1 text-cream-light/80">
                <MapPin size={14} className="text-gold-light shrink-0 mt-0.5" />
                <span>PES University, Electronic City Campus, Bengaluru</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar: Copyright & Affiliation */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cream-light/75">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.clubName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            <span>PES University</span>
            <span className="text-gold">&bull;</span>
            <span>Electronic City Campus</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
