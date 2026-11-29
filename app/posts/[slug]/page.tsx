import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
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
    title: post.title,
    description: post.excerpt,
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
        <strong key={idx} className="font-semibold text-forest-dark">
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
    <div className="space-y-6 font-body text-base text-charcoal leading-relaxed">
      {blocks.map((block, index) => {
        const trimmed = block.trim();
        if (!trimmed) return null;

        if (trimmed.startsWith("## ")) {
          return (
            <h2
              key={index}
              className="font-display text-3xl sm:text-4xl font-medium text-forest-dark pt-4"
            >
              {trimmed.slice(3)}
            </h2>
          );
        }

        if (trimmed.startsWith("### ")) {
          return (
            <h3
              key={index}
              className="font-display text-2xl font-medium text-forest-dark pt-2"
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
              className="border-l-4 border-gold bg-cream-paper px-6 py-4 rounded-r-2xl font-display text-xl sm:text-2xl italic text-forest-dark"
            >
              {renderInlineFormatting(quoteText)}
            </blockquote>
          );
        }

        const lines = trimmed.split(/\r?\n/);
        if (lines.every((line) => line.trim().startsWith("- "))) {
          return (
            <ul key={index} className="space-y-2.5 pl-5 list-disc marker:text-forest">
              {lines.map((line, liIdx) => (
                <li key={liIdx} className="text-charcoal-muted leading-relaxed">
                  {renderInlineFormatting(line.trim().slice(2))}
                </li>
              ))}
            </ul>
          );
        }

        return (
          <p key={index} className="text-charcoal-muted leading-relaxed">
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
    <main className="min-h-screen bg-cream">
      {/* Article Header Matching Hero Gradient + Texture */}
      <section className="relative bg-[radial-gradient(ellipse_at_top,_#636B33_0%,_#434A21_55%,_#2C331A_100%)] text-cream pt-36 pb-16 px-6 border-b border-gold/20 overflow-hidden">
        <div
          className="absolute inset-0 tactile-grain pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-3xl">
          <Link
            href="/posts"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-gold-light hover:text-cream transition-colors mb-8"
          >
            <ArrowLeft size={14} />
            <span>Back to all briefings</span>
          </Link>

          <span className="font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-forest-dark/60 border border-gold/40 text-gold-light inline-block mb-4">
            {post.category}
          </span>

          <h1 className="font-display text-4xl sm:text-6xl font-light text-cream leading-tight mb-6">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-cream/90">
            <span className="inline-flex items-center gap-1.5">
              <User size={13} className="text-gold-light" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-gold-light" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-gold-light" />
              {post.readTime}
            </span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-16 px-6">
        <div className="mx-auto max-w-3xl bg-cream-light rounded-3xl p-8 sm:p-12 border border-forest/15 shadow-[0px_0px_0px_1px_rgba(0,0,0,0.04),0px_3px_6px_-2px_rgba(30,33,20,0.07),0px_12px_20px_-8px_rgba(30,33,20,0.06)]">
          <MarkdownArticleBody content={post.content} />
        </div>
      </article>
    </main>
  );
}
