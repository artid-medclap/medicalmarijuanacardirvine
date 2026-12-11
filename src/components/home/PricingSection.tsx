import { Check } from "lucide-react";
import { pricingPlans } from "@/data/pricing";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PricingSection() {
  return (
    <section id="pricing" className="bg-white py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Plans"
          title="Transparent Medical Marijuana"
          accent="Evaluation Pricing"
          description="Choose the documentation you need. Every package includes an evaluation with a California-licensed professional. County MMIC fees, if you apply later, are separate."
        />
        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.id}
              className={`flex flex-col p-7 ${
                plan.highlighted
                  ? "z-10 border-primary  ring-2 ring-primary/20 lg:-translate-y-3"
                  : "bg-primary/10"
              }`}
            >
              {plan.badge ? (
                <p className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                  {plan.badge}
                </p>
              ) : (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-text-muted">
                  Evaluation package
                </p>
              )}
              <h3 className="text-2xl font-semibold text-text">{plan.name}</h3>
              <p className="mt-4 flex items-end gap-1">
                <span className="text-5xl font-semibold tracking-tight text-primary">${plan.price}</span>
              </p>
              <p className="mt-3 text-sm leading-6 text-text-muted">{plan.summary}</p>
              <ul className="mt-6 flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-text">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Button href="#apply" className="mt-8 w-full" variant={plan.highlighted ? "primary" : "secondary"}>
                Get Today
              </Button>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
