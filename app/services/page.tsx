"use client";

import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Code2, Compass, LifeBuoy, PenTool, Rocket } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiFigma,
  SiFlutter,
  SiKotlin,
  SiLaravel,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTypescript,
  SiWordpress,
} from "react-icons/si";
import { Btn, Heading, Index, Lead, RegMarks, Scramble } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { Duotone } from "@/components/ui/Duotone";
import { mailto } from "@/components/dc/Kit";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

/* Brand marks (Simple Icons via react-icons), rendered monochrome in the palette */
type TechKey = "react" | "reactnative" | "next" | "typescript" | "laravel" | "wordpress" | "node" | "python" | "flutter" | "kotlin" | "figma";
const TECH: Record<TechKey, { name: string; Icon: IconType }> = {
  react: { name: "React", Icon: SiReact },
  reactnative: { name: "React Native", Icon: SiReact },
  next: { name: "Next.js", Icon: SiNextdotjs },
  typescript: { name: "TypeScript", Icon: SiTypescript },
  laravel: { name: "Laravel", Icon: SiLaravel },
  wordpress: { name: "WordPress", Icon: SiWordpress },
  node: { name: "Node.js", Icon: SiNodedotjs },
  python: { name: "Python", Icon: SiPython },
  flutter: { name: "Flutter", Icon: SiFlutter },
  kotlin: { name: "Kotlin", Icon: SiKotlin },
  figma: { name: "Figma", Icon: SiFigma },
};

type Service = {
  id: string;
  slug: string;
  name: string;
  kicker: string;
  lede: string;
  builds: string[];
  stack: TechKey[];
  img: string;
};

const SERVICES: Service[] = [
  {
    id: "web",
    slug: "web-development",
    name: "Web Development",
    kicker: "Sites and platforms that carry the business",
    lede: "Marketing sites, web apps and customer portals built on the stack that fits the job — WordPress where your content team needs control, Laravel for application logic, Next.js and React for fast, interactive front ends.",
    builds: [
      "Marketing and brand websites",
      "Web applications and customer portals",
      "CMS builds your own team can edit",
      "Performance, SEO and accessibility groundwork",
      "Integrations with the tools you already run",
    ],
    stack: ["wordpress", "laravel", "next", "react", "typescript"],
    img: "/assets/webdevelopment.png",
  },
  {
    id: "mobile",
    slug: "mobile-app-development",
    name: "Mobile App Development",
    kicker: "Native and cross-platform, built for the field",
    lede: "Native Kotlin and cross-platform Flutter apps engineered for performance — the same approach behind our own workforce and delivery-rider apps.",
    builds: [
      "iOS and Android apps",
      "Real-time features — live tracking, GPS attendance, push notifications",
      "Companion admin dashboards on the web",
      "Store submission and release management",
      "Ongoing updates as your product grows",
    ],
    stack: ["kotlin", "flutter", "reactnative"],
    img: "/assets/mobiledevelopment.png",
  },
  {
    id: "custom-software",
    slug: "custom-software-development",
    name: "Custom Software",
    kicker: "Systems shaped around how you operate",
    lede: "Bespoke backend systems and internal tools built around how your organisation actually works — not the other way round.",
    builds: [
      "Internal tools and operations dashboards",
      "Workflow, scheduling and approval systems",
      "Compliance, vetting and audit-trail tooling",
      "APIs and third-party integrations, including payroll",
      "Data models designed to scale with you",
    ],
    stack: ["laravel", "node", "python", "typescript"],
    img: "/assets/procurement.png",
  },
  {
    id: "ecommerce",
    slug: "ecommerce-development",
    name: "E-commerce",
    kicker: "Storefronts and marketplaces that handle real volume",
    lede: "Storefronts and marketplaces that handle real transaction volume, with as much checkout friction engineered out as we can manage.",
    builds: [
      "Custom storefronts and streamlined checkout",
      "Multi-vendor marketplaces",
      "Order management and live order tracking",
      "Vendor and restaurant dashboards",
      "Catalogue and inventory management",
    ],
    stack: ["next", "react", "laravel", "node"],
    img: "/assets/e-commerce.png",
  },
  {
    id: "design",
    slug: "ui-ux-design",
    name: "UI/UX Design",
    kicker: "Design that developers can build exactly",
    lede: "Research and high-fidelity design, handed off design-system-ready so what ships is what was designed.",
    builds: [
      "User research and journey mapping",
      "Wireframes and interactive prototypes",
      "High-fidelity interface design in Figma",
      "Design systems and component libraries",
      "Usability reviews of existing products",
    ],
    stack: ["figma"],
    img: "/assets/UIandUX.png",
  },
  {
    id: "ai-ml",
    slug: "ai-ml-solutions",
    name: "AI & ML Solutions",
    kicker: "Applied AI inside products people already use",
    lede: "Model training and applied AI features embedded in real products — recommendation engines, automated workflows and conversational assistants, like the AI workforce assistant inside ProRota.",
    builds: [
      "Recommendation and ranking features",
      "Workflow automation",
      "Conversational, assistant-style interfaces",
      "Model training and evaluation",
      "AI features added to existing web and mobile products",
    ],
    stack: ["python", "node", "typescript"],
    img: "/assets/AIandML.png",
  },
  {
    id: "support",
    slug: "maintenance-support",
    name: "Maintenance & Support",
    kicker: "Someone is always watching",
    lede: "Continuous monitoring, security patching and 24/7 issue response across our UK and Pakistan teams — part of every engagement, not an afterthought.",
    builds: [
      "Uptime and performance monitoring",
      "Security patching and dependency updates",
      "24/7 issue response",
      "Continued feature work and iteration",
      "Documentation and clean handover",
    ],
    stack: [],
    img: "/assets/maintenanceAndSupport.png",
  },
];

