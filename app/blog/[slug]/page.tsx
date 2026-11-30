import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogData } from "@/data/blogData";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { Heading, Index, RegMarks, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { avatarOrNull } from "../avatar";
import { ReadingBody } from "./ReadingBody";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogData.map((p) => ({
    slug: p.slug,
  }));
}

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .replace(/[^A-Za-z]/g, "");

function Avatar({ src, name, size, dark = false }: { src: string; name: string; size: number; dark?: boolean }) {
  const real = avatarOrNull(src);
  return (
    <span
      className={`relative flex shrink-0 items-center justify-center overflow-hidden border ${dark ? "border-rule-light bg-forest" : "border-rule-strong bg-mint"}`}
      style={{ width: size, height: size }}
    >
      {real ? (
        <Image src={real} alt={name} fill sizes={`${size}px`} className="object-cover" />
      ) : (
        <span className={`font-mono text-xs font-bold ${dark ? "text-mint" : "text-pine"}`}>{initials(name)}</span>
      )}
    </span>
  );
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const more = blogData.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="relative">
      {/* 01 · Article hero (ink) */}
      <section data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4 border-b border-rule-light py-4">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft transition-colors hover:text-em"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
              <span>Back to All Articles</span>
            </Link>
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-faint sm:inline">{post.date}</span>
          </div>

          <header className="grid grid-cols-1 gap-10 pb-14 pt-12 lg:grid-cols-12 lg:pb-20 lg:pt-20">
            <div className="lg:col-span-10" data-reveal="heading">
              <div className="mb-8 flex flex-wrap items-center gap-3">
                <Tag tone="ink">{post.category}</Tag>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper-soft">
                  <Clock className="h-3.5 w-3.5 text-em" aria-hidden />
                  {post.readTime}
                </span>
              </div>
              <Heading as="h1" size="lg" tone="ink">
                {post.title}
              </Heading>
            </div>
            <p className="max-w-2xl text-lg leading-relaxed text-paper-soft lg:col-span-7" data-reveal>
              {post.subtitle}
            </p>
            <div className="flex items-center gap-4 border-l border-rule-light pl-5 lg:col-span-4 lg:col-start-9 lg:self-end" data-reveal>
              <Avatar src={post.author.avatar} name={post.author.name} size={48} dark />
              <div>
                <div className="text-sm font-semibold text-paper">{post.author.name}</div>
                <div className="font-mono text-xs text-paper-soft">{post.author.role}</div>
              </div>
            </div>
          </header>
        </GsapReveal>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* 02 · Article body (paper) */}
      <section data-tone="paper" className="t-paper relative">
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
          <ReadingBody
            paragraphs={post.content}
            aside={
              <div className="border-t border-rule-strong pt-6">
                <p className="mb-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-faint">Tags</p>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <Tag key={tag}>#{tag}</Tag>
                  ))}
                </div>
              </div>
            }
          />
        </div>
      </section>

      {/* 03 · Keep reading (night) */}
      {more.length > 0 && (
        <section data-tone="night" className="t-night glow-depth relative overflow-hidden">
          <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
          <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <div className="flex flex-wrap items-end justify-between gap-6" data-reveal="heading">
              <div>
                <Index n="02" tone="night">
                  Keep reading
                </Index>
                <Heading tone="night" size="md" className="mt-6">
                  More from the journal
                </Heading>
              </div>
              <Link href="/blog" className="group inline-flex items-center gap-2 text-sm font-semibold text-paper hover:text-em">
                <span className="underline decoration-em decoration-2 underline-offset-[6px]">All articles</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-1 border-t border-rule-light md:grid-cols-3 lg:mt-16">
              {more.map((p, i) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  data-reveal
                  className={`group block py-10 ${i ? "border-t border-rule-light md:border-l md:border-t-0 md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
                >
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-em">{p.category}</p>
                  <h3 className="f-semi mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-paper transition-colors group-hover:text-em">
                    {p.title}
                  </h3>
                  <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper-faint">
                    {p.date} · {p.readTime}
                  </p>
                </Link>
              ))}
            </div>
          </GsapReveal>
        </section>
      )}
    </div>
  );
}
