import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { industriesData } from "@/data/industriesData";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Heading, Index, Lead, RegMarks, Tag } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { SectorFrame } from "./SectorFrame";

interface Props {
  params: Promise<{ slug: string }>;
}

const pad = (n: number) => String(n).padStart(2, "0");

export async function generateStaticParams() {
  return industriesData.map((ind) => ({
    slug: ind.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = industriesData.find((i) => i.slug === slug);
  if (!industry) return { title: "Industry | DevCraft" };

  return {
    title: `${industry.title} App & Software Development | DevCraft`,
    description: industry.shortDesc,
  };
}

export default async function IndustryDetailPage({ params }: Props) {
  const { slug } = await params;
  const idx = industriesData.findIndex((i) => i.slug === slug);
  const industry = industriesData[idx];

  if (!industry) {
    notFound();
  }

  return (
    <div className="relative overflow-x-clip">
      {/* ---------- Hero · ink ---------- */}
      <section data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12" stagger={0.08}>
          <div className="flex items-center justify-between gap-4 border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
            <Link href="/industries" className="inline-flex items-center gap-2 transition-colors hover:text-em">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              Back to all industries
            </Link>
            <span className="hidden sm:block">
              Sector {pad(idx + 1)} / {pad(industriesData.length)}
            </span>
          </div>

          <div className="grid gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-10 lg:pb-24 lg:pt-16">
            <div className="min-w-0 lg:col-span-7">
              <div data-reveal="heading">
                <Index tone="ink">Sector architecture blueprint</Index>
                <Heading as="h1" size="xl" tone="ink" className="mt-6">
                  {industry.title} Software Development
                </Heading>
              </div>
              <Lead tone="ink" className="mt-8 max-w-xl">
                <span data-reveal className="block">
                  {industry.shortDesc}
                </span>
              </Lead>
              <div data-reveal className="mt-8 flex flex-wrap gap-2">
                {industry.techStack.map((t) => (
                  <Tag key={t} tone="ink">
                    {t}
                  </Tag>
                ))}
              </div>
            </div>
            <div className="h-[320px] min-w-0 sm:h-[420px] lg:col-span-5 lg:h-auto lg:min-h-[460px]">
              <SectorFrame src={industry.heroImage} alt={industry.title} slug={industry.slug} n={pad(idx + 1)} />
            </div>
          </div>
        </GsapReveal>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* ---------- Problem vs approach · paper ---------- */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32" stagger={0.12}>
          <div data-reveal="heading" className="lg:w-2/3">
            <Index n="01">Problem / approach</Index>
            <Heading className="mt-6">
              What breaks in {industry.title.toLowerCase()}, and how we build around it.
            </Heading>
          </div>
          <div className="mt-16 grid border-t border-rule-strong lg:mt-20 lg:grid-cols-2">
            <div data-reveal className="py-10 lg:pr-12">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-char-faint">The industry problem</p>
              <h2 className="f-semi mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Operational Drag &amp; Compliance Risks
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-char-soft md:text-[1.075rem]">{industry.clientProblem}</p>
            </div>
            <div data-reveal className="relative border-t border-rule-strong py-10 lg:border-l lg:border-t-0 lg:pl-12">
              <span className="absolute -top-px left-0 h-[2px] w-24 bg-em lg:-left-px lg:top-0 lg:h-24 lg:w-[2px]" aria-hidden />
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-pine">The DevCraft solution</p>
              <h2 className="f-semi mt-4 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Purpose-Built Scalable Architecture
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-char md:text-[1.075rem]">{industry.devcraftApproach}</p>
            </div>
          </div>
        </GsapReveal>
      </section>

      {/* ---------- Capabilities · night ---------- */}
      <section data-tone="night" className="t-night glow-depth relative overflow-hidden">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto grid max-w-[1400px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-32" stagger={0.07}>
          <div data-reveal="heading" className="lg:col-span-5">
            <Index n="02" tone="night">
              Capabilities
            </Index>
            <Heading tone="night" size="md" className="mt-6">
              Architectural Capabilities for {industry.title}
            </Heading>
          </div>
          <ol className="border-t border-rule-light lg:col-span-7">
            {industry.keySolutions.map((sol, i) => (
              <li key={sol} data-reveal className="grid grid-cols-[3.5rem_1fr] items-baseline border-b border-rule-light py-6 sm:grid-cols-[5rem_1fr]">
                <span className="num-outline f-wide font-display text-3xl font-bold leading-none text-paper/60 sm:text-4xl">{pad(i + 1)}</span>
                <span className="f-semi font-display text-lg font-medium leading-snug text-paper sm:text-xl">{sol}</span>
              </li>
            ))}
          </ol>
        </GsapReveal>
      </section>

      {/* ---------- Proof · mint ---------- */}
      <section data-tone="mint" className="t-mint relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32" stagger={0.08}>
          <div className="grid gap-8 lg:grid-cols-12">
            <div data-reveal="heading" className="lg:col-span-7">
              <Index n="03" tone="mint">
                Shipped proof
              </Index>
              <Heading tone="mint" className="mt-6">
                Shipped Proof in this Sector
              </Heading>
            </div>
            <Lead tone="mint" className="self-end lg:col-span-4 lg:col-start-9">
              Real live software platforms engineered by DevCraft operating in {industry.title.toLowerCase()}.
            </Lead>
          </div>
          <ul className="mt-14 border-t border-rule-strong lg:mt-20">
            {industry.proofPoints.map((pp, i) => (
              <li key={pp.name} data-reveal className="border-b border-rule-strong">
                <Link
                  href={pp.link}
                  className="wipe group grid gap-3 px-1 py-7 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-4"
                >
                  <span className="font-mono text-[11px] tracking-[0.2em] text-char-faint group-hover:text-ink sm:col-span-1">{pad(i + 1)}</span>
                  <span className="f-semi font-display text-xl font-semibold tracking-tight text-ink sm:col-span-4 sm:text-2xl">{pp.name}</span>
                  <span className="text-sm leading-relaxed text-char-soft group-hover:text-ink sm:col-span-5">{pp.description}</span>
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-ink sm:col-span-2 sm:justify-end">
                    View shipped platform
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </GsapReveal>
      </section>
    </div>
  );
}
