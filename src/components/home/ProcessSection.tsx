"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import "./ProcessSection.css";

const steps: {
  number: string;
  title: string;
  description: string;
  iconSrc: string;
  status: string;
}[] = [
  {
    number: "01",
    title: "Schedule an online appointment",
    description:
      "Takes just two minutes to share your basic info and book a video call with a licensed California doctor.",
    iconSrc: "/images/process-icon-calendar.png",
    status: "Slot reserved",
  },
  {
    number: "02",
    title: "Talk to a licensed professional",
    description:
      "Connect with a licensed mental health professional who will determine your eligibility.",
    iconSrc: "/images/process-icon-video.png",
    status: "Live consult",
  },
  {
    number: "03",
    title: "Get approved & access dispensaries",
    description:
      "Get approved and receive your digital MMJ recommendation copy in 24 hours.",
    iconSrc: "/images/process-icon-badge.png",
    status: "Card ready",
  },
];

function formatTodayMiniDate(date: Date) {
  const day = date.getDate();
  const suffix =
    day % 100 >= 11 && day % 100 <= 13
      ? "th"
      : day % 10 === 1
        ? "st"
        : day % 10 === 2
          ? "nd"
          : day % 10 === 3
            ? "rd"
            : "th";

  return {
    month: date.toLocaleString("en-US", { month: "short" }).toUpperCase(),
    day,
    suffix,
  };
}

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(1);
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  const activate = useCallback((index: number) => setActiveStep(index), []);
  const previewStep = hoveredStep ?? activeStep;
  const active = steps[activeStep];
  const [todayMiniDate, setTodayMiniDate] = useState<ReturnType<
    typeof formatTodayMiniDate
  > | null>(null);

  useEffect(() => {
    setTodayMiniDate(formatTodayMiniDate(new Date()));
  }, []);

  useEffect(() => {
    if (paused || hoveredStep !== null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const id = window.setInterval(() => {
      setActiveStep((current) => (current + 1) % steps.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [paused, hoveredStep]);

  return (
    <section id="process" className="process-section py-12 sm:py-16 lg:py-20">
      <Container className="base-container max-w-6xl rounded-xl border-t border-[var(--color-border)] bg-white p-7 shadow-lg">
        <header className="mx-auto max-w-3xl text-center">
          {/* <span
            className="mx-auto mb-4 block h-0.5 w-10 rounded-full bg-[var(--color-heading)]"
            aria-hidden="true"
          /> */}
          <h2 className="text-balance text-[var(--color-heading)]">
            Get Approved in 3 Simple Steps
          </h2>
          <p className="hero-lead mx-auto mt-4 max-w-2xl text-center">
            Easily and securely obtain your Irvine medical marijuana card through our fully online,
            HIPAA-compliant process.
          </p>
        </header>

        <div className="process-layout mt-10 grid gap-6 lg:mt-14 lg:grid-cols-2 lg:items-start lg:gap-14 xl:gap-16">
          <div
            className="process-visual mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none"
            onMouseLeave={() => setHoveredStep(null)}
          >
            <div className="process-visual__glow" aria-hidden="true" />

            <div className="process-media-frame">
              <Image
                src="/images/process-woman-laptop.png"
                alt="Patient completing a secure online medical evaluation at home"
                fill
                className="object-cover object-[center_18%]"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
            </div>

            <div
              className="process-float-card"
              data-preview-step={previewStep}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => {
                setPaused(false);
                setHoveredStep(null);
              }}
            >
              <div className="process-float-card__head">
                <span className="process-float-card__check" aria-hidden="true">
                  <Check className="h-[1.15rem] w-[1.15rem]" strokeWidth={2.6} />
                </span>
                <div className="process-float-card__meter">
                  <span className="process-float-card__ring" aria-hidden="true">
                    <svg viewBox="0 0 36 36">
                      <circle className="process-float-card__ring-track" cx="18" cy="18" r="14.5" />
                      <circle
                        className="process-float-card__ring-value"
                        cx="18"
                        cy="18"
                        r="14.5"
                        pathLength="100"
                        style={{
                          strokeDasharray: `${((previewStep + 1) / steps.length) * 100} 100`,
                        }}
                      />
                    </svg>
                    <strong>{steps[previewStep].number}</strong>
                  </span>
                  <span key={previewStep} className="process-float-card__meter-copy">
                    <em>Step {steps[previewStep].number}</em>
                    <b>{steps[previewStep].status}</b>
                  </span>
                </div>
              </div>

              <span className="sr-only">
                Step {active.number}: {active.title}
              </span>

              <div
                className="process-float-card__tiles"
                role="tablist"
                aria-label="Process steps preview"
              >
                <span className="process-float-card__rail" aria-hidden="true" />
                <span className="process-float-card__courier" aria-hidden="true" />

                {steps.map((step, index) => {
                  const isActive = previewStep === index;
                  const isHovered = hoveredStep === index;

                  return (
                    <button
                      key={step.number}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={step.title}
                      className={[
                        "process-float-card__tile",
                        isActive ? "is-active" : "",
                        isHovered ? "is-hovered" : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onMouseEnter={() => {
                        setHoveredStep(index);
                        activate(index);
                      }}
                      onFocus={() => {
                        setHoveredStep(index);
                        activate(index);
                      }}
                      onClick={() => activate(index)}
                    >
                      <span className="process-float-card__icon-well">
                        <span className="process-float-card__ping" />
                        <Image
                          src={step.iconSrc}
                          alt=""
                          width={22}
                          height={22}
                          className="process-float-card__tile-icon"
                          aria-hidden="true"
                        />
                      </span>

                      {index === 0 && todayMiniDate ? (
                        <span className="process-mini-date" aria-hidden="true">
                          <span>{todayMiniDate.month}</span>
                          <strong className="mt-3">
                            {todayMiniDate.day}
                            <sup>{todayMiniDate.suffix}</sup>
                          </strong>
                        </span>
                      ) : null}
                      {index === 1 ? (
                        <span className="process-mini-wave" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                          <i />
                          <i />
                        </span>
                      ) : null}
                      {index === 2 ? (
                        <span className="process-mini-stamp" aria-hidden="true">
                          OK
                        </span>
                      ) : null}
                    </button>
                  );
                })}
              </div>

              <p className="process-float-card__progress" aria-hidden="true">
                {steps.map((step, index) => (
                  <span
                    key={step.number}
                    className={`process-float-card__dot${previewStep === index ? " is-on" : ""}`}
                  />
                ))}
              </p>
            </div>
          </div>

          <ol className="process-steps-list process-steps-list--aligned min-w-0">
            <div className="process-steps-spine" aria-hidden="true" />

            {steps.map((step, index) => {
              const isActive = activeStep === index;

              return (
                <li key={step.number}>
                  <article
                    className={`process-step-card ${isActive ? "is-active" : ""}`}
                    onMouseEnter={() => activate(index)}
                    onFocus={() => activate(index)}
                    tabIndex={0}
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => activate(index)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        activate(index);
                      }
                    }}
                  >
                    <span className="process-step-card__icon" aria-hidden="true">
                      <Image src={step.iconSrc} alt="" width={20} height={20} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="process-step-card__number">{step.number}</p>
                      <h3 className="process-step-card__title">{step.title}</h3>
                      <p className="process-step-card__body">{step.description}</p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}