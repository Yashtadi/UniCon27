"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, User } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/components/motion/MotionPrimitives";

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
        {/* Category Filter Pills with Shared Indicator */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-wider transition-colors cursor-pointer",
                  isActive
                    ? "text-cream-light font-semibold"
                    : "bg-cream-light border border-forest/20 text-forest-dark hover:bg-forest/12 font-medium"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="postsCategoryPill"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-forest shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-cream-light rounded-3xl border border-forest/15">
            <p className="font-body text-sm sm:text-base text-charcoal-muted">
              No articles published in this category yet.
            </p>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/posts/${post.slug}`}
                  className="group bg-cream-light rounded-3xl p-8 border border-forest/15 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)] hover:-translate-y-1 hover:border-forest/45 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full bg-forest/12 text-forest-dark font-semibold">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-charcoal-muted">
                        <Clock size={12} />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-forest-dark mb-3 leading-snug group-hover:text-forest transition-colors">
                      {post.title}
                    </h2>

                    <p className="font-body text-sm text-charcoal-muted leading-relaxed mb-6">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-forest/15 flex items-center justify-between gap-3 text-xs text-charcoal-muted">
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

                    <span className="inline-flex items-center gap-1 font-sans text-xs font-semibold uppercase tracking-wider text-forest-dark shrink-0">
                      Read
                      <ArrowRight
                        size={13}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
}
