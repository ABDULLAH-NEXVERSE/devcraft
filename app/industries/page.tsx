"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ArrowDown, Truck, ShieldCheck, ShoppingBag, CreditCard, Activity, Smartphone, Server } from "lucide-react";
import { industriesData, type IndustryDetail } from "@/data/industriesData";
import { Heading, Index, Lead, RegMarks, Scramble, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { Duotone } from "@/components/ui/Duotone";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ */
/*  Icon mapping                                                       */
/* ------------------------------------------------------------------ */
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Truck,
  ShieldCheck,
  ShoppingBag,
  CreditCard,
  Activity,
};

/* Regulatory standards per domain */
const REGULATORY_MATRIX = [
  {
    domain: "Logistics & Fleet Ops",
    mandate: "Real-Time Telemetry & Cross-Border Customs",
    standard: "Sub-Second GPS Geofencing, WebSocket Telemetry, Multi-Currency Escrow Settlement",
    scope: "Field driver applications operating under erratic mobile connectivity with automated dispatch.",
    primarySystem: "NexEats & NexRider Fleet // Kamraj Global",
    slug: "logistics-delivery",
  },
  {
    domain: "Procurement & Compliance",
    mandate: "British Standard BS 7858 & SIA 5-Year Vetting",
    standard: "Continuous SIA Licence Monitoring, 5-Year Employment Verification, Role-Based Access Control",
    scope: "Auditable candidate screening engines slashing multi-week vetting delays to under 3 days.",
    primarySystem: "ProRota Vetting Suite // Duralean UK",
    slug: "procurement-compliance",
  },
  {
    domain: "E-Commerce & Retail",
    mandate: "PSD2 SCA & High-Concurrency Marketplace Payouts",
    standard: "PCI-DSS Level 1 Encryption, Automated Multi-Vendor Escrow Splits, Edge Image Optimization",
    scope: "Headless ordering storefronts engineered for sub-second page loads during peak checkout traffic.",
    primarySystem: "NexEats Ordering Engine // Jay Samuel Studio",
    slug: "ecommerce-retail",
  },
  {
    domain: "Fintech & Advisory",
    mandate: "Cryptographic Data Protection & Banking Gateways",
    standard: "Hardware-Backed Key Vaults, Automated Recurring Ledger Billing, End-to-End Audit Logs",
    scope: "Institutional financial advisory portals and usage-based automated subscription billing pipelines.",
    primarySystem: "Tal-encia Advisory // ProCRM Enterprise",
    slug: "fintech",
  },
  {
    domain: "Healthcare & Clinical",
    mandate: "HIPAA, GDPR Article 9 & Clinical Rostering",
    standard: "Encrypted Biometric Check-ins, Enhanced DBS Verification, Shift Constraint Solver",
    scope: "Multi-ward healthcare staff scheduling resolving complex union constraints with zero administrative chaos.",
    primarySystem: "ProRota Healthcare // Duralean Cleanroom",
    slug: "healthcare",
  },
];

const FIELD_REALITY = [
  {
    label: "Offline-First Resilience:",
    body: "Check-ins and GPS coordinates must queue locally when mobile signals drop in basement facilities or remote delivery routes.",
  },
  {
    label: "High-Contrast Sunlight Readability:",
    body: "Delivery riders and scrap yard inspectors require high-contrast UI elements legible under blinding daylight.",
  },
  {
    label: "Zero-Friction Biometrics:",
    body: "FaceID and fingerprint clock-ins eliminate manual PIN entry errors during high-volume shift turnarounds.",
  },
];

const COMMAND_CENTER = [
  {
    label: "Real-Time WebSocket Mesh:",
    body: "Operations dispatchers view live fleet movements with sub-second telemetry updates and zero manual page refreshes.",
  },
  {
    label: "Automated Constraint Solvers:",
    body: "Shift allocation algorithms instantly match qualified, SIA-vetted staff against complex customer site requirements.",
  },
  {
    label: "Exportable Statutory Audit Logs:",
    body: "Instant CSV and PDF generation for regulatory inspectors and client SLA compliance reporting.",
  },
];

