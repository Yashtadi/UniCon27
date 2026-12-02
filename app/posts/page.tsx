import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostsCatalogClient } from "@/components/posts/PostsCatalogClient";
import { OrbitalAstrolabe } from "@/components/ui/OrbitalAstrolabe";

export const metadata: Metadata = {
  title: "Geopolitical Briefings",
  description:
    "Geopolitical briefings, foreign policy analysis, and committee background papers published by MUNSoc PESU-ECC.",
  alternates: {
    canonical: "/posts",
  },
};

export default function PostsPage() {
  const posts = getAllPosts();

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
              <span>MUNSoc Publications / Research Wing</span>
            </span>

            <h1 className="type-hero font-display text-[#F2ECDC]">
              Geopolitical Briefings
            </h1>

            <p className="font-sans text-base sm:text-lg text-[#B9B29F] max-w-2xl leading-relaxed">
              Policy papers, security studies, and treaty analyses prepared by the
              MUNSoc PESU-ECC research wing ahead of UniCon 2027.
            </p>
          </div>

          <OrbitalAstrolabe />
        </div>
      </section>

      <PostsCatalogClient posts={posts} />
    </main>
  );
}
