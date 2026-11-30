"use client";

import React, { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { Tag } from "@/components/ds";

export interface ArticleRow {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: { name: string; role: string; avatar: string | null };
}

const initials = (n: string) =>
  n
    .split(" ")
    .map((p) => p[0])
    .join("")
    .replace(/[^A-Za-z]/g, "");

/**
 * Signature scroll moment for /blog: each article row lights up as it
 * crosses the middle of the screen while its outlined numeral slides in.
 */
export function ArticleIndex({ posts }: { posts: ArticleRow[] }) {
  const root = useRef<HTMLOListElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-post]").forEach((el) => {
          gsap.fromTo(el, { opacity: 0.3 }, { opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "top 55%", scrub: true } });
          gsap.fromTo(
            el.querySelector("[data-post-num]"),
            { xPercent: -30 },
            { xPercent: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "top 50%", scrub: true } }
          );
          gsap.from(el.querySelector("[data-post-bar]"), {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 70%", once: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="border-t border-rule-strong">
      {posts.map((post, i) => (
        <li key={post.slug} data-post className="relative border-b border-rule-strong">
          <span data-post-bar className="absolute -top-px left-0 h-[2px] w-24 bg-em" aria-hidden />
          <Link
            href={`/blog/${post.slug}`}
            className="wipe group grid gap-6 px-1 py-10 sm:px-3 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-14"
          >
            <span
              data-post-num
              className="num-outline f-wide block font-display text-[4rem] font-bold leading-none tracking-[-0.05em] text-pine/60 group-hover:text-ink sm:text-[5.5rem] lg:col-span-2"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <Tag>{post.category}</Tag>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-char-soft group-hover:text-ink">
                  {post.date} · {post.readTime}
                </span>
              </div>
              <h2 className="f-semi mt-4 font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl lg:text-[1.7rem]">
                {post.title}
              </h2>
              <p className="mt-3 line-clamp-2 max-w-2xl text-sm leading-relaxed text-char group-hover:text-ink" title={post.excerpt}>
                {post.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:pl-6">
              <div className="flex items-center gap-3">
                <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden border border-rule-strong bg-mint">
                  {post.author.avatar ? (
                    <Image src={post.author.avatar} alt={post.author.name} fill sizes="40px" className="object-cover" />
                  ) : (
                    <span className="font-mono text-xs font-bold text-pine">{initials(post.author.name)}</span>
                  )}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-ink">{post.author.name}</span>
                  <span className="block font-mono text-[10.5px] text-char-soft group-hover:text-ink">{post.author.role}</span>
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink">
                <span className="hidden underline decoration-em decoration-2 underline-offset-[6px] group-hover:decoration-ink sm:inline">
                  Read Full Article
                </span>
                <span className="sr-only sm:hidden">Read Full Article</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
