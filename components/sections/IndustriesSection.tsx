"use client";

import React, { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { industriesData } from "@/data/industriesData";
import { Heading, Index, Lead } from "@/components/ds";
import { Duotone } from "@/components/ui/Duotone";

export const IndustriesSection: React.FC = () => {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const dist = () => el.scrollWidth - window.innerWidth;
        const tw = gsap.to(el, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current!.querySelector("[data-pin]"),
            start: "top top",
            end: () => `+=${dist()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        // each panel's image drifts against the scroll for depth
        gsap.utils.toArray<HTMLElement>("[data-ind-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -8 },
            {
              xPercent: 8,
              ease: "none",
              scrollTrigger: { trigger: img, containerAnimation: tw, start: "left right", end: "right left", scrub: true },
            }
          );
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-voxel="hidden" data-tone="paper" className="t-paper relative">
      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-8 px-5 pt-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-36">
        <div className="lg:col-span-8">
          <Index n="04">Industries</Index>
          <Heading className="mt-6">
            Software that speaks your domain.
          </Heading>
        </div>
        <Lead className="self-end lg:col-span-3 lg:col-start-10">
          Five sectors where the rules are strict and the cost of downtime is real.
        </Lead>
      </div>

      <div data-pin className="relative z-10 overflow-hidden py-14 lg:flex lg:h-screen lg:items-center lg:py-0">
        <div
          ref={track}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 no-scrollbar sm:px-8 lg:snap-none lg:gap-6 lg:overflow-visible lg:px-12 lg:pb-0"
        >
          {industriesData.map((ind, i) => (
            <Link
              key={ind.slug}
              href={`/industries/${ind.slug}`}
              className="group relative flex h-[440px] w-[82vw] shrink-0 snap-start flex-col overflow-hidden border border-rule-strong bg-ink text-paper sm:w-[60vw] lg:h-[72vh] lg:w-[44vw] xl:w-[38vw]"
            >
              <div data-ind-img className="absolute -inset-x-[10%] inset-y-0">
                <Duotone src={ind.heroImage} alt="" imgClassName="transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
              </div>
              <div className="relative flex items-start justify-between p-5 font-mono text-[11px] uppercase tracking-[0.2em] sm:p-7">
                <span className="bg-ink/60 px-2 py-1">
                  {String(i + 1).padStart(2, "0")} / {String(industriesData.length).padStart(2, "0")}
                </span>
                <span className="flex h-10 w-10 items-center justify-center bg-paper text-ink transition-colors duration-300 group-hover:bg-em">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" aria-hidden />
                </span>
              </div>
              <div className="relative mt-auto p-5 sm:p-7">
                <h3 className="f-wide font-display text-3xl font-bold tracking-[-0.03em] sm:text-4xl">{ind.title}</h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-paper-soft">{ind.shortDesc}</p>
                <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-em">
                  {ind.keySolutions.slice(0, 3).map((k) => (
                    <span key={k}>+ {k}</span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
          {/* closing panel */}
          <div className="flex w-[70vw] shrink-0 snap-start flex-col justify-center border border-dashed border-rule-strong p-8 sm:w-[40vw] lg:h-[72vh] lg:w-[26vw]">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-char-soft">Not listed?</p>
            <p className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-jet">
              The patterns carry. Ask us about yours.
            </p>
            <Link href="/industries" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-jet underline decoration-em decoration-2 underline-offset-[6px]">
              All industries <ArrowUpRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
