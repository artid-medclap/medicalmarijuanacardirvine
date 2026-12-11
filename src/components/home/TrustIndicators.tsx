import { Lock, Shield, Stethoscope, UserRound, Video } from "lucide-react";
import { Container } from "@/components/layout/Container";

const items = [
  { icon: Stethoscope, label: "Licensed California Professionals" },
  { icon: Lock, label: "Secure Patient Evaluations" },
  { icon: UserRound, label: "Private Consultations" },
  { icon: Video, label: "Convenient Online Process" },
  { icon: Shield, label: "Patient Support" },
];

export function TrustIndicators() {
  return (
    <section aria-label="Trust indicators" className="bg-cta-deep py-8">
      <Container>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-white">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-medium leading-5">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
