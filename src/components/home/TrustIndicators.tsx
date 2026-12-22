"use client";

import type { LucideIcon } from "lucide-react";
import { Award, FileText, Pause, Play, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import "./TrustIndicators.css";

const items: { icon: LucideIcon; label: string }[] = [
  { icon: ShieldCheck, label: "HIPAA-Compliant Evaluation" },
  { icon: Award, label: "100% Money back Guarantee" },
  { icon: FileText, label: "Hassle-Free Application Process" },
];

function TrustSeparator() {
  return (
    <li className="trust-marquee-sep shrink-0" aria-hidden="true">
      <span className="inline-block h-2.5 w-2.5 rotate-45 bg-primary/70" />
    </li>
  );
}

function TrustItem({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <li className="flex shrink-0 items-center gap-3 sm:gap-3.5">
      <span
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-surface shadow-[0_1px_4px_rgba(31,73,56,0.06)]"
        aria-hidden="true"
      >
        <Icon className="h-[1.375rem] w-[1.375rem] text-primary" strokeWidth={2} />
      </span>
      <span className="whitespace-nowrap text-[0.8125rem] font-semibold leading-none text-primary sm:text-sm">
        {label}
      </span>
    </li>
  );
}

export function TrustIndicators({
  variant = "default",
  embedded = false,
}: {
  variant?: "default" | "hero";
  /** When true, omit outer Container (parent already provides layout width). */
  embedded?: boolean;
}) {
  const [playing, setPlaying] = useState(true);
  const isHero = variant === "hero";

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setPlaying(false);
    }
    function onChange() {
      if (mq.matches) setPlaying(false);
    }
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const loopItems = [...items, ...items];

  const inner = (
        <div className="flex items-center gap-3">
          <div className="trust-marquee min-w-0 flex-1 overflow-hidden" aria-live="off">
            <ul
              className={`trust-marquee-track ${playing ? "is-playing" : "is-paused"}`}
              role="list"
            >
              {loopItems.flatMap((item, index) => {
                const key = `${item.label}-${index}`;
                if (index === 0) {
                  return [<TrustItem key={key} {...item} />];
                }
                return [
                  <TrustSeparator key={`sep-${key}`} />,
                  <TrustItem key={key} {...item} />,
                ];
              })}
            </ul>
          </div>

          {/* <button
            type="button"
            className="trust-marquee-toggle inline-flex shrink-0 items-center justify-center text-primary transition hover:text-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            onClick={() => setPlaying((value) => !value)}
            aria-pressed={playing}
            aria-label={playing ? "Pause trust highlights marquee" : "Play trust highlights marquee"}
          >
            {playing ? (
              <Pause className="h-[1.375rem] w-[1.375rem]" strokeWidth={2} aria-hidden="true" />
            ) : (
              <Play className="h-[1.375rem] w-[1.375rem] translate-x-px" strokeWidth={2} aria-hidden="true" />
            )}
          </button> */}
        </div>
  );

  return (
    <section
      aria-label="Trust and compliance highlights"
      className={
        isHero
          ? "hero-home__trust trust-bar"
          : "trust-bar border-y border-border/60 bg-[color-mix(in_srgb,var(--color-sage)_42%,var(--color-bg))] py-3 sm:py-3.5"
      }
    >
      {embedded ? inner : <Container>{inner}</Container>}
    </section>
  );
}