import type { LucideIcon } from "lucide-react";
import { ArrowRight, BadgeCheck, Check, FileText, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { pricingPlans } from "@/data/pricing";
import type { PricingPlan } from "@/data/pricing";
import { Container } from "@/components/layout/Container";
import "./PricingSection.css";

const planIcons: Record<PricingPlan["id"], LucideIcon> = {
  bronze: FileText,
  silver: BadgeCheck,
  gold: ShieldCheck,
};

export function PricingSection() {
  return (
    <section id="pricing" className="pricing-section">
      <Container className="pricing-section__inner">
        <div className="pricing-panel">
          <div className="pricing-panel__pattern" aria-hidden="true" />

          <header className="pricing-hero__header">
            {/* <span className="pricing-hero__accent" aria-hidden="true" /> */}
            <h2 className="pricing-hero__title">Transparent, All-Inclusive Pricing</h2>
            <p className="pricing-hero__lead">
              Affordable, expert care with no hidden fees - and a full refund if you're not
              approved. Pick the plan that suits you best. Every option comes with the same reliable
              service.
            </p>
          </header>
        </div>

        <div className="pricing-cards-grid">
          {pricingPlans.map((plan) => {
            const Icon = planIcons[plan.id];
            const featured = Boolean(plan.highlighted);

            return (
              <article
                key={plan.id}
                className={`pricing-card${featured ? " pricing-card--featured" : ""}`}
              >
                <div className="pricing-card__head">
                  <span
                    className={`pricing-card__tier-icon${featured ? " pricing-card__tier-icon--featured" : ""}`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <h3 className="pricing-card__name">{plan.name}</h3>
                </div>

                <p className="pricing-card__price">
                  <span className="pricing-card__price-currency">$</span>
                  {plan.price}
                </p>

                <hr className="pricing-card__divider" />

                <ul className="pricing-card__features" role="list">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="pricing-card__check" aria-hidden="true">
                        <Check className="h-4 w-4" strokeWidth={2.5} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="#apply"
                  className={`pricing-card__cta${featured ? " pricing-card__cta--featured" : ""}`}
                >
                  Get Today
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}