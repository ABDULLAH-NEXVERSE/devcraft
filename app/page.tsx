"use client";

import { HeroSection } from "@/components/sections/HeroSection";
import { LogoTicker } from "@/components/sections/LogoTicker";
import { TechStripSection } from "@/components/sections/TechStripSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { OurProductsSection } from "@/components/sections/OurProductsSection";
import { HowWeWorkSection } from "@/components/sections/HowWeWorkSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { WhyDevCraftSection } from "@/components/sections/WhyDevCraftSection";
import { CaseStudiesSection } from "@/components/sections/CaseStudiesSection";

/*
 * Home — "Assembled".
 * Grains, not cubes: the hero V and the stack logos are fine 3D particle fields.
 * Light/dark rhythm:
 *   ink hero -> paper services -> night products -> mint why -> ink process
 *   -> paper work -> night stack -> paper industries -> [footer: forest CTA + ink]
 */
export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-paper text-char">
      <HeroSection />
      <LogoTicker />
      <WhatWeDoSection />
      <OurProductsSection />
      <WhyDevCraftSection />
      <HowWeWorkSection />
      <CaseStudiesSection />
      <TechStripSection />
      <IndustriesSection />
    </div>
  );
}
