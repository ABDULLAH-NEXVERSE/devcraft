"use client";

import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Btn, Heading, Index, Lead, Tag } from "@/components/ds";
import { ShotFrame } from "@/components/ui/ShotFrame";

const products = [
  {
    name: "ProRota",
    kind: "Workforce",
    tag: "Workforce management, HR vetting & CRM",
    copy: "An all-in-one platform for service businesses — intelligent scheduling, GPS attendance, SIA/BS7858 compliance tracking, payroll integration and an AI workforce assistant.",
    tags: ["Scheduling", "Compliance", "AI Assistant", "Mobile Apps"],
    img: "/images/products/prorota.webp",
    url: "prorota.app",
  },
  {
    name: "NexEats",
    kind: "Marketplace",
    tag: "Food delivery marketplace",
    copy: "A consumer food-delivery app connecting diners with local restaurants — live order tracking and restaurant onboarding, built bilingual for the Algerian market.",
    tags: ["Marketplace", "Live Tracking", "Restaurant Dashboard"],
    img: "/images/products/nexeats.webp",
    url: "nexeats.app",
  },
  {
    name: "NexRider",
    kind: "Logistics",
    tag: "Delivery rider app",
    copy: "The companion rider app for NexEats — active delivery management, real-time earnings and vehicle details, built for on-the-go use.",
    tags: ["Rider Ops", "Earnings Tracking", "iOS"],
    img: "/assets/nexrider.webp",
    url: undefined,
  },
];
const N = products.length;
const pad = (n: number) => String(n).padStart(2, "0");

