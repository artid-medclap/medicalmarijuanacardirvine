"use client";

import { ReactLenis } from "lenis/react";
import type { ReactNode } from "react";

/** Matches `--site-header-height` (+ safe area) for in-page anchor scroll. */
const HEADER_OFFSET = 76;

/** Default Lenis easing — smooth deceleration (ease-out exponential). */
function premiumEase(t: number) {
  return Math.min(1, 1.001 - 2 ** (-10 * t));
}

const lenisOptions = {
  autoRaf: true,
  smoothWheel: true,
  lerp: 0.085,
  wheelMultiplier: 0.92,
  touchMultiplier: 1.15,
  anchors: {
    offset: HEADER_OFFSET,
    duration: 1.35,
    easing: premiumEase,
  },
} as const;

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      {children}
    </ReactLenis>
  );
}