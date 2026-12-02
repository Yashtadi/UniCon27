import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OrbitalAstrolabe } from "@/components/ui/OrbitalAstrolabe";

export const metadata: Metadata = {
  title: "404 Seat Vacant",
  description:
    "The requested dossier or council floor does not exist on the UniCon 2027 portal.",
};

export default function NotFoundPage() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="min-h-screen flex items-center justify-center px-6 py-36 text-[#F2ECDC]"
    >
      <div className="mx-auto max-w-3xl text-center">
        <OrbitalAstrolabe className="mx-auto mb-6" />

        <span className="inline-flex items-center justify-center gap-2.5 font-mono text-xs uppercase tracking-[0.34em] text-[#D6A94F] mb-5">
          <span
            aria-hidden="true"
            className="w-1.5 h-1.5 rotate-45 bg-[#D6A94F] shrink-0"
          />
          <span>Point of Order | 404</span>
        </span>

        <h1
          data-split="words"
          className="font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.94] tracking-[-0.03em] text-[#F2ECDC] mb-6"
        >
          Seat Vacant
        </h1>

        <p className="font-sans text-base sm:text-lg text-[#B9B29F] max-w-xl mx-auto leading-relaxed mb-10">
          This docket could not be located in the UniCon 2027 secretariat records.
          Return to the assembly floor or inspect published briefings.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            data-fill=""
            data-magnetic="0.22"
            className="btn btn--brass"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label inline-flex items-center gap-2">
              <span>Return to Assembly</span>
              <ArrowUpRight size={15} />
            </span>
          </Link>

          <Link
            href="/posts"
            data-fill=""
            data-magnetic="0.22"
            className="btn btn--ghost"
          >
            <span className="btn__fill" aria-hidden="true" />
            <span className="btn__label">Read Briefings</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
