"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { Heading, Index, Lead } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { onImgError } from "@/components/dc/Kit";

// Real artwork per discipline (emerald-lit set — sits inside the palette).
const IMG: Record<string, string> = {
  "web-development": "/assets/webdevelopment1.png",
  "mobile-app-development": "/assets/mobiledevlopment1.png",
  "custom-software-development": "/assets/procurement.png",
  "ecommerce-development": "/assets/e-commerce1.png",
  "ui-ux-design": "/assets/UIandUX1.png",
  "ai-ml-solutions": "/assets/AIandML.png",
  "maintenance-support": "/assets/maintenanceAndSupport.png",
};

const nn = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Services — an expanding image accordion (desktop): seven tall panels, the
 * active one opens to full artwork + copy, the rest stay as labelled slivers.
 * Hover or keyboard-focus a sliver to open it. Mobile: an image-led list.
 */
export const WhatWeDoSection: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36" stagger={0.06}>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div data-reveal="heading" className="lg:col-span-7">
            <Index n="01">Services</Index>
            <Heading className="mt-6">One partner for the whole build.</Heading>
          </div>
          <Lead className="lg:col-span-4 lg:col-start-9">
            Seven disciplines, one team — from the first wireframe to the 3am pager.
          </Lead>
        </div>

        {/* desktop: expanding panels */}
        <ul className="mt-16 hidden h-[600px] gap-2 lg:mt-20 lg:flex">
          {servicesData.map((s, i) => {
            const on = i === active;
            return (
              <li
                key={s.slug}
                data-reveal
                className="relative min-w-0 overflow-hidden transition-[flex-grow] duration-[900ms] ease-out-expo"
                style={{ flexGrow: on ? 6 : 1, flexBasis: 0 }}
                onMouseEnter={() => setActive(i)}
              >
                <Link
                  href={`/services/${s.slug}`}
                  onFocus={() => setActive(i)}
                  aria-label={`${s.title} — ${s.shortDesc}`}
                  className="group absolute inset-0 block bg-ink outline-none focus-visible:ring-2 focus-visible:ring-em"
                >
                  <img
                    src={IMG[s.slug]}
                    alt=""
                    loading={i < 2 ? "eager" : "lazy"}
                    onError={onImgError}
                    className={`absolute inset-0 h-full w-full object-cover transition-[opacity,filter,transform] duration-[900ms] ease-out-expo ${
                      on ? "scale-100 opacity-100 grayscale-0" : "scale-110 opacity-35 grayscale"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10 transition-opacity duration-700 ${on ? "opacity-100" : "opacity-80"}`}
                    aria-hidden
                  />

                  {/* number, always visible */}
                  <span className={`absolute left-5 top-5 font-mono text-[11px] tracking-[0.2em] transition-colors ${on ? "text-em" : "text-paper-soft"}`}>
                    {nn(i)}
                  </span>

                  {/* sliver label (closed) */}
                  <span
                    className={`absolute bottom-6 left-1/2 origin-center -translate-x-1/2 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-paper transition-opacity duration-500 [writing-mode:vertical-rl] rotate-180 ${
                      on ? "opacity-0" : "opacity-100 delay-200"
                    }`}
                    aria-hidden
                  >
                    {s.title}
                  </span>

                  {/* open content */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-8 transition-[opacity,transform] duration-700 ease-out-expo ${
                      on ? "translate-y-0 opacity-100 delay-200" : "pointer-events-none translate-y-6 opacity-0"
                    }`}
                  >
                    <h3 className="f-semi w-[min(34rem,100%)] font-display text-3xl font-semibold leading-tight tracking-tight text-paper xl:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-3 w-[min(30rem,100%)] text-sm leading-relaxed text-paper-soft">{s.shortDesc}</p>
                    <span className="mt-6 inline-flex items-center gap-2 border-b border-em pb-1 text-sm font-semibold text-paper">
                      See how we do it
                      <ArrowUpRight className="h-4 w-4 text-em transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* mobile / tablet: image-led list */}
        <ul className="mt-12 border-t border-rule-strong lg:hidden">
          {servicesData.map((s, i) => (
            <li key={s.slug} data-reveal>
              <Link href={`/services/${s.slug}`} className="group grid grid-cols-[96px_1fr_auto] items-center gap-4 border-b border-rule-strong py-4 sm:grid-cols-[140px_1fr_auto]">
                <span className="relative block aspect-[4/3] overflow-hidden bg-ink">
                  <img src={IMG[s.slug]} alt="" loading="lazy" onError={onImgError} className="h-full w-full object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="font-mono text-[10.5px] tracking-[0.2em] text-char-faint">{nn(i)}</span>
                  <span className="f-semi block font-display text-lg font-semibold tracking-tight text-jet sm:text-xl">{s.title}</span>
                  <span className="mt-0.5 line-clamp-2 block text-sm text-char-soft">{s.shortDesc}</span>
                </span>
                <ArrowUpRight className="h-5 w-5 text-char-soft transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </GsapReveal>
    </section>
  );
};
