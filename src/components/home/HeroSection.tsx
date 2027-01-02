import { ArrowRight, BadgeCheck, RefreshCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { ApplicationForm } from "@/components/home/ApplicationForm";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { Container } from "@/components/layout/Container";
import { pricingPlans } from "@/data/pricing";
import "./HeroSection.css";

export function HeroSection() {
  return (
    <section id="apply" className="hero-home relative isolate overflow-hidden">
      <div className="hero-home__grid pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative z-[1]">
        <Container className="hero-home__container !max-w-[1264px]">
          <div className="hero-home__layout">
            <div className="hero-home__copy">
              <h1 className="hero-heading hero-home__title">
                <span className="hero-home__title-span">Get Your Medical</span>{" "}
                <span className="hero-home__title-span">Marijuana Card in Irvine</span>
               
              </h1>
              <p className="hero-lead measure hero-home__lead max-w-md">
                Fast, legal, and private online evaluations by licensed California
                professionals. Speak with a provider about your eligibility, with clear
                pricing and a refund if you are found ineligible.
              </p>
              <div className="hero-home__actions">
                <div className="hero-home__spots">
                  <Link href="#pricing" className="hero-home__spot">
                    <span className="hero-home__spot-icon" aria-hidden="true">
                      <ShieldCheck className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <span className="hero-home__spot-title">From ${pricingPlans[0].price}</span>
                    <span className="hero-home__spot-text">See plans</span>
                  </Link>
                  <Link href="#process" className="hero-home__spot">
                    <span className="hero-home__spot-icon" aria-hidden="true">
                      <BadgeCheck className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <span className="hero-home__spot-title">Licensed doctors</span>
                    <span className="hero-home__spot-text">3 easy steps</span>
                  </Link>
                  <Link href="#pricing" className="hero-home__spot">
                    <span className="hero-home__spot-icon" aria-hidden="true">
                      <RefreshCcw className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <span className="hero-home__spot-title">Money-Back Guarantee</span>
                    <span className="hero-home__spot-text">If ineligible</span>
                  </Link>
                </div>
                <Link
                  href="#benefits"
                  className="hero-cta hero-home__benefits-cta inline-flex items-center justify-center gap-2 rounded-full bg-primary text-white shadow-[var(--shadow-button)] hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary !mt-6"
                >
                  Check Benefits
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div id="hero-application-form" className="hero-home__form">
              <ApplicationForm variant="hero" />
            </div>
          </div>
        </Container>

        <TrustIndicators variant="hero" />
      </div>
    </section>
  );
}