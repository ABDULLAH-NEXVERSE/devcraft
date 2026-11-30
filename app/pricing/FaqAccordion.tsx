"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/data/faqData";

/** Pricing FAQ — hairline rows on a light (mint/paper) band. Page-local re-skin of PricingFaqAccordion. */
export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="border-t border-rule-strong">
      {faqs.map((faq, idx) => {
        const isOpen = open === idx;
        return (
          <div key={faq.question} data-reveal className="border-b border-rule-strong">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={`faq-${idx}`}
              className="group grid w-full cursor-pointer grid-cols-[2.25rem_1fr_auto] items-start gap-x-3 py-6 text-left sm:grid-cols-[3rem_11rem_1fr_auto] sm:gap-x-6"
            >
              <span className="pt-1 font-mono text-[11px] text-char-faint">{String(idx + 1).padStart(2, "0")}</span>
              <span className="col-start-2 row-start-2 mt-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-char-soft sm:row-start-1 sm:mt-0 sm:pt-1">
                {faq.category}
              </span>
              <span className="f-semi col-start-2 row-start-1 font-display text-lg font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-pine sm:col-start-3 sm:text-xl">
                {faq.question}
              </span>
              <span
                className={`col-start-3 row-start-1 flex h-8 w-8 shrink-0 items-center justify-center border transition-colors duration-300 sm:col-start-4 ${
                  isOpen ? "border-ink bg-ink text-em" : "border-rule-strong text-ink group-hover:border-ink"
                }`}
                aria-hidden
              >
                <Plus className={`h-4 w-4 transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-45" : ""}`} />
              </span>
            </button>
            <div
              id={`faq-${idx}`}
              role="region"
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 pl-[3rem] text-[15px] leading-relaxed text-char-soft sm:pl-[calc(3rem+11rem+3rem)]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
