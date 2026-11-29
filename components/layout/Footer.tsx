import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/config";

export function Footer() {
  return (
    <footer className="relative bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream border-t border-gold/25 overflow-hidden">
      <div
        className="absolute inset-0 tactile-grain pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-cream/15">
          {/* Column 1: Society & Conference Logos + Identity */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-4">
              <Image
                src="/images/logos/UniCon.svg"
                alt="UniCon Crest"
                width={52}
                height={44}
                className="h-11 w-auto object-contain"
              />
              <Image
                src="/images/logos/MUNSoc-ECC.svg"
                alt="MUNSoc PESU-ECC"
                width={150}
                height={54}
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="font-display text-lg text-gold-light italic pt-1">
              &ldquo;{siteConfig.motto}&rdquo;
            </p>
            <p className="font-body text-xs sm:text-sm text-cream/85 max-w-md leading-relaxed">
              Organizers of {siteConfig.event.fullName}, welcoming student diplomats across India to engage in rigorous debate, multilateral crisis negotiation, and foreign policy formulation.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs text-gold-light uppercase tracking-widest font-semibold">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs font-body text-cream/85">
              <li>
                <Link href="/" className="hover:text-gold-light transition-colors">
                  UniCon 2027 Overview
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-light transition-colors">
                  About MUNSoc &amp; The Team
                </Link>
              </li>
              <li>
                <Link href="/hall-of-fame" className="hover:text-gold-light transition-colors">
                  Hall of Fame (Awards)
                </Link>
              </li>
              <li>
                <Link href="/posts" className="hover:text-gold-light transition-colors">
                  Geopolitical Publications
                </Link>
              </li>
              <li>
                <Link href="/#register" className="hover:text-gold-light transition-colors">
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
            <div className="space-y-2.5 text-xs font-body text-cream/85">
              <a
                href={`mailto:${siteConfig.socials.email}`}
                className="flex items-center gap-2 hover:text-gold-light transition-colors"
              >
                <Mail size={14} className="text-gold-light shrink-0" />
                <span className="truncate">{siteConfig.socials.email}</span>
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-gold-light transition-colors"
              >
                <Instagram size={14} className="text-gold-light shrink-0" />
                <span>@munsoc_pesuecc</span>
              </a>

              <div className="flex items-start gap-2 pt-1 text-cream/80">
                <MapPin size={14} className="text-gold-light shrink-0 mt-0.5" />
                <span>PES University, Electronic City Campus, Bengaluru</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cream/75">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.clubName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            <span>PES University</span>
            <span className="text-gold-light">&bull;</span>
            <span>Electronic City Campus</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
