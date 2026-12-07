"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ShotFrame } from "@/components/ui/ShotFrame";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { Btn, Heading, Index, Lead } from "@/components/ds";

const work = [
  {
    slug: "kamraj-enterprises",
    name: "Kamraj Enterprises",
    industry: "Logistics / Trade",
    copy: "Global scrap-metal indenting house sourcing for steel mills across South Asia.",
    img: "/images/products/kamraj-enterprises.webp",
    url: "kamrajenterprises.com",
  },
  {
    slug: "prime-commodities",
    name: "Prime Commodities FZE",
    industry: "Logistics / Trade",
    copy: "UAE-based scrap-metal trading company serving mills and foundries across the Middle East.",
    img: "/images/products/prime-commodities.webp",
    url: "primecommoditiesfze.com",
  },
  {
    slug: "etihad-publishers",
    name: "Etihad Publishers & Printers",
    industry: "Publishing & Print",
    copy: "Educational publisher and offset printer — a bilingual English / Urdu platform with a live print-quote builder.",
    img: "/images/products/etihad-publishers.webp",
    url: "etihad-publisher-printer-website.vercel.app",
  },
];

export const CaseStudiesSection: React.FC = () => {
  return (
    <section data-tone="paper" className="t-paper relative border-t border-rule">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Index n="06">Client work</Index>
            <Heading className="mt-6">
              Recent work, running in production.
            </Heading>
          </div>
          <Lead className="self-end lg:col-span-3 lg:col-start-10">Live sites and portals — open any of them right now.</Lead>
        </div>

        <div className="mt-16 lg:mt-24">
          {work.map((w, i) => (
            <div key={w.name} className="grid items-center gap-8 border-t border-rule-strong py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
              <div data-reveal className={`lg:col-span-7 ${i % 2 ? "lg:order-2 lg:col-start-6" : ""}`}>
                <ShotFrame src={w.img} alt={`${w.name} website built by DevCraft`} url={w.url} tone="light" sizes="(max-width: 1024px) 100vw, 58vw" />
              </div>
              <div data-reveal className={`lg:col-span-4 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-9"}`}>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-char-soft">
                  <span className="text-em">{String(i + 1).padStart(2, "0")}</span> — {w.industry}
                </p>
                <h3 className="f-wide mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-jet sm:text-4xl">{w.name}</h3>
                <p className="mt-4 max-w-sm leading-relaxed text-char-soft">{w.copy}</p>
                <Link
                  href={`/work/${w.slug}`}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-jet underline decoration-em decoration-2 underline-offset-[6px]"
                >
                  View case study
                  <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-rule-strong pt-12">
          <Btn href="/work" kind="line">
            See all our work
          </Btn>
        </div>
      </GsapReveal>
    </section>
  );
};
