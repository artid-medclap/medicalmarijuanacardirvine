import { FileText, Lock, Receipt, Stethoscope, UserRound, Video } from "lucide-react";
import { benefits } from "@/data/benefits";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = {
  scale: FileText,
  stethoscope: Stethoscope,
  user: UserRound,
  video: Video,
  lock: Lock,
  receipt: Receipt,
};

export function BenefitsSection() {
  return (
    <section id="benefits" className="bg-background py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Benefits of Getting a Medical Marijuana Card in Irvine"
          description="A physician recommendation can support lawful medical cannabis use in California. Specific protections, tax treatment, and identification cards depend on your documentation and current state law."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = icons[benefit.icon];
            return (
              <Card key={benefit.title} as="article" className="p-7">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-text">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-text-muted">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
