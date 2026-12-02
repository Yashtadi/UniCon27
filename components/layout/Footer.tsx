"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Instagram, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/data/config";
import { scrollToTarget } from "@/engine";

export function Footer() {
  return (
    <footer className="site-footer border-t border-[rgba(242,236,220,0.14)] bg-[#0E1308] text-[#F2ECDC]">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 pt-20 pb-10">
        {/* Top Monumental Closure Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[rgba(242,236,220,0.12)]">
          {/* Society Seal + Motto */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4">
              <Image
                src="/images/logos/MUNSoc-ECC.svg"
                alt="MUNSoc PESU-ECC Crest"
                width={200}
                height={70}
                className="h-14 w-auto object-contain"
              />
            </div>

            <p className="font-display text-3xl sm:text-4xl leading-tight tracking-[-0.02em] text-[#F2ECDC]">
              Ad Astra per Aspera
            </p>

            <p className="font-sans text-sm text-[#B9B29F] max-w-md leading-relaxed">
              United Conference 2027 is convened by the Model United Nations
              Society of PES University, Electronic City Campus, Bengaluru.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F]">
              <span>Founded {siteConfig.foundedYear}</span>
              <span aria-hidden="true">/</span>
              <span>12.8614 N, 77.6647 E</span>
            </div>
          </div>

          {/* Navigation Index */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#D6A94F] block">
              Index
            </span>
            <ul className="space-y-1 text-sm font-sans">
              <li>
                <Link
                  href="/"
                  className="draw min-h-[30px] py-1.5 text-[#F2ECDC] hover:text-[#D6A94F]"
                >
                  UniCon 2027 Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="draw min-h-[30px] py-1.5 text-[#F2ECDC] hover:text-[#D6A94F]"
                >
                  About MUNSoc ECC
                </Link>
              </li>
              <li>
                <Link
                  href="/hall-of-fame"
                  className="draw min-h-[30px] py-1.5 text-[#F2ECDC] hover:text-[#D6A94F]"
                >
                  Hall of Fame
                </Link>
              </li>
              <li>
                <Link
                  href="/posts"
                  className="draw min-h-[30px] py-1.5 text-[#F2ECDC] hover:text-[#D6A94F]"
                >
                  Geopolitical Briefings
                </Link>
              </li>
            </ul>
          </div>

          {/* Diplomatic Desk Channels */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#D6A94F] block">
              Secretariat Channels
            </span>

            <div className="space-y-4 text-sm font-sans">
              <a
                href={`mailto:${siteConfig.socials.email}`}
                className="flex items-center gap-3 text-[#F2ECDC] hover:text-[#D6A94F] transition-colors group"
              >
                <span className="w-9 h-9 rounded-full border border-[rgba(242,236,220,0.2)] flex items-center justify-center group-hover:border-[#D6A94F] transition-colors shrink-0">
                  <Mail size={15} />
                </span>
                <span className="draw">{siteConfig.socials.email}</span>
              </a>

              <a
                href={siteConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#F2ECDC] hover:text-[#D6A94F] transition-colors group"
              >
                <span className="w-9 h-9 rounded-full border border-[rgba(242,236,220,0.2)] flex items-center justify-center group-hover:border-[#D6A94F] transition-colors shrink-0">
                  <Instagram size={15} />
                </span>
                <span className="draw">@munsoc_pesuecc</span>
              </a>

              <a
                href={siteConfig.event.venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-[#B9B29F] hover:text-[#F2ECDC] transition-colors group"
              >
                <span className="w-9 h-9 rounded-full border border-[rgba(242,236,220,0.2)] flex items-center justify-center group-hover:border-[#D6A94F] transition-colors shrink-0 mt-0.5">
                  <MapPin size={15} />
                </span>
                <span className="leading-relaxed">
                  {siteConfig.event.venue.name}, Hosur Road, Bengaluru 560100
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Top Return */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-[#B9B29F] tracking-wide">
            Copyright 2027 MUNSoc PESU-ECC. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => scrollToTarget(0)}
            data-fill=""
            data-magnetic="0.2"
            className="btn btn--ghost !px-5 !py-2.5 !text-[11px]"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">
              <span>Back to Top</span>
              <ArrowUp size={13} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
