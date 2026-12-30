"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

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

function ScrollToTopOnRouteChange() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (typeof window === "undefined" || window.location.hash) return;
    if (lenis) {
      lenis.scrollTo(0, { immediate: true, force: true });
    }
    window.scrollTo(0, 0);
  }, [pathname, lenis]);

  useEffect(() => {
    function handleSamePageLinkClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) {
        return;
      }

      const hrefAttr = anchor.getAttribute("href");
      if (!hrefAttr || hrefAttr.startsWith("#") || hrefAttr.startsWith("tel:") || hrefAttr.startsWith("mailto:")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin === window.location.origin && url.pathname === pathname && !url.hash) {
        if (lenis) {
          lenis.scrollTo(0, { immediate: true, force: true });
        }
        window.scrollTo(0, 0);
      }
    }

    document.addEventListener("click", handleSamePageLinkClick, true);
    return () => document.removeEventListener("click", handleSamePageLinkClick, true);
  }, [pathname, lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis root options={lenisOptions}>
      <ScrollToTopOnRouteChange />
      {children}
    </ReactLenis>
  );
}