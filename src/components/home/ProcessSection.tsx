"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";

const steps: {
  number: string;
  title: string;
  description: string;
  iconSrc: string;
  iconAlt: string;
}[] = [
  {
    number: "01",
    title: "Schedule an online appointment",
    description:
      "Takes just two minutes to share your basic info and book a video call with a licensed California doctor.",
    iconSrc: "/images/process-icon-calendar.png",
    iconAlt: "",
  },
  {
    number: "02",
    title: "Talk to a licensed professional",
    description:
      "Connect with a licensed mental health professional who will determine your eligibility.",
    iconSrc: "/images/process-icon-video.png",
    iconAlt: "",
  },
  {
    number: "03",
    title: "Get approved & access dispensaries",
    description:
      "Get approved and receive your digital MMJ recommendation copy in 24 hours.",
    iconSrc: "/images/process-icon-badge.png",
    iconAlt: "",
  },
];

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="process-section bg-[var(--color-bg)] py-12 sm:py-16 lg:py-20">
      <Container className="max-w-6xl base-container  p-7 border-t border-[var(--color-border)] bg-white shadow-lg rounded-xl">
        <header className="mx-auto max-w-3xl text-center">
          <span
            className="mx-auto mb-4 block h-0.5 w-10 rounded-full bg-[var(--color-heading)]"
            aria-hidden="true"
          />
          <h2 className="text-balance text-[var(--color-heading)]">
            Get Approved in 3 Simple Steps
          </h2>
          <p className="hero-lead mx-auto mt-4 max-w-2xl text-center">
            Easily and securely obtain your Irvine medical marijuana card through our fully online,
            HIPAA-compliant process.
          </p>
        </header>

        <div className="process-layout mt-10 grid gap-10 lg:mt-14 lg:grid-cols-2 lg:items-start lg:gap-14 xl:gap-16">
          <div className="process-visual mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none">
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

            <div className="process-float-card" aria-hidden="true">
              <div className="process-float-card__head">
                <span className="process-float-card__check">
                  <Check className="h-4 w-4" strokeWidth={2.75} />
                </span>
                <div className="process-float-card__rules">
                  <span className="process-float-card__rule process-float-card__rule--long" />
                  <span className="process-float-card__rule process-float-card__rule--short" />
                </div>
              </div>

              <div className="process-float-card__tiles">
                {steps.map((step, index) => {
                  const isActive = activeStep === index;

                  return (
                    <div
                      key={step.number}
                      className={`process-float-card__tile${isActive ? " is-active" : ""}`}
                    >
                      <Image
                        src={step.iconSrc}
                        alt=""
                        width={24}
                        height={24}
                        className="process-float-card__tile-icon"
                      />
                      <span className="process-float-card__bar process-float-card__bar--wide" />
                      <span className="process-float-card__bar" />
                    </div>
                  );
                })}
              </div>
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
                    onMouseEnter={() => setActiveStep(index)}
                    onFocus={() => setActiveStep(index)}
                    tabIndex={0}
                    aria-current={isActive ? "step" : undefined}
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
