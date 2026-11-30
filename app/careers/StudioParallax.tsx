"use client";

import React, { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Signature scroll moment for /careers: the two studio photos drift at
 * different speeds (scrubbed parallax) while their frames reveal.
 */
export function StudioParallax() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-shot]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(12% 0% 12% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.out", duration: 1.4, scrollTrigger: { trigger: el, start: "top 85%", once: true } }
          );
          gsap.fromTo(
            el.querySelector("[data-shot-img]"),
            { yPercent: -8, scale: 1.12 },
            { yPercent: 8, scale: 1.12, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } }
          );
        });
      });
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 1024px)", () => {
        // the smaller frame travels against the larger one
        gsap.fromTo(
          "[data-shot-b]",
          { y: 160 },
          { y: -60, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const shots = [
    {
      src: "/assets/hero/engineering-culture-team.webp",
      alt: "DevCraft Collaborative Engineering Sprint",
      label: "Studio Culture",
      title: "High-Caliber Engineering Pairings",
      sizes: "(max-width: 1024px) 100vw, 60vw",
      box: "lg:col-span-7 aspect-[4/3] sm:aspect-[16/11]",
      priority: true,
    },
    {
      src: "/assets/hero/systems-lab-office.jpg",
      alt: "DevCraft Systems Laboratory Office",
      label: "Systems Lab",
      title: "Dedicated Testing & Research Hubs",
      sizes: "(max-width: 1024px) 100vw, 40vw",
      box: "lg:col-span-5 aspect-[4/3] lg:aspect-[4/5]",
      priority: false,
    },
  ];

  return (
    <div ref={root} className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
      {shots.map((s, i) => (
        <figure key={s.src} data-shot-b={i === 1 ? "" : undefined} className={i === 1 ? "lg:col-span-5" : "lg:col-span-7"}>
          <div data-shot className={`relative overflow-hidden border border-rule-strong bg-mint ${s.box.replace(/lg:col-span-\d+ ?/, "")}`}>
            <div data-shot-img className="absolute inset-0">
              <Image src={s.src} alt={s.alt} fill sizes={s.sizes} className="object-cover" priority={s.priority} />
            </div>
          </div>
          <figcaption className="mt-5 flex items-baseline justify-between gap-4 border-t border-rule-strong pt-4">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-soft">
              [{String(i + 1).padStart(2, "0")}] {s.label}
            </span>
            <span className="f-semi text-right font-display text-base font-semibold tracking-tight text-ink sm:text-lg">{s.title}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
