import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ApplicationForm } from "@/components/home/ApplicationForm";
import { Container } from "@/components/layout/Container";

export function HeroSection() {
  return (
    <section id="apply" className="hero-home relative isolate overflow-hidden">
      <div className="hero-home__grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative py-10 sm:py-14 lg:py-[var(--space-9)] xl:py-[var(--space-10)]">
        <div className="grid w-full min-w-0 items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div className="min-w-0 lg:pe-4">
            <h1 className="hero-heading hero-home__title text-balance">
              Get Your
              <br />
              Medical Marijuana Card in Irvine
            </h1>
            <p className="hero-lead measure mt-6 max-w-md">
              Fast, legal, and private online evaluations by licensed California
              professionals. Speak with a provider about your eligibility, with clear
              pricing and a refund if you are found ineligible.
            </p>
            <Link
              href="#hero-application-form"
              className="hero-cta mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white shadow-[var(--shadow-button)] transition hover:bg-primary-hover hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary"
            >
              Book An Appointment
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div
            id="hero-application-form"
            className="min-w-0 w-full lg:max-w-[36rem] lg:justify-self-end"
          >
            <ApplicationForm variant="hero" />
          </div>
        </div>
      </Container>
    </section>
  );
}