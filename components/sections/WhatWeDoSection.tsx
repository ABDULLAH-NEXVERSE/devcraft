"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { Heading, Index, Lead } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { voxelHover, type Formation } from "@/components/three";

// What the voxels rebuild into while a service row is hovered.
const SHAPE: Record<string, Formation> = {
  "web-development": "browser",
  "mobile-app-development": "phone",
  "custom-software-development": "layers",
  "ecommerce-development": "grid",
  "ui-ux-design": "layers",
  "ai-ml-solutions": "scatter",
  "maintenance-support": "ring",
};

export const WhatWeDoSection: React.FC = () => {
  return (
    <section data-voxel="browser" data-voxel-side="1" data-voxel-scale="0.72" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div data-reveal="heading" className="lg:col-span-7">
            <Index n="01">Services</Index>
            <Heading className="mt-6">
              One partner for the whole build.
            </Heading>
          </div>
          <Lead className="lg:col-span-6 lg:row-start-2">
            Seven disciplines, one team — from the first wireframe to the 3am pager. Hover a line to see it take shape.
          </Lead>
        </div>

        <ul className="mt-16 border-t border-rule-strong lg:mt-24 lg:w-[66%]" onMouseLeave={() => voxelHover(null)}>
          {servicesData.map((s, i) => (
            <li key={s.slug} data-reveal>
              <Link
                href={`/services/${s.slug}`}
                onMouseEnter={() => voxelHover(SHAPE[s.slug] ?? "browser")}
                onFocus={() => voxelHover(SHAPE[s.slug] ?? "browser")}
                className="wipe group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-rule-strong py-5 text-jet outline-none sm:grid-cols-[3.5rem_1fr_auto] sm:py-7"
              >
                <span className="font-mono text-xs text-char-faint transition-colors group-hover:text-jet">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="f-semi block font-display text-xl font-semibold tracking-tight transition-transform duration-500 ease-out-expo group-hover:translate-x-2 sm:text-3xl">
                    {s.title}
                  </span>
                  <span className="mt-1 block max-w-xl text-sm text-char-soft transition-colors group-hover:text-jet/80 max-sm:line-clamp-2">
                    {s.shortDesc}
                  </span>
                </span>
                <span className="flex h-10 w-10 items-center justify-center border border-rule-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-jet group-hover:bg-jet group-hover:text-em sm:h-12 sm:w-12">
                  <ArrowUpRight className="h-4 w-4" aria-hidden />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </GsapReveal>
    </section>
  );
};
