import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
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
      {/* Editorial Header */}
      <section className="bg-[radial-gradient(ellipse_at_top,_#5B7248_0%,_#3B4D30_60%,_#2E3D26_100%)] text-cream-light pt-36 pb-20 px-6 border-b border-gold/20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 border border-gold/40 bg-forest-dark/40 px-3.5 py-1 rounded-full text-gold-light font-mono text-xs uppercase tracking-widest mb-4">
            <BookOpen size={13} />
            <span>MUNSoc Publications</span>
          </div>
          <h1 className="font-display text-5xl sm:text-7xl font-light text-cream-light mb-4">
            Geopolitical Briefings
          </h1>
          <p className="font-body text-sm sm:text-base text-cream-light/90 max-w-2xl mx-auto leading-relaxed">
            Analytical essays, security briefs, and multilateral perspectives authored by the MUNSoc PESU-ECC editorial and research wing.
          </p>
        </div>
      </section>

      {/* Filterable Articles Catalog */}
      <PostsCatalogClient posts={posts} />
    </main>
  );
}
