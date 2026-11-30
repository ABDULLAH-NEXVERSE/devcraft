import React from "react";
import { careersData } from "@/data/careersData";
import { Laptop, HeartHandshake, ShieldCheck, Sparkles, Check } from "lucide-react";
import { Btn, Heading, Index, Lead, RegMarks, Scramble, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { StudioParallax } from "./StudioParallax";

export const metadata = {
  title: "Careers & Culture | DevCraft Global Engineering",
  description:
    "Join DevCraft's elite engineering squad. Open roles in Agentic AI, Next.js Platform Architecture, React Native Mobile, and Technical Delivery Management.",
};

const perks = [
  {
    title: "M-Series Silicon & Tools",
    desc: "Top-spec Apple hardware, multi-monitor setups, and full access to premier dev tools and AI models.",
    icon: Laptop,
  },
  {
    title: "True Autonomy & Ownership",
    desc: "Direct architectural decision-making with zero layers of non-technical product management.",
    icon: Sparkles,
  },
  {
    title: "Global Edge Remote",
    desc: "Work from anywhere with core collaboration hours aligned to the UK/European business day.",
    icon: HeartHandshake,
  },
  {
    title: "Health & Equity Participation",
    desc: "Comprehensive health coverage, competitive compensation, and long-term venture equity.",
    icon: ShieldCheck,
  },
];

const principles = [
  {
    n: "01",
    k: "Autonomy",
    title: "Direct Architectural Ownership",
    copy: "Engineers own systems from initial architectural RFC to production edge deployment. No layers of non-technical management.",
  },
  {
    n: "02",
    k: "Highest Bar",
    title: "Zero Technical Debt Policy",
    copy: "We prioritize strict typing, automated test coverage (>90%), and clean documentation over quick-and-dirty hackery.",
  },
  {
    n: "03",
    k: "Cutting Edge",
    title: "Modern Tooling Exclusively",
    copy: "We work with Next.js 15, React 19, LangGraph, Claude 3.5, and distributed edge cloud systems daily.",
  },
];

export default function CareersPage() {
  return (
    <div className="relative">
      {/* 01 · Hero (ink) */}
      <section data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
            <Scramble text="Careers / Engineering culture" />
            <span className="hidden items-center gap-2 sm:flex">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
              </span>
              <Scramble text={`${careersData.length} open roles`} />
            </span>
          </div>

          <div className="grid grid-cols-1 gap-10 pb-16 pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-20">
            <div className="lg:col-span-9" data-reveal="heading">
              <Heading as="h1" size="hero" tone="ink">
                <span className="block">Build for Impact.</span>
                <span className="block text-paper-soft">Master the Craft.</span>
              </Heading>
            </div>
            <div className="lg:col-span-6" data-reveal>
              <Lead tone="ink" className="max-w-xl">
                We operate as an agile, highly-skilled engineering studio where craftsmanship is celebrated, bureaucracy is
                dismantled, and every engineer shapes mission-critical architectures.
              </Lead>
              <div className="mt-9 flex flex-wrap gap-3">
                <Btn href="#openings" kind="jet" tone="ink">
                  View open roles
                </Btn>
              </div>
            </div>
          </div>
        </GsapReveal>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* 02 · Studio (paper) — scrubbed parallax photo pair */}
      <section data-tone="paper" className="t-paper relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <GsapReveal className="mb-14 lg:mb-20">
            <div data-reveal="heading" className="lg:w-2/3">
              <Index n="01">The studio</Index>
              <Heading className="mt-6">Where the work actually happens.</Heading>
            </div>
          </GsapReveal>
          <StudioParallax />
        </div>
      </section>

      {/* 03 · Principles (night) */}
      <section data-tone="night" className="t-night glow-depth relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="heading" className="lg:w-2/3">
            <Index n="02" tone="night">
              Engineering principles
            </Index>
            <Heading tone="night" className="mt-6">
              Three rules every engineer here works by.
            </Heading>
          </div>
          <div className="mt-16 grid grid-cols-1 border-t border-rule-light md:grid-cols-3 lg:mt-24">
            {principles.map((p, i) => (
              <article
                key={p.n}
                data-reveal
                className={`py-10 md:py-12 ${i ? "border-t border-rule-light md:border-l md:border-t-0 md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
              >
                <p className="num-outline f-wide font-display text-[5rem] font-bold leading-none tracking-[-0.05em] text-paper/40 sm:text-[6.5rem]">
                  {p.n}
                </p>
                <span className="mt-8 block h-[2px] w-16 bg-em" aria-hidden />
                <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.22em] text-em">{p.k}</p>
                <h3 className="f-semi mt-3 font-display text-2xl font-semibold tracking-tight text-paper">{p.title}</h3>
                <p className="mt-4 leading-relaxed text-paper-soft">{p.copy}</p>
              </article>
            ))}
          </div>
        </GsapReveal>
      </section>

      {/* 04 · Perks (mint) */}
      <section data-tone="mint" className="t-mint relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div data-reveal="heading" className="lg:col-span-7">
              <Index n="03" tone="mint">
                Squad benefits
              </Index>
              <Heading tone="mint" className="mt-6">
                Engineered for Focus
              </Heading>
            </div>
          </div>
          <div className="mt-16 grid grid-cols-1 border-t border-rule-strong sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
            {perks.map((p, i) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.title}
                  data-reveal
                  className={`group border-b border-rule-strong py-10 sm:pr-6 lg:border-b-0 ${i % 2 ? "sm:border-l sm:pl-6" : ""} ${
                    i === 2 ? "lg:border-l lg:pl-6" : ""
                  }`}
                >
                  <span className="flex h-10 w-10 items-center justify-center border border-rule-strong text-ink transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-em">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <h3 className="f-semi mt-8 font-display text-xl font-semibold tracking-tight text-ink">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-char">{p.desc}</p>
                </article>
              );
            })}
          </div>
        </GsapReveal>
      </section>

      {/* 05 · Open positions (paper) */}
      <section id="openings" data-tone="paper" className="t-paper relative scroll-mt-20">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div data-reveal="heading" className="lg:w-2/3">
            <Index n="04">Active openings</Index>
            <Heading className="mt-6">Current Opportunities</Heading>
          </div>

          <ol className="mt-16 border-t border-rule-strong lg:mt-24">
            {careersData.map((job, i) => (
              <li key={job.id} data-reveal className="grid grid-cols-1 gap-8 border-b border-rule-strong py-12 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-5">
                  <p className="font-mono text-[11px] text-char-faint">{String(i + 1).padStart(2, "0")}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Tag>{job.department}</Tag>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-char-soft">
                      {job.type} · {job.location}
                    </span>
                  </div>
                  <h3 className="f-semi mt-5 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{job.title}</h3>
                  <Btn href="/contact" kind="jet" className="mt-8">
                    Apply for Position
                  </Btn>
                </div>

                <div className="lg:col-span-7">
                  <p className="leading-relaxed text-char">{job.summary}</p>
                  <div className="mt-8 grid gap-8 border-t border-rule pt-6 md:grid-cols-2">
                    <div>
                      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-char-faint">Key Responsibilities</h4>
                      <ul className="space-y-2 text-sm text-char">
                        {job.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine" aria-hidden />
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-char-faint">Primary Technologies</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {job.technologies.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </GsapReveal>
      </section>
    </div>
  );
}
