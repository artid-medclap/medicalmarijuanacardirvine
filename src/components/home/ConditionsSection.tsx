import {
  Activity,
  Bone,
  Brain,
  BrainCircuit,
  Droplets,
  Eye,
  HeartPulse,
  Plus,
  Scale,
  Shield,
  Sparkles,
  Waves,
  Weight,
  Zap,
} from "lucide-react";
import { conditions } from "@/data/conditions";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons = {
  activity: Activity,
  heartPulse: HeartPulse,
  eye: Eye,
  brain: Brain,
  zap: Zap,
  bone: Bone,
  head: BrainCircuit,
  waves: Waves,
  droplets: Droplets,
  weight: Scale,
  shield: Shield,
  plus: Plus,
};

export function ConditionsSection() {
  return (
    <section id="conditions" className="bg-primary/10 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Eligibility"
          title="Irvine Qualifying"
          accent="Medical Conditions"
          description="California law allows physicians to recommend medical cannabis for qualifying health conditions following an appropriate medical evaluation. This list is not exhaustive, and eligibility is determined by a qualified physician."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {conditions.map((condition, index) => {
            const Icon = icons[condition.icon];
            return (
              <Card as="li" key={index} className="flex items-center gap-3 px-4 py-4">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-background text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-md">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <span className="font-medium text-text">{condition.name}</span>
              </Card>
            );
          })}
        </ul>
        <div className="mt-10 rounded-[var(--radius-card)] border border-primary/10 bg-background p-6 text-center shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)] sm:p-8">
          <h3 className="text-xl font-semibold text-text">Not Sure If You Qualify?</h3>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-text-muted">
            California also recognizes other chronic or persistent medical symptoms when a
            physician determines that medicinal cannabis may be appropriate. A consultation
            is the place to review your history.
          </p>
          <div className="mt-5">
            <Button href="#apply">Talk to a Medical Professional</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
