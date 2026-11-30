"use client";

import React from "react";

const partners = [
  { name: "Kamraj Enterprises", logo: "/assets/clients/kamraj.svg" },
  { name: "Prime Commodities", logo: "/assets/clients/primecommodities.svg" },
  { name: "Duralean UK", logo: "/assets/clients/duralean.svg" },
  { name: "ProRota", logo: "/assets/clients/prorota.svg" },
  { name: "NexEats", logo: "/assets/clients/nexeats.svg" },
  { name: "Odlings MCR", logo: "/assets/clients/odlings.svg" },
  { name: "Westwood", logo: "/assets/clients/westwood.svg" },
  { name: "Unify Pro", logo: "/assets/clients/unify-pro.svg" },
  { name: "Limitless", logo: "/assets/clients/limitless.svg" },
  { name: "Ahlmark Lines", logo: "/assets/clients/ahlmark.svg" },
  { name: "Airco", logo: "/assets/clients/airco.svg" },
  { name: "AB3 Medical", logo: "/assets/clients/ab3-medical.svg" },
  { name: "Sirius Security", logo: "/assets/clients/sirius-security.svg" },
  { name: "Virtually Golf", logo: "/assets/clients/virtually-golf.svg" },
  { name: "Lambson", logo: "/assets/clients/lambson.svg" },
  { name: "YMCA", logo: "/assets/clients/ymca.svg" },
];

export const LogoTicker: React.FC = () => {
  // Double the list so the seamless loop works
  const displayPartners = [...partners, ...partners];

  return (
    <section className="t-ink overflow-hidden">
      <div className="mx-auto flex max-w-[1400px] flex-col border-y border-rule-light lg:flex-row lg:items-center">
      <p className="shrink-0 px-5 pt-8 font-mono text-[10.5px] uppercase tracking-[0.2em] text-paper-soft sm:px-8 lg:border-r lg:border-rule-light lg:px-12 lg:py-10">
        <span className="text-em">[C]</span> Built for
      </p>
      <div className="relative flex-1 overflow-hidden py-8 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] lg:py-10">
        <div className="flex w-max animate-marquee items-center gap-16 whitespace-nowrap">
          {displayPartners.map((p, i) => (
            <div
              key={`${p.name}-${i}`}
              className="flex items-center opacity-40 transition-opacity duration-300 hover:opacity-85"
            >
              <img
                src={p.logo}
                alt={p.name}
                title={p.name}
                className="h-7 w-auto max-w-[120px] object-contain brightness-0 invert"
                onError={(e) => {
                  (e.currentTarget as HTMLElement).style.display = "none";
                }}
              />
            </div>
          ))}
        </div>
      </div>
      </div>
    </section>
  );
};
