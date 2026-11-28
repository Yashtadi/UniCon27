"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { cn } from "@/lib/utils";

interface PostsCatalogClientProps {
  posts: PostMeta[];
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function PostsCatalogClient({ posts }: PostsCatalogClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ["All", ...unique];
  }, [posts]);

  const filteredPosts = useMemo(() => {
    if (selectedCategory === "All") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <section className="py-20 px-6 bg-cream">
      <div className="mx-auto max-w-6xl">
        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "px-5 py-2 rounded-full font-mono text-xs uppercase tracking-wider transition-all cursor-pointer",
                  isActive
                    ? "bg-forest text-cream-light shadow-sm font-semibold"
                    : "bg-cream-light border border-forest/20 text-forest-dark hover:bg-forest/10"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-cream-light rounded-3xl border border-forest/15">
            <p className="font-body text-sm text-charcoal-muted">
              No articles published in this category yet.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="group bg-cream-light rounded-3xl p-8 border border-forest/15 hover:border-forest/45 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  {/* Category & Read Time */}
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-forest/10 text-forest font-semibold">
                      {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-charcoal-muted">
                      <Clock size={12} />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-forest-dark mb-3 leading-snug group-hover:text-forest transition-colors">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  <p className="font-body text-xs sm:text-sm text-charcoal-muted leading-relaxed mb-6">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer Metadata */}
                <div className="pt-4 border-t border-forest/10 flex items-center justify-between gap-3 text-xs text-charcoal-muted">
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="inline-flex items-center gap-1.5 font-medium text-charcoal truncate">
                      <User size={12} className="text-forest shrink-0" />
                      {post.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                      <Calendar size={11} className="text-forest shrink-0" />
                      {formatDate(post.date)}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-forest shrink-0">
                    Read
                    <ArrowRight
                      size={13}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