const STEPS = [
  { step: "Discover", title: "Problem Discovery & Constraints", copy: "We get to the root of the problem — process bottlenecks, user personas and technical constraints — before anyone opens an editor.", icon: Compass },
  { step: "Design", title: "UX Architecture & Interface", copy: "Wireframes and high-fidelity designs shaped around real user interactions, validated with interactive prototypes.", icon: PenTool },
  { step: "Build", title: "Iterative Multi-Team Engineering", copy: "Parallel development across front-end, back-end and mobile, with working builds delivered continuously.", icon: Code2 },
  { step: "Test", title: "Rigorous Edge-Case QA", copy: "Scenario testing against real operating conditions, not just the happy path.", icon: CheckCircle2 },
  { step: "Launch", title: "Deployment & Handover", copy: "Deployment, monitoring and documentation handed over cleanly, so you are never locked in the dark.", icon: Rocket },
  { step: "Support", title: "24/7 Lifecycle Support", copy: "Monitoring, security patches, performance tuning and round-the-clock response for every engagement.", icon: LifeBuoy },
];

const MARQUEE_A: TechKey[] = ["react", "next", "typescript", "laravel", "wordpress"];
const MARQUEE_B: TechKey[] = ["node", "python", "flutter", "kotlin", "figma"];

const nn = (i: number) => String(i + 1).padStart(2, "0");
const TOTAL = String(SERVICES.length).padStart(2, "0");

