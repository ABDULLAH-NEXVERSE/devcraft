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
import { VoxelField } from "@/components/three";

/*
 * Home — "Assembled".
 * One voxel field (desktop) rebuilds itself per section via data-voxel:
 *   official V (hero) -> browser (services) -> hidden (products) -> two teams (stats)
 *   -> six process forms -> hidden (work) -> the V again (stack) -> hidden (industries).
 * Light/dark rhythm:
 *   ink hero -> paper services -> night products -> mint stats -> ink process
 *   -> paper work -> night stack -> paper industries -> [footer: forest CTA + ink]
 */
export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-paper text-char">
      <VoxelField />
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
