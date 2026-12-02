"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, User } from "lucide-react";
import type { PostMeta } from "@/lib/posts";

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
    <section
      data-band="parchment"
      aria-labelledby="briefings-index-heading"
      className="py-20 sm:py-28 px-6 sm:px-10 border-t border-[rgba(20,25,13,0.14)]"
    >
      <div className="mx-auto max-w-7xl space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[rgba(20,25,13,0.16)]">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.24em] text-[#3E481A] font-medium block mb-2">
              Archive Index
            </span>
            <h2
              id="briefings-index-heading"
              className="font-display text-3xl sm:text-5xl text-[#14190D]"
            >
              Published Dossiers
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter briefings by category"
            className="flex flex-wrap gap-2"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-2.5 min-h-[40px] rounded-full font-mono text-xs uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? "bg-[#14190D] text-[#F2ECDC] border-[#14190D] font-medium shadow-md hover:bg-[#2B3418] hover:scale-[1.04] hover:-translate-y-0.5 hover:shadow-lg"
                      : "bg-transparent text-[#464D38] border-[rgba(20,25,13,0.24)] hover:bg-[rgba(20,25,13,0.1)] hover:border-[#14190D] hover:text-[#14190D] hover:scale-[1.03] hover:-translate-y-0.5 hover:shadow-sm"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, idx) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              data-cursor="Read"
              className="group rounded-3xl p-8 bg-[#F5EFE0] border border-[rgba(20,25,13,0.16)] hover:border-[#14190D] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_rgba(20,25,13,0.1)] transition-all duration-300 flex flex-col justify-between gap-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[rgba(20,25,13,0.08)] text-[#14190D] font-medium">
                    {post.category}
                  </span>
                  <span className="t-num inline-flex items-center gap-1.5 font-mono text-xs text-[#464D38]">
                    <Clock size={12} />
                    {post.readTime}
                  </span>
                </div>

                <span className="t-num font-mono text-xs text-[#3E481A] tracking-[0.2em] block mb-2">
                  Brief 0{idx + 1}
                </span>

                <h3 className="font-display text-2xl sm:text-[1.7rem] text-[#14190D] group-hover:text-[#3E481A] transition-colors leading-[1.16] text-balance mb-4">
                  {post.title}
                </h3>

                <p className="font-sans text-sm text-[#464D38] leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-5 border-t border-[rgba(20,25,13,0.12)] flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1 font-mono text-xs text-[#464D38]">
                  <span className="inline-flex items-center gap-1.5">
                    <User size={12} />
                    {post.author}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar size={12} />
                    {formatDate(post.date)}
                  </span>
                </div>

                <span className="w-10 h-10 rounded-full border border-[rgba(20,25,13,0.22)] flex items-center justify-center text-[#14190D] group-hover:bg-[#14190D] group-hover:text-[#F2ECDC] transition-colors shrink-0">
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
