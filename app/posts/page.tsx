import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostsCatalogClient } from "@/components/posts/PostsCatalogClient";

export const metadata: Metadata = {
  title: "Posts",
  description:
    "Geopolitical briefings, foreign policy essays, and MUN research articles published by MUNSoc PESU-ECC.",
};

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen">
      {/* Editorial Header Matching Hero Gradient + Texture */}
      <section className="relative bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream pt-36 pb-20 px-6 border-b border-gold/20 overflow-hidden">
        <div
          className="absolute inset-0 tactile-grain pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <span className="font-mono text-xs text-gold-light uppercase tracking-[0.35em] block mb-3 font-semibold">
            MUNSoc Publications
          </span>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-cream mb-4">
            Geopolitical Briefings
          </h1>
          <p className="font-body text-sm sm:text-base text-cream/90 max-w-2xl mx-auto leading-relaxed">
            Analytical essays, security briefs, and multilateral perspectives authored by the MUNSoc PESU-ECC editorial and research wing.
          </p>
        </div>
      </section>

      {/* Filterable Articles Catalog */}
      <PostsCatalogClient posts={posts} />
    </main>
  );
}
