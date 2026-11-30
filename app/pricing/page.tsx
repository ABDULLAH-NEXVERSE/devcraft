import React from "react";
import { faqData } from "@/data/faqData";
import { Check } from "lucide-react";
import { Btn, Heading, Index, Lead, RegMarks, Scramble } from "@/components/ds";
import { GsapReveal } from "@/components/motion/GsapReveal";
import { FaqAccordion } from "./FaqAccordion";

export const metadata = {
  title: "Pricing & Engagement Models | DevCraft",
  description:
    "Transparent pricing for automation products, rapid MVP sprints, embedded squads, and enterprise architecture. Starter £200/yr, Premier £400/yr.",
};

const pad = (n: number) => String(n).padStart(2, "0");

/*
 * Pricing — "Assembled".
 * ink hero (price index) -> paper tier comparison (hairline columns)
 * -> mint FAQ -> [footer: forest CTA + ink]
 */
export default function PricingPage() {
  const { pricingTiers, faqs, headline, subheadline } = faqData;

  return (
    <div className="relative overflow-x-clip">
      {/* ------------------------------ HERO ------------------------------ */}
      <section data-tone="ink" className="t-ink glow-depth relative overflow-hidden pt-24 lg:pt-28">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between border-b border-rule-light py-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft">
            <Scramble text="DevCraft / Pricing" />
            <span className="hidden sm:inline">
              <Scramble text={`${pad(pricingTiers.length)} ways to work with us`} />
            </span>
          </div>

          <div className="grid gap-10 pb-14 pt-12 lg:grid-cols-12 lg:pb-20 lg:pt-20">
            <div className="lg:col-span-8" data-reveal="heading">
              <Index n="00" tone="ink">
                Pricing &amp; Engagement
              </Index>
              <Heading as="h1" size="xl" tone="ink" className="mt-6">
                {headline}
              </Heading>
            </div>
            <div className="self-end lg:col-span-4" data-reveal>
              <Lead tone="ink">{subheadline}</Lead>
            </div>
          </div>

          {/* price index — jump to a tier */}
          <div className="overflow-hidden border-t border-rule-light">
            <div className="-ml-px grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {pricingTiers.map((t, i) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  data-reveal
                  className={`group relative block border-b border-l border-rule-light px-4 py-6 transition-colors duration-300 hover:bg-paper/[0.04] lg:px-6 lg:py-8 ${
                    i === pricingTiers.length - 1 ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  {t.popular && <span className="absolute inset-x-0 top-0 h-[2px] bg-em" aria-hidden />}
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper-faint">
                    {pad(i + 1)} / {t.name}
                  </p>
                  <p className="f-wide mt-3 font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">{t.price}</p>
                  <p className="mt-1.5 text-xs leading-snug text-paper-soft">{t.cadence}</p>
                </a>
              ))}
            </div>
          </div>
        </GsapReveal>
        <div className="relative mx-auto max-w-[1400px]">
          <RegMarks className="text-paper-faint" />
        </div>
      </section>

      {/* ------------------------- TIER COMPARISON ------------------------- */}
      <section data-tone="paper" className="t-paper relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32" stagger={0.08}>
          <div data-reveal="heading">
            <Index n="01">Tiers</Index>
          </div>

          <div className="mt-10 overflow-hidden border-y border-rule-strong">
            <div className="-ml-px grid sm:grid-cols-2 xl:grid-cols-5">
              {pricingTiers.map((tier, i) => (
                <article
                  key={tier.id}
                  id={tier.id}
                  data-reveal
                  className={`relative flex scroll-mt-28 flex-col border-b border-l border-rule-strong px-5 pb-8 pt-9 xl:border-b-0 xl:px-6 ${
                    tier.popular ? "bg-mint/35" : ""
                  }`}
                >
                  {tier.popular && <span className="absolute inset-x-0 top-0 h-[3px] bg-em" aria-hidden />}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-char-faint">{pad(i + 1)}</span>
                    {tier.badge && (
                      <span
                        className={`inline-flex items-center px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] ${
                          tier.popular ? "bg-em text-ink" : "border border-rule-strong text-char-soft"
                        }`}
                      >
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="f-semi mt-6 min-h-[3.5rem] font-display text-xl font-semibold leading-tight tracking-tight text-ink">{tier.name}</h2>

                  <div className="mt-4 border-t border-rule pt-5">
                    <p className="f-wide font-display text-4xl font-semibold tracking-[-0.03em] text-ink">{tier.price}</p>
                    <p className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-char-faint">{tier.cadence}</p>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-char-soft">{tier.description}</p>

                  <ul className="mt-6 flex-1 space-y-2.5 border-t border-rule pt-6">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[13px] leading-snug text-char">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pine" strokeWidth={2.5} aria-hidden />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Btn
                      href={tier.ctaHref}
                      kind={tier.popular ? "em" : "line"}
                      tone="paper"
                      className="w-full justify-between text-[13px] [&>span:first-child]:px-4"
                    >
                      {tier.ctaLabel}
                    </Btn>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </GsapReveal>
      </section>

      {/* ------------------------------ FAQ ------------------------------ */}
      <section data-tone="mint" className="t-mint relative">
        <div className="bp-grid pointer-events-none absolute inset-0 mx-auto max-w-[1400px]" aria-hidden />
        <GsapReveal className="relative z-10 mx-auto max-w-[1400px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32" stagger={0.06}>
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8" data-reveal="heading">
              <Index n="02" tone="mint">
                Frequently Asked Questions
              </Index>
              <Heading tone="mint" className="mt-6">
                Clarity before commitment.
              </Heading>
            </div>
          </div>
          <div className="mt-14 lg:mt-20">
            <FaqAccordion faqs={faqs} />
          </div>
        </GsapReveal>
      </section>
    </div>
  );
}
