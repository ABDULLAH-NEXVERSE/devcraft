import React from "react";
import { blogData } from "@/data/blogData";
import { Heading, Index, Lead, RegMarks, Scramble } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { ArticleIndex, type ArticleRow } from "./ArticleIndex";
import { avatarOrNull } from "./avatar";

export const metadata = {
  title: "Engineering Blog & Insights | DevCraft Systems",
  description:
    "Technical articles, deep dives, and architectural guides on Agentic AI, Next.js 15, embedded agency delivery, and web performance optimization.",
};

export default function BlogPage() {
  const posts: ArticleRow[] = blogData.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    date: p.date,
    readTime: p.readTime,
    author: { name: p.author.name, role: p.author.role, avatar: avatarOrNull(p.author.avatar) },
  }));
  const categories = Array.from(new Set(blogData.map((p) => p.category)));

  return (
    <div className="relative">
      {/* 01 · Hero (ink) */}
      <section data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
            <Scramble text="Blog / Technical insights & architecture" />
            <span className="hidden sm:inline">
              <Scramble text={`${blogData.length} articles`} />
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 pb-14 pt-12 lg:grid-cols-12 lg:pb-20 lg:pt-20">
            <div className="lg:col-span-9" data-reveal="heading">
              <Heading as="h1" size="hero" tone="ink">
                <span className="block">The DevCraft</span>
                <span className="block text-paper-soft">Engineering Journal.</span>
              </Heading>
            </div>
            <div className="lg:col-span-6" data-reveal>
              <Lead tone="ink" className="max-w-xl">
                Deep architectural breakdowns, lessons from production agentic AI rollouts, and strategies for modern
                high-performance web engineering.
              </Lead>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-rule-light py-6 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-soft" data-reveal>
            {categories.map((c, i) => (
              <span key={c} className="inline-flex items-center gap-2">
                <span className="text-em">{String(i + 1).padStart(2, "0")}</span>
                {c}
              </span>
            ))}
          </div>
        </GsapReveal>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* 02 · Articles (paper) */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <GsapReveal className="mb-14 lg:mb-20">
            <div data-reveal="heading">
              <Index n="01">All articles</Index>
            </div>
          </GsapReveal>
          <ArticleIndex posts={posts} />
        </div>
      </section>
    </div>
  );
}
