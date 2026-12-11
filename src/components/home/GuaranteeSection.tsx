import { ShieldCheck } from "lucide-react";
import { SITE } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function GuaranteeSection() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-8 rounded-[24px] border border-border bg-background px-6 py-10 sm:px-10 lg:grid-cols-[auto_1fr_auto]">
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <ShieldCheck className="h-8 w-8" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-2xl font-semibold text-text sm:text-3xl">
              Your Satisfaction and Confidence Matter
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-text-muted sm:text-base">
              A full refund is available if you are found ineligible for a medical
              cannabis recommendation, if a consultation cannot be completed because of
              a technical issue or provider absence, if you cancel at least 24 hours in
              advance, or if you are charged twice. Requests must be submitted within 30
              days. Refunds are not available after a consultation or recommendation is
              completed, for missed appointments, for a change of mind after booking, or
              for county or third-party fees. See the{" "}
              <a href={SITE.legal.refund} className="font-medium text-primary hover:underline">
                refund policy
              </a>{" "}
              for full terms.
            </p>
          </div>
          <Button href="#contact">Ask About Refunds</Button>
        </div>
      </Container>
    </section>
  );
}
