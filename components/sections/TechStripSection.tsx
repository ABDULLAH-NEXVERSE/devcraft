"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  SiReact,
  SiNextdotjs,
  SiLaravel,
  SiFlutter,
  SiNodedotjs,
  SiPython,
  SiWordpress,
  SiTypescript,
  SiFigma,
} from "react-icons/si";
import { Heading, Index, Lead } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";

// three.js — client only
const TechGrains = dynamic(() => import("@/components/three/TechGrains").then((m) => m.TechGrains), { ssr: false });

// Logos are rendered monochrome — brand colours would break the four-colour palette.
const stack = [
  { name: "React", Icon: SiReact, role: "Interfaces" },
  { name: "Next.js", Icon: SiNextdotjs, role: "Web platforms" },
  { name: "TypeScript", Icon: SiTypescript, role: "Type-safe code" },
  { name: "Laravel", Icon: SiLaravel, role: "Back-ends" },
  { name: "Flutter", Icon: SiFlutter, role: "Mobile" },
  { name: "Node.js", Icon: SiNodedotjs, role: "APIs & services" },
  { name: "Python", Icon: SiPython, role: "AI & data" },
  { name: "WordPress", Icon: SiWordpress, role: "Content sites" },
  { name: "Figma", Icon: SiFigma, role: "Design systems" },
];

export const TechStripSection: React.FC = () => {
  const iconsRoot = useRef<HTMLUListElement>(null);
  const [hover, setHover] = useState<number | null>(null);
  return (
    // the grain field owns this section — it opens as the V, then becomes each mark
    <section data-voxel="hidden" data-tone="night" className="t-night glow-depth relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36" stagger={0.06}>
        <div data-reveal="heading" className="lg:w-[55%]">
          <Index n="07" tone="night">
            Stack
          </Index>
          <Heading tone="night" className="mt-6">
            Modern tools, chosen for the long run.
          </Heading>
          <Lead tone="night" className="mt-6 max-w-lg">
            High-performance frameworks picked for speed, scalability and long-term security — not for the hype cycle.
          </Lead>
        </div>

        <TechGrains
          items={stack}
          iconsRoot={iconsRoot}
          hover={hover}
          className="mx-auto mt-12 aspect-square w-full max-w-[360px] lg:absolute lg:right-12 lg:top-1/2 lg:mt-0 lg:w-[38%] lg:max-w-[560px] lg:-translate-y-1/2"
        />

        <ul ref={iconsRoot} onMouseLeave={() => setHover(null)} className="mt-16 grid grid-cols-2 border-l border-t border-rule-light sm:grid-cols-3 lg:mt-20 lg:w-[55%]">
          {stack.map(({ name, Icon, role }, i) => (
            <li key={name} data-reveal className="border-b border-r border-rule-light" onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} onBlur={() => setHover(null)} tabIndex={0}>
              <div className="wipe group flex h-full flex-col gap-6 p-5 sm:p-7">
                <Icon data-tech-icon className="h-7 w-7 text-paper transition-colors duration-300 group-hover:text-ink" aria-hidden />
                <div>
                  <p className="font-display text-lg font-semibold text-paper transition-colors duration-300 group-hover:text-ink">{name}</p>
                  <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-paper-faint transition-colors duration-300 group-hover:text-ink/70">
                    {role}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link
          href="/technologies"
          className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-paper underline decoration-em decoration-2 underline-offset-[6px] hover:text-em"
        >
          Full technology map →
        </Link>
      </GsapReveal>
    </section>
  );
};