/* ------------------------------------------------------------------ */
/*  Dual-shore clocks (UK & Pakistan)                                  */
/* ------------------------------------------------------------------ */
function useShoreClocks() {
  const [t, setT] = useState({ uk: "", pk: "" });
  useEffect(() => {
    const fmt = (tz: string) =>
      new Date().toLocaleTimeString("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const update = () => {
      try {
        setT({ uk: fmt("Europe/London"), pk: fmt("Asia/Karachi") });
      } catch {
        setT({ uk: "Active GMT", pk: "Active PKT" });
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

/* ------------------------------------------------------------------ */
/*  01 · Hero — dark ink, sector index                                 */
/* ------------------------------------------------------------------ */
function IndustriesHero({ industries }: { industries: IndustryDetail[] }) {
  const root = useRef<HTMLElement>(null);
  const clocks = useShoreClocks();

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.55)
          .from("[data-h-cell]", { autoAlpha: 0, y: 28, duration: 0.9, stagger: 0.07 }, 0.75)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* status strip */}
        <div
          data-h-fade
          className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft"
        >
          <span className="flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-em opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-em" />
            </span>
            <Scramble text={`Sector cartography // ${industries.length} regulated verticals`} />
          </span>
          <span className="hidden md:block">
            <Scramble text="Zero generic code · Field-tested domain blueprints" />
          </span>
        </div>

        <div className="grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-9">
            <Heading as="h1" size="hero" tone="ink">
              {["Software that speaks", "the domain."].map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className="block">
                    {line}
                  </span>
                </span>
              ))}
            </Heading>
          </div>
          <div className="lg:col-span-6">
            <Lead tone="ink" className="max-w-xl">
              <span data-h-fade className="block">
                Generic web agencies stumble when confronted with BS 7858 compliance vetting, low-latency fleet
                dispatch, or high-concurrency marketplace settlement. DevCraft engineers custom vertical architectures
                shaped around how each industry actually operates.
              </span>
            </Lead>
          </div>
          {/* dual-shore clocks */}
          <div data-h-fade className="grid grid-cols-2 self-end border-t border-rule-light lg:col-span-5 lg:col-start-8 lg:border-t-0">
            {[
              { k: "UK · Architecture sprint", v: clocks.uk || "12:00:00", s: "Active sprint" },
              { k: "Pakistan · Engineering lab", v: clocks.pk || "17:00:00", s: "Continuous build" },
            ].map((c, i) => (
              <div key={c.k} className={`pt-5 lg:border-t lg:border-rule-light ${i ? "border-l border-rule-light pl-4 sm:pl-6" : "pr-4"}`}>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper-faint">{c.k}</p>
                <p className="mt-2 font-mono text-xl font-semibold tabular-nums text-paper sm:text-2xl" suppressHydrationWarning>
                  {c.v}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-em">{c.s}</p>
              </div>
            ))}
          </div>
        </div>

        {/* sector index */}
        <nav aria-label="Industry sectors" className="relative border-t border-rule-light">
          <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/5 bg-em" aria-hidden />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-5">
            {industries.map((ind, i) => {
              const Icon = ICON_MAP[ind.icon] ?? Truck;
              return (
                <li
                  key={ind.slug}
                  data-h-cell
                  className={`border-b border-rule-light lg:border-b-0 ${i % 2 ? "sm:border-l" : ""} ${i ? "lg:border-l" : "lg:border-l-0"} border-rule-light`}
                >
                  <a
                    href={`#domain-${ind.slug}`}
                    className="wipe group flex h-full items-center gap-4 px-1 py-5 text-paper transition-colors duration-300 hover:text-ink sm:px-5 lg:flex-col lg:items-start lg:gap-10 lg:py-8"
                  >
                    <span className="flex shrink-0 items-center justify-between gap-3 lg:w-full">
                      <span className="font-mono text-[11px] tracking-[0.2em] text-em transition-colors group-hover:text-ink">
                        {pad(i + 1)}
                      </span>
                      <Icon className="hidden h-4 w-4 text-paper-soft transition-colors group-hover:text-ink lg:block" />
                    </span>
                    <span className="flex min-w-0 flex-1 items-center justify-between gap-3 lg:w-full">
                      <span className="f-semi font-display text-lg font-semibold leading-tight tracking-tight">{ind.title}</span>
                      <ArrowDown className="h-4 w-4 shrink-0 opacity-60 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden />
                    </span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <RegMarks className="text-paper-faint" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · Domain chapters — paper, sticky duotone sector index          */
/*  Signature: on desktop the left frame stays put while the chapters   */
/*  scroll; the active sector, its duotone image and the progress rail  */
/*  advance with the scroll.                                            */
/* ------------------------------------------------------------------ */
function DomainChapters({ industries }: { industries: IndustryDetail[] }) {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useIsoLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-chapter]").forEach((el, i) => {
          ScrollTrigger.create({
            trigger: el,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => self.isActive && setActive(i),
          });
        });
      });
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-rail]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-chapters]", start: "top 55%", end: "bottom 55%", scrub: true },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const current = industries[active];

  return (
    <section ref={root} id="domains" data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 pb-24 pt-24 sm:px-8 lg:px-12 lg:pb-36 lg:pt-36">
        <GsapReveal className="grid gap-8 lg:grid-cols-12">
          <div data-reveal="heading" className="lg:col-span-8">
            <Index n="01">Domain exploration</Index>
            <Heading className="mt-6">
              One blueprint per vertical.
            </Heading>
          </div>
          <Lead className="self-end lg:col-span-3 lg:col-start-10">
            Each sector below: the operational friction, how we architect around it, and the live systems we have
            shipped there.
          </Lead>
        </GsapReveal>

        <div data-chapters className="relative mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-0">
          {/* sticky sector frame (desktop) */}
          <aside className="hidden lg:col-span-5 lg:block" aria-hidden>
            <div className="sticky top-24 flex h-[calc(100vh-7.5rem)] max-h-[820px] flex-col">
              <div className="relative min-h-0 flex-1 overflow-hidden border border-rule-strong bg-ink text-paper">
                {industries.map((ind, i) => (
                  <div
                    key={ind.slug}
                    className="absolute inset-0 transition-[opacity,transform] duration-700 ease-out-expo"
                    style={{ opacity: i === active ? 1 : 0, transform: `scale(${i === active ? 1 : 1.06})` }}
                  >
                    <Duotone src={ind.heroImage} alt="" />
                  </div>
                ))}
                <div className="relative flex items-center justify-between border-b border-rule-light bg-ink/70 px-5 py-3 font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-soft">
                  <span>SYS_ARCHITECTURE // {current.slug}</span>
                  <span className="flex items-center gap-1.5 text-em">
                    <span className="h-1.5 w-1.5 rounded-full bg-em" />
                    Production active
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p key={active} className="num-outline f-wide font-display text-[8rem] font-bold leading-[0.8] tracking-[-0.05em] text-paper/70">
                    {pad(active + 1)}
                  </p>
                  <p className="f-semi mt-4 font-display text-2xl font-semibold tracking-tight text-paper">{current.title}</p>
                </div>
              </div>

              {/* sector index with progress rail */}
              <div className="relative mt-5 pl-5">
                <span className="absolute inset-y-0 left-0 w-px bg-rule-strong" />
                <span data-rail className="absolute inset-y-0 left-0 w-[2px] origin-top bg-em" />
                <ol className="space-y-1.5">
                  {industries.map((ind, i) => (
                    <li
                      key={ind.slug}
                      className={`flex items-baseline gap-3 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                        i === active ? "text-ink" : "text-char-faint"
                      }`}
                    >
                      <span className={i === active ? "text-pine" : ""}>{pad(i + 1)}</span>
                      <span>{ind.title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </aside>

          {/* chapters */}
          <div className="lg:col-span-6 lg:col-start-7">
            {industries.map((ind, idx) => (
              <Chapter key={ind.slug} ind={ind} idx={idx} total={industries.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chapter({ ind, idx, total }: { ind: IndustryDetail; idx: number; total: number }) {
  return (
    <article id={`domain-${ind.slug}`} data-chapter className="scroll-mt-24 border-t border-rule-strong pb-20 pt-10 last:pb-0 lg:pb-32">
      <GsapReveal stagger={0.08}>
        <div data-reveal="heading" className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-char-soft">
              <span className="text-pine">
                {pad(idx + 1)} / {pad(total)}
              </span>{" "}
              · Domain exploration // {ind.slug}
            </p>
            <h3 className="f-wide mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-ink sm:text-4xl">{ind.title}</h3>
          </div>
        </div>

        {/* mobile / tablet image */}
        <div data-reveal className="relative mt-8 aspect-[16/10] border border-rule-strong lg:hidden">
          <Duotone src={ind.heroImage} alt={ind.title} />
          <span className="absolute left-4 top-4 bg-ink/70 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-em">
            Production active
          </span>
        </div>

        <p data-reveal className="mt-8 text-lg leading-relaxed text-char sm:text-xl">
          {ind.shortDesc}
        </p>

        {/* friction vs blueprint */}
        <div data-reveal className="mt-10 grid border-y border-rule-strong sm:grid-cols-2">
          <div className="py-6 sm:pr-6">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint">The operational friction in this vertical</p>
            <p className="mt-3 text-[15px] leading-relaxed text-char-soft">{ind.clientProblem}</p>
          </div>
          <div className="relative border-t border-rule-strong py-6 sm:border-l sm:border-t-0 sm:pl-6">
            <span className="absolute -top-px left-0 h-[2px] w-16 bg-em sm:-left-px sm:top-0 sm:h-16 sm:w-[2px]" aria-hidden />
            <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-pine">DevCraft architectural blueprint</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink">{ind.devcraftApproach}</p>
          </div>
        </div>

        {/* core solutions */}
        <div data-reveal className="mt-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint">
            Core solutions engineered for {ind.title}
          </p>
          <ol className="mt-4 border-t border-rule">
            {ind.keySolutions.map((sol, i) => (
              <li key={sol} className="flex gap-5 border-b border-rule py-3.5 text-[15px] text-char">
                <span className="pt-0.5 font-mono text-[11px] text-pine">{pad(i + 1)}</span>
                <span>{sol}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* stack */}
        <div data-reveal className="mt-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint">
            Primary production frameworks &amp; protocols
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {ind.techStack.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>

        {/* deployments */}
        <div data-reveal className="mt-10">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint">Verified field deployments in this vertical</p>
          <ul className="mt-4 border-t border-rule-strong">
            {ind.proofPoints.map((pp) => (
              <li key={pp.name} className="border-b border-rule-strong">
                <Link href={pp.link} className="wipe group flex items-start justify-between gap-6 px-1 py-4 sm:px-3">
                  <span>
                    <span className="block font-display text-base font-semibold text-ink">{pp.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-char-soft transition-colors group-hover:text-ink">{pp.description}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1 pt-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-pine group-hover:text-ink">
                    Case <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Link
          data-reveal
          href={`/industries/${ind.slug}`}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-em decoration-2 underline-offset-[6px] hover:text-pine"
        >
          Read detailed vertical whitepaper <ArrowUpRight className="h-4 w-4" aria-hidden />
        </Link>
      </GsapReveal>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · Regulatory matrix — night, hairline rows                       */
/* ------------------------------------------------------------------ */
function RegulatoryMatrix() {
  return (
    <section data-tone="night" className="t-night glow-depth relative overflow-hidden">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36" stagger={0.08}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div data-reveal="heading" className="lg:col-span-8">
            <Index n="02" tone="night">
              The regulatory standard
            </Index>
            <Heading tone="night" className="mt-6">
              Compliance engineered directly into the database schema.
            </Heading>
          </div>
          <Lead tone="night" className="self-end lg:col-span-4">
            In regulated domains, security and compliance cannot be bolted on at launch. We embed audit trails,
            encryption, and statutory vetting into the data models before a single line of frontend code is written.
          </Lead>
        </div>

        <div className="mt-16 border-t border-rule-light lg:mt-24">
          {REGULATORY_MATRIX.map((item, idx) => (
            <div
              key={item.domain}
              data-reveal
              className="grid gap-6 border-b border-rule-light py-9 transition-colors duration-300 hover:bg-em-wash lg:grid-cols-12 lg:gap-8 lg:px-4"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] tracking-[0.2em] text-paper-faint">{`${pad(idx + 1)} // DOMAIN`}</p>
                <h3 className="f-semi mt-2 font-display text-2xl font-semibold tracking-tight text-paper">{item.domain}</h3>
                <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-em">{item.mandate}</p>
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-faint">Engineered architectural standard</p>
                <p className="mt-2 font-medium leading-relaxed text-paper">{item.standard}</p>
                <p className="mt-2 text-sm leading-relaxed text-paper-soft">{item.scope}</p>
              </div>
              <div className="lg:col-span-3 lg:text-right">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-paper-faint">Primary live deployments</p>
                <p className="mt-2 font-mono text-xs font-semibold leading-relaxed text-paper">{item.primarySystem}</p>
                <Link
                  href={`/industries/${item.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-paper underline decoration-em decoration-2 underline-offset-[6px] hover:text-em"
                >
                  Explore sector architecture <ArrowUpRight className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Field vs command centre — mint, two columns                    */
/* ------------------------------------------------------------------ */
function FieldReality() {
  const cols = [
    {
      Icon: Smartphone,
      tag: "The field reality // Mobile & edge",
      title: "Unforgiving Edge Conditions",
      items: FIELD_REALITY,
    },
    {
      Icon: Server,
      tag: "The command center // Web portal",
      title: "High-Concurrency Command Portals",
      items: COMMAND_CENTER,
    },
  ];
  return (
    <section data-tone="mint" className="t-mint relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36" stagger={0.1}>
        <div className="grid gap-8 lg:grid-cols-12">
          <div data-reveal="heading" className="lg:col-span-7">
            <Index n="03" tone="mint">
              The field operations reality
            </Index>
            <Heading tone="mint" className="mt-6">
              Desktop code breaks when taken into the field.
            </Heading>
          </div>
          <Lead tone="mint" className="self-end lg:col-span-4 lg:col-start-9">
            Most software agencies design in air-conditioned design studios for 4K desktop screens. Real industry
            platforms operate under erratic 3G cellular signals, rain on mobile screens, noisy scrap metal yards, and
            fast-paced restaurant kitchens.
          </Lead>
        </div>

        <div className="mt-16 grid border-t border-rule-strong lg:mt-24 lg:grid-cols-2">
          {cols.map(({ Icon, tag, title, items }, c) => (
            <div key={title} data-reveal className={`py-10 ${c ? "border-t border-rule-strong lg:border-l lg:border-t-0 lg:pl-12" : "lg:pr-12"}`}>
              <div className="flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center ${c ? "bg-ink text-em" : "border border-rule-strong text-ink"}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-soft">{tag}</span>
              </div>
              <h3 className="f-semi mt-6 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{title}</h3>
              <ol className="mt-8 border-t border-rule">
                {items.map((it, i) => (
                  <li key={it.label} className="grid grid-cols-[2.25rem_1fr] border-b border-rule py-5">
                    <span className="font-mono text-[11px] text-char-faint">{pad(i + 1)}</span>
                    <p className="text-[15px] leading-relaxed text-char-soft">
                      <strong className="font-semibold text-ink">{it.label}</strong> {it.body}
                    </p>
                  </li>
                ))}
              </ol>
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
export default function IndustriesPage() {
  return (
    <div className="relative overflow-x-clip">
      <IndustriesHero industries={industriesData} />
      <DomainChapters industries={industriesData} />
      <RegulatoryMatrix />
      <FieldReality />
    </div>
  );
}
