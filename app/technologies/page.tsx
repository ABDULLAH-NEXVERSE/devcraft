"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { technologiesData } from "@/data/technologiesData";
import { Btn, Heading, Index, Lead, RegMarks, Scramble, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { MonoLogo } from "./MonoLogo";
import { Cpu, CheckCircle2, Layers, Globe, Smartphone, Server, Code2, Zap, ShieldCheck, TrendingUp } from "lucide-react";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const pad = (n: number) => String(n).padStart(2, "0");
const TOTAL = technologiesData.reduce((acc, cat) => acc + cat.items.length, 0);

/* Category icon map */
const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Frontend Development": Globe,
  "Backend & Systems Architecture": Server,
  "Mobile App Development": Smartphone,
  "CMS & Web Platforms": Layers,
  "AI & Machine Learning": Zap,
  "Infrastructure & Deployment": ShieldCheck,
  "UI/UX & Product Design": Code2,
  "Growth & Technical SEO": TrendingUp,
};
const CatIcon = ({ title, className = "h-4 w-4" }: { title: string; className?: string }) => {
  const I = CATEGORY_ICONS[title] ?? Cpu;
  return <I className={className} />;
};

/* ------------------------------------------------------------------ */
/*  01 · Hero — ink                                                    */
/* ------------------------------------------------------------------ */
function TechHero() {
  const root = useRef<HTMLElement>(null);
  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.55)
          .from("[data-h-row]", { autoAlpha: 0, x: 24, duration: 0.8, stagger: 0.05 }, 0.7);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div
          data-h-fade
          className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft"
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
            </span>
            <Scramble text="Engineering stack // Battle-tested in production" />
          </span>
          <span className="hidden md:block">
            <Scramble text={`${TOTAL} technologies · ${technologiesData.length} domains`} />
          </span>
        </div>

        <div className="grid gap-14 pb-20 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-16">
          <div className="lg:col-span-7">
            <Heading as="h1" size="hero" tone="ink">
              {["Selected", "technologies,", "applied with intent."].map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </Heading>
            <Lead tone="ink" className="mt-8 max-w-xl">
              <span data-h-fade className="block">
                We don&apos;t chase fads or force every problem into a single framework. We vet and select modern,
                battle-tested technologies suited to your platform&apos;s concurrency, speed, and maintenance
                requirements.
              </span>
            </Lead>
            <div data-h-fade className="mt-9 flex flex-wrap gap-3">
              <Btn href="/contact" kind="jet" tone="ink">
                Discuss your stack
              </Btn>
              <Btn href="/services" kind="line" tone="ink">
                View services
              </Btn>
            </div>
          </div>

          {/* stack domains */}
          <div className="self-end lg:col-span-4 lg:col-start-9">
            <p data-h-fade className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-faint">
              Stack domains
            </p>
            <ol className="mt-4 border-t border-rule-light">
              {technologiesData.map((cat, i) => (
                <li key={cat.title} data-h-row className="flex items-center gap-3 border-b border-rule-light py-3 text-sm">
                  <span className="w-6 font-mono text-[10.5px] text-em">{pad(i + 1)}</span>
                  <CatIcon title={cat.title} className="h-4 w-4 shrink-0 text-paper-soft" />
                  <span className="flex-1 text-paper">{cat.title}</span>
                  <span className="font-mono text-[10.5px] text-paper-faint">
                    {cat.items.length} tech{cat.items.length > 1 ? "s" : ""}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <RegMarks className="text-paper-faint" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · Category explorer — paper, tabs                               */
/* ------------------------------------------------------------------ */
function CategoryExplorer() {
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const cat = technologiesData[active];

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!panel.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tw = gsap.from(panel.current.querySelectorAll("[data-x-item]"), {
      autoAlpha: 0,
      y: 16,
      duration: 0.5,
      stagger: 0.06,
      ease: "power3.out",
    });
    return () => {
      tw.progress(1).kill();
    };
  }, [active]);

  return (
    <section data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <GsapReveal className="grid gap-8 lg:grid-cols-12">
          <div data-reveal="heading" className="lg:col-span-8">
            <Index n="01">Stack explorer</Index>
            <Heading className="mt-6">
              Deep-dive each domain, layer by layer.
            </Heading>
          </div>
        </GsapReveal>

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12">
          {/* selector */}
          <div role="tablist" aria-label="Technology domains" className="min-w-0 border-t border-rule-strong lg:col-span-4">
            {technologiesData.map((c, i) => {
              const on = i === active;
              return (
                <button
                  key={c.title}
                  role="tab"
                  id={`tab-${i}`}
                  aria-selected={on}
                  aria-controls="tech-panel"
                  onClick={() => setActive(i)}
                  className={`group flex w-full items-center gap-3 border-b border-rule-strong px-3 py-3.5 text-left transition-colors duration-300 ${
                    on ? "bg-ink text-paper" : "wipe text-ink hover:text-ink"
                  }`}
                >
                  <span className={`w-6 font-mono text-[10.5px] ${on ? "text-em" : "text-char-faint group-hover:text-ink"}`}>{pad(i + 1)}</span>
                  <CatIcon title={c.title} className={`h-4 w-4 shrink-0 ${on ? "text-em" : "text-char-soft group-hover:text-ink"}`} />
                  <span className="min-w-0 flex-1 truncate text-sm font-semibold">{c.title}</span>
                  <span className={`font-mono text-[10px] ${on ? "text-paper-soft" : "text-char-faint group-hover:text-ink"}`}>
                    {c.items.length}
                    <span className="hidden sm:inline"> technologies</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* panel */}
          <div ref={panel} id="tech-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="min-w-0 lg:col-span-8">
            <div className="border-b border-rule-strong pb-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-pine">
                Domain {pad(active + 1)} / {pad(technologiesData.length)}
              </p>
              <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{cat.title}</h3>
              <p className="mt-3 max-w-2xl leading-relaxed text-char-soft">{cat.description}</p>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {cat.items.map((tech) => (
                <div key={tech.name} data-x-item className="flex flex-col justify-between border border-rule-strong p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-ink text-paper">
                          <MonoLogo name={tech.name} className="h-5 w-5" />
                        </span>
                        <h4 className="font-display text-base font-semibold text-ink">{tech.name}</h4>
                      </div>
                      {tech.badge && <Tag>{tech.badge}</Tag>}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-char-soft">{tech.whatWeUseItFor}</p>
                  </div>
                  <p className="mt-5 flex items-center gap-1.5 border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-pine">
                    <CheckCircle2 className="h-3 w-3" aria-hidden />
                    Production battle-tested
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · Full stack — night. Signature: layers stack and assemble.     */
/*  Desktop: each domain layer pins just below the previous one; the   */
/*  covered layer recedes and the mini stack diagram fills in.         */
/*  Mobile / reduced motion: a plain list of layers.                   */
/* ------------------------------------------------------------------ */
const LAYER_TOP = 104; // px from viewport top where the first layer pins
const LAYER_STEP = 14; // visible edge of each covered layer

function StackLayers() {
  const root = useRef<HTMLElement>(null);
  const [built, setBuilt] = useState(0);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-layer]");
        layers.forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: `top ${LAYER_TOP + i * LAYER_STEP + 2}px`,
            onEnter: () => setBuilt(i + 1),
            onLeaveBack: () => setBuilt(i),
          });
        });
        return () => setBuilt(0);
      });
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-layer]");
        layers.forEach((el, i) => {
          const next = layers[i + 1];
          if (!next) return;
          const st = {
            trigger: next,
            start: "top 85%",
            end: `top ${LAYER_TOP + (i + 1) * LAYER_STEP}px`,
            scrub: true,
          };
          gsap.to(el.querySelector("[data-layer-body]"), { scale: 0.96, transformOrigin: "50% 0%", ease: "none", scrollTrigger: st });
          gsap.to(el.querySelector("[data-layer-shade]"), { opacity: 0.55, ease: "none", scrollTrigger: st });
        });
        // layers rise into place as they arrive
        layers.forEach((el) => {
          gsap.from(el.querySelector("[data-layer-body]"), {
            y: 60,
            rotateX: -8,
            transformPerspective: 1200,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "top 60%", scrub: true },
          });
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="night" className="t-night glow-depth relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:py-36">
        {/* left: heading + assembling stack diagram */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-[104px]">
            <GsapReveal>
              <div data-reveal="heading">
                <Index n="02" tone="night">
                  Complete stack reference
                </Index>
                <Heading tone="night" size="md" className="mt-6">
                  Every tool, vetted and production-proven.
                </Heading>
                <Lead tone="night" className="mt-6">
                  No technology here was chosen for buzzword appeal. Each is deployed in live systems for DevCraft
                  clients or our own proprietary platforms.
                </Lead>
              </div>
            </GsapReveal>

            <div className="mt-12 hidden lg:block" aria-hidden>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-faint">
                Layers assembled <span className="text-em">{pad(built)}</span> / {pad(technologiesData.length)}
              </p>
              <div className="mt-5 flex flex-col-reverse gap-1.5">
                {technologiesData.map((c, i) => (
                  <div
                    key={c.title}
                    className={`flex h-6 items-center justify-between border px-2.5 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-all duration-500 ease-out-expo ${
                      i < built
                        ? "translate-x-0 border-em/60 bg-em-wash text-paper"
                        : "translate-x-6 border-rule-light text-paper-faint opacity-40"
                    }`}
                    style={{ marginLeft: `${(technologiesData.length - 1 - i) * 4}px` }}
                  >
                    <span className="truncate">{c.title}</span>
                    <span className={i < built ? "text-em" : ""}>L{pad(i + 1)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* right: the layers */}
        <ol className="space-y-6 lg:col-span-8 lg:space-y-10">
          {technologiesData.map((category, ci) => (
            <li
              key={category.title}
              data-layer
              className="lg:sticky"
              style={{ top: `${LAYER_TOP + ci * LAYER_STEP}px` } as React.CSSProperties}
            >
              <div data-layer-body className="relative border border-rule-light bg-night">
                <div className="flex flex-wrap items-start gap-4 border-b border-rule-light bg-ink p-5 sm:p-7">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-rule-light text-em">
                    <CatIcon title={category.title} className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-faint">
                      Layer <span className="text-em">L{pad(ci + 1)}</span> · {category.items.length} tech
                      {category.items.length > 1 ? "s" : ""}
                    </p>
                    <h3 className="f-semi mt-1.5 font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">{category.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-paper-soft">{category.description}</p>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((tech, ti) => (
                    <div
                      key={tech.name}
                      className={`group flex flex-col justify-between border-rule-light p-5 sm:p-6 ${ti ? "border-t sm:border-t-0 sm:border-l" : ""}`}
                    >
                      <div>
                        <div className="flex items-center gap-3">
                          <MonoLogo name={tech.name} className="h-6 w-6 shrink-0 text-paper transition-colors duration-300 group-hover:text-em" />
                          <h4 className="font-display text-base font-semibold text-paper">{tech.name}</h4>
                        </div>
                        {tech.badge && (
                          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-em">{tech.badge}</p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-paper-soft">{tech.whatWeUseItFor}</p>
                      </div>
                      <p className="mt-5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper-faint">
                        <CheckCircle2 className="h-3 w-3 text-em" aria-hidden />
                        Production battle-tested
                      </p>
                    </div>
                  ))}
                </div>
                <div data-layer-shade className="pointer-events-none absolute inset-0 bg-ink opacity-0" aria-hidden />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Manifesto — mint, giant numerals                              */
/* ------------------------------------------------------------------ */
const PRINCIPLES = [
  {
    num: "01",
    title: "Right Tool for the Problem",
    body: "We evaluate concurrency requirements, team maintainability, and long-term costs before choosing any framework. No forced fits.",
  },
  {
    num: "02",
    title: "Battle-Tested Before Deployed",
    body: "Every technology in our stack is already running in production — either in a client system or in one of our own live platforms.",
  },
  {
    num: "03",
    title: "Stack Transparency",
    body: "We document every architectural decision. You always know what's under the hood and why it was chosen.",
  },
  {
    num: "04",
    title: "No Vendor Lock-In",
    body: "We architect for portability. You retain full ownership, full access, and full ability to switch vendors as your business scales.",
  },
];

function StackManifesto() {
  return (
    <section data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36" stagger={0.1}>
        <div data-reveal="heading" className="lg:w-2/3">
          <Index n="03" tone="mint">
            Stack selection philosophy
          </Index>
          <Heading tone="mint" className="mt-6">
            Why our stack is different from typical agencies.
          </Heading>
        </div>
        <div className="mt-16 grid border-t border-rule-strong sm:grid-cols-2 lg:mt-24">
          {PRINCIPLES.map((p, i) => (
            <div
              key={p.num}
              data-reveal
              className={`border-b border-rule-strong py-10 sm:px-8 lg:py-14 ${i % 2 ? "sm:border-l" : "sm:pl-0"}`}
            >
              <p className="num-outline f-wide font-display text-[5rem] font-bold leading-[0.8] tracking-[-0.05em] text-ink/50 sm:text-[6.5rem]">
                {p.num}
              </p>
              <p className="mt-8 font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-soft">Principle {p.num}</p>
              <h3 className="f-semi mt-2 font-display text-2xl font-semibold tracking-tight text-ink">{p.title}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-char-soft">{p.body}</p>
            </div>
          ))}
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */
export default function TechnologiesPage() {
  return (
    <div className="relative overflow-x-clip">
      <TechHero />
      <CategoryExplorer />
      <StackLayers />
      <StackManifesto />
    </div>
  );
}
