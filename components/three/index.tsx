"use client";

import dynamic from "next/dynamic";

// three.js touches `window` — load client-side only.
export const VoxelField = dynamic(() => import("./VoxelField").then((m) => m.VoxelField), { ssr: false });
export const HeroVoxelMobile = dynamic(() => import("./VoxelField").then((m) => m.HeroVoxelMobile), { ssr: false });

export type { Formation, VoxelState } from "./Voxels";

/** Hover override for the home voxel field (no-op if the field is not mounted). */
export function voxelHover(f: import("./Voxels").Formation | null) {
  window.dispatchEvent(new CustomEvent("voxel", { detail: f }));
}