export const OurProductsSection: React.FC = () => {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const cards = gsap.utils.toArray<HTMLElement>("[data-stage-card]");
        const copies = gsap.utils.toArray<HTMLElement>("[data-stage-copy]");
        const counter = root.current!.querySelector<HTMLElement>("[data-stage-count]");
        const bar = root.current!.querySelector<HTMLElement>("[data-stage-bar]");
        const names = gsap.utils.toArray<HTMLElement>("[data-stage-name]");

        // Hold on each product, then hand over briskly.
        const settle = (p: number) => {
          const raw = p * (N - 1);
          const base = Math.min(Math.floor(raw), N - 2);
          const f = Math.min(1, Math.max(0, (raw - base - 0.28) / 0.44));
          return base + f * f * (3 - 2 * f);
        };

        const render = (p: number) => {
          const idx = settle(p);
          cards.forEach((el, i) => {
            const d = i - idx;
            const ad = Math.min(Math.abs(d), 2);
            // upcoming cards wait below, tilted back; passed cards fly up and away
            el.style.transform = `translate3d(${d * 6}%, ${d * 62}%, ${-ad * 380}px) rotateX(${d * 24}deg) rotateZ(${d * -3}deg)`;
            el.style.opacity = String(Math.max(0, 1 - ad * 0.7));
            el.style.zIndex = String(10 - Math.round(ad * 3));
            el.style.pointerEvents = ad < 0.5 ? "auto" : "none";
          });
          copies.forEach((el, i) => {
            const d = i - idx;
            const o = Math.max(0, 1 - Math.abs(d) * 1.8);
            el.style.opacity = String(o);
            el.style.transform = `translate3d(0, ${d * 40}px, 0)`;
            el.style.visibility = o < 0.02 ? "hidden" : "visible";
          });
          names.forEach((el, i) => el.classList.toggle("!opacity-100", Math.round(idx) === i));
          if (counter) counter.textContent = pad(Math.min(N, Math.round(idx) + 1));
          if (bar) bar.style.transform = `scaleX(${(idx + 1) / N})`;
        };

        render(0);
        ScrollTrigger.create({
          trigger: root.current!.querySelector("[data-stage-track]"),
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          onUpdate: (self) => render(self.progress),
        });
        return () => [...cards, ...copies].forEach((el) => el.removeAttribute("style"));
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="products" data-voxel="hidden" data-tone="night" className="t-night glow-depth relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />

      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-8 px-5 pt-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-36">
        <div className="lg:col-span-8">
          <Index n="02" tone="night">
            In-house products
          </Index>
          <Heading tone="night" className="mt-6">
            We don&apos;t just build software for clients. We run our own.
          </Heading>
        </div>
        <Lead tone="night" className="self-end lg:col-span-3 lg:col-start-10">
          Three live platforms we own, operate and support ourselves. What we recommend, we run.
        </Lead>
      </div>

      {/* Desktop: pinned 3D stage */}
      <div data-stage-track className="relative z-10 hidden lg:block motion-reduce:!hidden" style={{ height: `${N * 100}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-12 items-center gap-8 px-12">
            {/* left rail: product index */}
            <ol className="col-span-1 space-y-3 self-center font-mono text-[11px] uppercase tracking-[0.15em]">
              {products.map((p, i) => (
                <li key={p.name} data-stage-name className={`text-em transition-opacity duration-300 ${i === 0 ? "!opacity-100" : "opacity-35"}`}>
                  {pad(i + 1)}
                </li>
              ))}
            </ol>

            {/* copy stack */}
            <div className="relative col-span-4 h-[440px]">
              {products.map((p, i) => (
                <div key={p.name} data-stage-copy className="absolute inset-0 flex flex-col justify-center" style={{ opacity: i ? 0 : 1 }}>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper-soft">Product / {p.kind}</p>
                  <h3 className="f-wide mt-4 font-display text-6xl font-bold tracking-[-0.04em] text-paper">{p.name}</h3>
                  <p className="mt-3 text-lg font-medium text-em">{p.tag}</p>
                  <Lead tone="night" className="mt-4 max-w-md !text-[15px]">
                    {p.copy}
                  </Lead>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Tag key={t} tone="night">
                        {t}
                      </Tag>
                    ))}
                  </div>
                  <div className="mt-8">
                    <Btn href="/products" kind="jet" tone="night">
                      Explore {p.name}
                    </Btn>
                  </div>
                </div>
              ))}
            </div>

            {/* 3D card stage */}
            <div className="relative col-span-7 h-[600px]">
              <div className="absolute inset-0 [perspective:1800px]">
                {products.map((p, i) => (
                  <div
                    key={p.name}
                    data-stage-card
                    className="absolute inset-0 flex items-center justify-center will-change-transform"
                    style={{ opacity: i ? 0 : 1 }}
                  >
                    <ShotFrame
                      src={p.img}
                      alt={`${p.name} — ${p.tag}`}
                      url={p.url}
                      sizes="(max-width: 1400px) 55vw, 760px"
                      className={p.img.includes("nexrider") ? "w-[300px]" : "w-full"}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* counter + progress */}
          <div className="absolute inset-x-0 bottom-8">
            <div className="mx-auto flex max-w-[1400px] items-center gap-6 px-12 font-mono text-xs text-paper-soft">
              <span>
                <span data-stage-count>01</span> / {pad(N)}
              </span>
              <div className="h-px flex-1 bg-rule-light">
                <div data-stage-bar className="h-[2px] origin-left bg-em" style={{ transform: `scaleX(${1 / N})` }} />
              </div>
              <span className="uppercase tracking-[0.2em]">Scroll</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / reduced motion: stacked */}
      <div className="relative z-10 mx-auto max-w-[1400px] space-y-20 px-5 pb-24 pt-14 sm:px-8 lg:hidden motion-reduce:!block">
        {products.map((p, i) => (
          <div key={p.name}>
            <ShotFrame
              src={p.img}
              alt={`${p.name} — ${p.tag}`}
              url={p.url}
              tilt={false}
              sizes="100vw"
              className={p.img.includes("nexrider") ? "mx-auto w-[240px]" : ""}
            />
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-paper-soft">
              {pad(i + 1)} / {pad(N)} — {p.kind}
            </p>
            <h3 className="f-wide mt-2 font-display text-4xl font-bold tracking-[-0.04em] text-paper">{p.name}</h3>
            <p className="mt-2 font-medium text-em">{p.tag}</p>
            <Lead tone="night" className="mt-3 !text-[15px]">
              {p.copy}
            </Lead>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Tag key={t} tone="night">
                  {t}
                </Tag>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="h-10 lg:h-16" aria-hidden />
    </section>
  );
};
