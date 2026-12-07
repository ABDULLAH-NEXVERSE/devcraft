"use client";

import dynamic from "next/dynamic";

// three.js touches `window` — load client-side only.
export const HeroGrains = dynamic(() => import("./HeroGrains").then((m) => m.HeroGrains), { ssr: false });
