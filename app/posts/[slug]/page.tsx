import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import { OrbitalAstrolabe } from "@/components/ui/OrbitalAstrolabe";
import type { ReactNode } from "react";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) {
    return { title: "Article Not Found" };
  }
  return {
    title: {
      absolute: post.title,
    },
    description: post.excerpt,
    alternates: {
      canonical: `/posts/${post.slug}`,
    },
  };
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function renderInlineFormatting(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-[#14190D]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("*") && token.endsWith("*")) {
      return (
        <em key={idx} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    }
    return token;
  });
}

function MarkdownArticleBody({ content }: { content: string }) {
  const blocks = content.split(/\r?\n\r?\n+/);

  return (
    <div className="space-y-6 font-sans text-base sm:text-lg text-[#464D38] leading-[1.72]">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="font-display text-3xl sm:text-4xl text-[#14190D] pt-6 leading-tight"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="font-display text-2xl text-[#3E481A] pt-3 leading-snug"
            >
              {trimmed.slice(4)}
            </h3>
          );
        }

        if (trimmed.startsWith("> ")) {
          const quoteText = trimmed
            .split(/\r?\n/)
            .map((line) => line.replace(/^>\s?/, ""))
            .join(" ");
          return (
            <blockquote
              key={index}
              className="border-l-2 border-[#3E481A] pl-6 py-2 font-display text-xl sm:text-2xl italic text-[#14190D] leading-relaxed"
            >
              {renderInlineFormatting(quoteText)}
            </blockquote>
          );
        }

        const lines = trimmed.split(/\r?\n/);
        if (lines.every((line) => line.trim().startsWith("- "))) {
          return (
            <ul
              key={index}
              className="space-y-3 pl-5 list-disc marker:text-[#3E481A]"
            >
              {lines.map((line, liIdx) => (
                <li key={liIdx} className="text-[#464D38] leading-relaxed">
                  {renderInlineFormatting(line.trim().slice(2))}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="text-[#464D38] leading-[1.72]">
            {renderInlineFormatting(trimmed)}
          </p>
        );
      })}
    </div>
  );
}

export default async function PostDetailPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <main id="main" tabIndex={-1} className="min-h-screen">
      {/* Editorial Article Hero */}
      <section className="pt-32 sm:pt-40 pb-14 px-6 sm:px-10">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/posts"
              data-fill=""
              className="btn btn--ghost !px-5 !py-2.5 !text-xs w-fit min-h-[42px]"
            >
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                <ArrowLeft size={14} />
                <span>Back to Briefings</span>
              </span>
            </Link>

            <span className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-[#D6A94F]">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rotate-45 bg-[#D6A94F] shrink-0"
              />
              <span>{post.category}</span>
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <h1 className="font-display text-4xl sm:text-6xl leading-[1.02] tracking-[-0.025em] text-[#F2ECDC]">
              {post.title}
            </h1>
            <OrbitalAstrolabe className="hidden sm:block" />
          </div>

          <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[rgba(242,236,220,0.14)] font-mono text-xs text-[#B9B29F]">
            <span className="inline-flex items-center gap-2">
              <User size={13} className="text-[#D6A94F]" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-2">
              <Calendar size={13} className="text-[#D6A94F]" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={13} className="text-[#D6A94F]" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Archival Parchment Long-Form Reader */}
      <article
        data-band="parchment"
        className="py-16 sm:py-24 px-6 sm:px-10 border-t border-[rgba(20,25,13,0.14)]"
      >
        <div className="mx-auto max-w-3xl">
          <p className="font-display text-xl sm:text-2xl text-[#14190D] leading-relaxed pb-8 mb-8 border-b border-[rgba(20,25,13,0.16)]">
            {post.excerpt}
          </p>

          <MarkdownArticleBody content={post.content} />

          <div className="pt-12 mt-12 border-t border-[rgba(20,25,13,0.16)] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/posts"
              data-fill=""
              className="btn btn--dark min-h-[44px]"
            >
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                <ArrowLeft size={14} />
                <span>All Briefings</span>
              </span>
            </Link>

            <Link
              href="/#registration"
              data-fill=""
              className="btn btn--brass min-h-[44px]"
            >
              <span className="btn__fill" aria-hidden="true" />
              <span className="btn__label">
                <span>Reserve Delegate Seat</span>
              </span>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}