/* ------------------------------------------------------------------ */
/*  Hero — ink                                                         */
/* ------------------------------------------------------------------ */
function Hero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-h-line]", { yPercent: 105, duration: 1.2, stagger: 0.08 }, 0.15)
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, duration: 0.9, stagger: 0.07 }, 0.6)
          .from("[data-h-num]", { autoAlpha: 0, xPercent: 12, duration: 1.4 }, 0.3)
          .from("[data-h-jump]", { autoAlpha: 0, y: 20, duration: 0.8, stagger: 0.05 }, 0.85)
          .from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.4 }, 0.4);
        gsap.to("[data-h-num]", {
          yPercent: -18,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div data-h-fade className="flex items-center justify-between border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
          <Scramble text="DevCraft / Services" />
          <Scramble text="UK ⇄ PK · one team" className="hidden sm:inline" />
        </div>

        <div className="relative grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:pb-20 lg:pt-16">
          {/* giant outlined count */}
          <div
            data-h-num
            aria-hidden
            className="pointer-events-none absolute bottom-14 right-0 hidden select-none text-right lg:block lg:bottom-20"
          >
            <p className="num-outline f-wide font-display text-[11rem] font-bold leading-[0.8] tracking-[-0.06em] text-em/45 lg:text-[19rem]">
              07
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-paper-soft">Disciplines</p>
          </div>

          <div className="relative lg:col-span-9">
            <p data-h-fade className="mb-6 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-em">
              Services
            </p>
            <Heading as="h1" size="hero" tone="ink">
              {["Seven disciplines.", "One team that owns", "the whole build."].map((line, i) => (
                <span key={i} className="block overflow-hidden pb-[0.06em]">
                  <span data-h-line className={`block ${i === 2 ? "text-em" : ""}`}>
                    {line}
                  </span>
                </span>
              ))}
            </Heading>
          </div>

          <div className="relative lg:col-span-6 lg:col-start-1">
            <Lead tone="ink" className="max-w-xl">
              <span data-h-fade className="block">
                Web, mobile, custom software, e-commerce, design, AI and long-term support — delivered by two coordinated
                teams in the UK and Pakistan, so nothing gets lost between the people who design it, build it and keep it
                running.
              </span>
            </Lead>
            <div data-h-fade className="mt-9 flex flex-wrap gap-3">
              <Btn href={mailto("Free quote request")} kind="jet" tone="ink">
                Get a Free Quote
              </Btn>
              <Btn href={mailto("Free consultation request")} kind="line" tone="ink">
                Book a Free Consultation
              </Btn>
            </div>
          </div>
        </div>

        {/* jump index */}
        <div className="relative border-t border-rule-light">
          <span data-h-rule className="absolute -top-px left-0 h-[2px] w-1/4 bg-em" aria-hidden />
          <p data-h-fade className="pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">
            Jump to
          </p>
          <ul className="mt-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7">
            {SERVICES.map((s, i) => (
              <li key={s.id} data-h-jump className="border-t border-rule-light sm:border-l sm:border-t-0 sm:first:border-l-0">
                <a
                  href={`#svc-${s.id}`}
                  className="wipe group flex h-full flex-col gap-2 px-0 py-4 pr-3 text-paper outline-none transition-colors duration-300 hover:text-ink focus-visible:text-ink sm:px-4 sm:first:pl-0 lg:py-6"
                >
                  <span className="font-mono text-[10.5px] text-em transition-colors group-hover:text-ink group-focus-visible:text-ink">{nn(i)}</span>
                  <span className="text-sm font-semibold leading-snug">{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <RegMarks className="text-paper-faint" />
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Deep dive — paper, with a sticky discipline index (signature)      */
/* ------------------------------------------------------------------ */
function DeepDive() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        // the article crossing the reading line becomes the active discipline
        gsap.utils.toArray<HTMLElement>("[data-svc]").forEach((el, i) => {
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
          "[data-rail-progress]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top",
            scrollTrigger: { trigger: "[data-svc-list]", start: "top 55%", end: "bottom 55%", scrub: true },
          }
        );
        // the visual drifts gently against the scroll for depth
        gsap.fromTo(
          "[data-rail-img]",
          { yPercent: -4 },
          { yPercent: 4, ease: "none", scrollTrigger: { trigger: "[data-svc-list]", start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const cur = SERVICES[active];

  return (
    <section ref={root} id="services" data-tone="paper" className="t-paper relative">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <GsapReveal className="grid gap-8 lg:grid-cols-12">
          <div data-reveal="heading" className="lg:col-span-8">
            <Index n="01">What we deliver</Index>
            <Heading className="mt-6">
              Every service, in detail.
            </Heading>
          </div>
          <Lead className="self-end lg:col-span-4">
            Pick the one you need, or combine them — the same team carries the work from the first sketch to the 3 a.m. alert.
          </Lead>
        </GsapReveal>

        <div className="mt-16 lg:mt-24 lg:grid lg:grid-cols-12 lg:gap-12">
          {/* sticky index rail + visual (desktop) */}
          <aside className="hidden lg:col-span-5 lg:block" aria-label="Services index">
            <div className="sticky top-24 flex h-[calc(100svh-7.5rem)] max-h-[860px] min-h-[520px] flex-col">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-faint">
                <span>Index</span>
                <span className="tabular-nums text-ink">
                  {nn(active)} / {TOTAL}
                </span>
              </div>
              <div className="relative mt-3 shrink-0">
                <span className="absolute inset-y-0 left-0 w-px bg-rule-strong" aria-hidden />
                <span data-rail-progress className="absolute inset-y-0 left-0 w-[2px] origin-top bg-em" aria-hidden />
                <ul className="border-y border-rule-strong">
                  {SERVICES.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#svc-${s.id}`}
                        aria-current={active === i ? "true" : undefined}
                        className={`group grid grid-cols-[3rem_1fr_auto] items-baseline border-b border-rule py-2 pl-5 transition-colors duration-300 last:border-b-0 ${
                          active === i ? "text-ink" : "text-char-faint hover:text-ink"
                        }`}
                      >
                        <span className={`font-mono text-[11px] ${active === i ? "text-pine" : ""}`}>{nn(i)}</span>
                        <span
                          className={`f-semi font-display text-[1.05rem] font-semibold tracking-tight transition-transform duration-500 ease-out-expo ${
                            active === i ? "translate-x-1.5" : ""
                          }`}
                        >
                          {s.name}
                        </span>
                        <span
                          className={`h-2 w-2 transition-all duration-300 ${active === i ? "bg-em" : "bg-transparent"}`}
                          aria-hidden
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* visual: each discipline wipes up over the previous one */}
              <div className="relative mt-6 min-h-[160px] flex-1 overflow-hidden border border-rule-strong bg-pine">
                <div data-rail-img className="absolute -inset-y-[6%] inset-x-0">
                  {SERVICES.map((s, i) => (
                    <div
                      key={s.id}
                      className="absolute inset-0 transition-[clip-path] duration-[900ms] ease-out-expo"
                      style={{ zIndex: i, clipPath: i <= active ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}
                      aria-hidden={i !== active}
                    >
                      <Duotone src={s.img} alt={i === active ? s.name : ""} eager />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-5">
                  <p className="max-w-[70%] font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.16em] text-paper">
                    {cur.kicker}
                  </p>
                  <p className="num-outline f-wide font-display text-6xl font-bold leading-none tracking-[-0.05em] text-paper/70">
                    {nn(active)}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* articles */}
          <GsapReveal className="lg:col-span-7">
            <div data-svc-list>
              {SERVICES.map((s, i) => (
                <article
                  key={s.id}
                  id={`svc-${s.id}`}
                  data-svc
                  className="scroll-mt-24 border-t border-rule-strong py-14 first:border-t-0 first:pt-0 last:pb-0 lg:flex lg:min-h-[88vh] lg:flex-col lg:justify-center lg:py-20 lg:first:pt-0"
                >
                  <div data-reveal className="flex items-start justify-between gap-6">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-pine">{s.kicker}</p>
                      <h3 className="f-semi mt-3 font-display text-[2rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-5xl">
                        {s.name}
                      </h3>
                    </div>
                    <span
                      className="num-outline f-wide shrink-0 font-display text-[3.5rem] font-bold leading-[0.8] tracking-[-0.05em] text-ink/25 sm:text-[6rem]"
                      aria-hidden
                    >
                      {nn(i)}
                    </span>
                  </div>

                  <p data-reveal className="mt-6 max-w-2xl text-base leading-relaxed text-char-soft md:text-[1.075rem]">
                    {s.lede}
                  </p>

                  {/* inline visual on small screens */}
                  <div data-reveal className="mt-8 aspect-[16/10] border border-rule-strong lg:hidden">
                    <Duotone src={s.img} alt={s.name} />
                  </div>

                  <div data-reveal className="mt-10 grid gap-10 sm:grid-cols-[1.45fr_1fr]">
                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-faint">What we build</p>
                      <ol className="mt-3 border-t border-rule-strong">
                        {s.builds.map((b, k) => (
                          <li key={b} className="grid grid-cols-[2.25rem_1fr] items-baseline border-b border-rule py-3 text-[0.95rem] text-char">
                            <span className="font-mono text-[10.5px] text-pine">{nn(k)}</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-char-faint">
                        {s.stack.length ? "Built with" : "Covered from"}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {s.stack.length
                          ? s.stack.map((k) => {
                              const t = TECH[k];
                              const Ico = t.Icon;
                              return (
                                <span key={k} className="inline-flex items-center gap-2 border border-rule-strong px-3 py-1.5 text-[0.82rem] font-medium text-char">
                                  <Ico size={15} className="text-pine" aria-hidden />
                                  {t.name}
                                </span>
                              );
                            })
                          : ["UK", "Pakistan", "Around the clock"].map((t) => (
                              <span key={t} className="inline-flex items-center border border-rule-strong px-3 py-1.5 text-[0.82rem] font-medium text-char">
                                {t}
                              </span>
                            ))}
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                        <Btn href={`/services/${s.slug}`} kind="jet">
                          Explore full details
                        </Btn>
                        <Btn href={mailto(`Enquiry: ${s.name}`)} kind="text">
                          Talk to us
                        </Btn>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Process — night                                                    */
/* ------------------------------------------------------------------ */
function Process() {
  return (
    <section id="process" data-tone="night" className="t-night glow-depth relative overflow-hidden">
      <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
      <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
        <div data-reveal="heading" className="max-w-3xl">
          <Index n="02" tone="night">
            One process, every service
          </Index>
          <Heading tone="night" className="mt-6">
            How every project moves.
          </Heading>
        </div>

        <ol className="mt-14 grid border-t border-rule-light sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <li
                key={s.step}
                data-reveal
                className={`group relative border-b border-rule-light py-10 sm:px-8 ${i % 2 === 0 ? "sm:pl-0" : "sm:border-l"} lg:border-l lg:pl-8 ${
                  i % 3 === 0 ? "lg:border-l-0 lg:pl-0" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="num-outline f-wide font-display text-[4.5rem] font-bold leading-[0.8] tracking-[-0.05em] text-paper/35 transition-colors duration-500 group-hover:text-em sm:text-[5.5rem]">
                    {nn(i)}
                  </span>
                  <Icon className="h-5 w-5 text-em" aria-hidden />
                </div>
                <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.22em] text-em">{s.step}</p>
                <h3 className="f-semi mt-3 font-display text-xl font-semibold tracking-tight text-paper sm:text-2xl">{s.title}</h3>
                <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed text-paper-soft">{s.copy}</p>
              </li>
            );
          })}
        </ol>
      </GsapReveal>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Tech — mint, two marquee rows                                      */
/* ------------------------------------------------------------------ */
const MQ_CSS = `
@keyframes svcMq{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.svc-mq-track{display:flex;width:max-content;animation:svcMq 42s linear infinite}
.svc-mq.rev .svc-mq-track{animation-direction:reverse;animation-duration:48s}
.svc-mq:hover .svc-mq-track{animation-play-state:paused}
@media (prefers-reduced-motion: reduce){.svc-mq-track{animation:none}}
`;

function Tech() {
  return (
    <section data-tone="mint" className="t-mint relative overflow-hidden">
      <style>{MQ_CSS}</style>
      <GsapReveal className="relative z-10 mx-auto grid max-w-[1400px] gap-8 px-5 pt-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:pt-32">
        <div data-reveal="heading" className="lg:col-span-7">
          <Index n="03" tone="mint">
            Engineered for the job
          </Index>
          <Heading tone="mint" className="mt-6">
            The right tool for each problem.
          </Heading>
        </div>
        <Lead tone="mint" className="self-end lg:col-span-4 lg:col-start-9">
          We choose the stack that fits your team, your budget and your roadmap — then build it to be maintained for years, not
          demoed for weeks.
        </Lead>
      </GsapReveal>

      <div className="pb-24 pt-14 lg:pb-32 lg:pt-20" aria-hidden>
        <div className="border-y border-rule-strong">
        {[MARQUEE_A, MARQUEE_B].map((row, r) => (
          <div key={r} className={`svc-mq overflow-hidden ${r === 1 ? "rev border-t border-rule-strong" : ""}`}>
            <div className="svc-mq-track">
              {[...row, ...row, ...row, ...row].map((k, i) => {
                const t = TECH[k];
                const Ico = t.Icon;
                return (
                  <div
                    key={i}
                    className="flex items-center gap-4 whitespace-nowrap border-r border-rule px-8 py-7 text-ink/70 transition-colors duration-300 hover:text-ink sm:px-12 sm:py-9"
                  >
                    <Ico size={30} />
                    <span className="f-semi font-display text-xl font-semibold tracking-tight sm:text-2xl">{t.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Page: ink hero → paper index → night process → mint tech → footer  */
/* ------------------------------------------------------------------ */
export default function ServicesPage() {
  return (
    <div className="overflow-x-clip">
      <Hero />
      <DeepDive />
      <Process />
      <Tech />
    </div>
  );
}
