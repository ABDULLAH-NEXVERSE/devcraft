"use client";
/* eslint-disable @next/next/no-img-element */

import React from "react";
import { onImgError } from "@/components/dc/Kit";

/**
 * Forest duotone for full-colour artwork (industry / service imagery):
 * greyscale image luminosity-blended over pine, with an ink fade so overlaid
 * copy stays legible. Keeps any image inside the brand palette.
 */
export function Duotone({
  src,
  alt,
  className = "",
  imgClassName = "",
  fade = true,
  eager = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  /** ink gradient from the bottom (for overlaid text) */
  fade?: boolean;
  /** load immediately (above-the-fold images) */
  eager?: boolean;
}) {
  return (
    <div className={`relative h-full w-full overflow-hidden bg-pine ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        onError={onImgError}
        className={`h-full w-full object-cover opacity-80 mix-blend-luminosity contrast-110 grayscale ${imgClassName}`}
      />
      {fade && <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" aria-hidden />}
    </div>
  );
}
