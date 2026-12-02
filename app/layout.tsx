import type { Metadata } from "next";
import Script from "next/script";
import { Bodoni_Moda, Instrument_Sans, DM_Mono } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MeridianMotion } from "@/motion/MeridianMotion";
import { siteConfig } from "@/data/config";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const hostGrotesk = Instrument_Sans({
  variable: "--font-host",
  subsets: ["latin"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://unicon-pesuecc.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UniCon 2027 | MUNSoc PESU-ECC",
    template: "%s | UniCon 2027",
  },
  description:
    "Official portal of UniCon 2027 by MUNSoc PESU-ECC. Six multilateral councils on February 6 and 7, 2027 in Bengaluru with a 1,50,000+ INR prize pool.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "UniCon 2027",
    "MUNSoc PESU-ECC",
    "PES University Electronic City MUN",
    "Bengaluru Model United Nations",
    "Collegiate MUN India",
  ],
  openGraph: {
    title: "UniCon 2027 | MUNSoc PESU-ECC",
    description:
      "Six multilateral councils convening February 6 and 7, 2027 at PES University Electronic City Campus, Bengaluru.",
    url: "/",
    siteName: "UniCon 2027",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UniCon 2027 | MUNSoc PESU-ECC",
    description:
      "Flagship Model United Nations conference in Bengaluru on February 6 and 7, 2027.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteConfig.clubName,
      url: siteUrl,
      sameAs: [siteConfig.socials.instagram],
      email: siteConfig.socials.email,
      foundingDate: String(siteConfig.foundedYear),
      description:
        "The Model United Nations Society of PES University, Electronic City Campus.",
    },
    {
      "@type": "Event",
      name: siteConfig.event.fullName,
      startDate: "2027-02-06T08:30:00+05:30",
      endDate: "2027-02-07T18:00:00+05:30",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      location: {
        "@type": "Place",
        name: siteConfig.event.venue.name,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.event.venue.address,
          addressLocality: "Bengaluru",
          addressRegion: "KA",
          postalCode: "560100",
          addressCountry: "IN",
        },
      },
      organizer: {
        "@type": "Organization",
        name: siteConfig.clubName,
        url: siteUrl,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${hostGrotesk.variable} ${dmMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <Script id="engine-flags" strategy="beforeInteractive">{`
          (function(h){
            h.classList.add("js");
            if (!matchMedia("(prefers-reduced-motion:reduce)").matches) h.classList.add("motion");
            if (location.pathname === "/" && matchMedia("(min-width: 768px)").matches) h.classList.add("has-loader");
          })(document.documentElement);
        `}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-full flex flex-col bg-[#11160B] text-[#F2ECDC]"
        suppressHydrationWarning
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <div id="gl" aria-hidden="true" />
        <div id="curtain" aria-hidden="true">
          <div className="curtain__panel" />
        </div>
        <div id="cursor" aria-hidden="true">
          <span data-cursor-label="" />
        </div>

        <div
          id="loader"
          role="status"
          aria-label="Loading UniCon 2027"
          aria-live="polite"
        >
          <div className="flex items-center justify-between border-b border-[rgba(242,236,220,0.14)] pb-4">
            <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#B9B29F]">
              MUNSoc PESU-ECC
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#D6A94F]">
              12.8614 N / 77.6647 E
            </span>
          </div>

          <div className="space-y-6">
            <div className="flex items-end justify-between gap-6">
              <div className="overflow-hidden">
                <p
                  data-loader-out=""
                  className="font-mono text-xs uppercase tracking-[0.28em] text-[#B9B29F] mb-2"
                >
                  Convening Floor | Bengaluru
                </p>
                <p
                  data-loader-out=""
                  className="font-display text-3xl sm:text-5xl text-[#F2ECDC] tracking-[-0.02em]"
                >
                  UniCon 2027
                </p>
              </div>
              <div className="overflow-hidden">
                <span
                  data-loader-out=""
                  data-loader-count=""
                  className="t-num font-display text-5xl sm:text-8xl leading-none text-[#D6A94F] block"
                >
                  000
                </span>
              </div>
            </div>
            <div className="loader__bar-wrap">
              <div className="loader__bar" data-loader-bar="" />
            </div>
          </div>
        </div>

        <Navbar />
        <div className="flex-1 flex flex-col">{children}</div>
        <Footer />

        <MeridianMotion />
      </body>
    </html>
  );
}
