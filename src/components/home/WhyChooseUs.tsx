import Image from "next/image";
import { Calendar, Check, FileUser, Stethoscope, UserRound, DollarSign, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const points = [
  {
    icons: UserRound, title:"Licensed California Professionals"
  },
  {
  icons: Calendar, title:"Convinent online Evalurtions"
  },
  {
    icons: Stethoscope, title:"Patient-focused support"
  },
  {
    icons: ShieldCheck, title:"Private consultations"
  },
  {
    icons: DollarSign, title:"Transparent pricing"
  },
  {
    icons:FileUser, title:"Simple Application Process"
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="hero-wash py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
            Why patients choose this service
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Why Choose <span className="text-primary">Medical Marijuana Card Irvine?</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-text-muted">
            We help Irvine patients connect with California-licensed clinicians for
            private medical cannabis evaluations. The goal is a clear, respectful
            medical visit - with pricing you can see before you apply.
          </p>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2">
            {points.map((point,index) => (
              <li
                key={index}
                className="flex items-start gap-2 rounded-xl border border-transparent bg-white/70 px-5 py-3.5 text-sm text-text shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[var(--shadow-card)]"
              >
                <span className="mt-0.5 inline-flex p-2.5  h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/20">
                 <point.icons className="h-6 w-6 text-primary"/>
                </span>
                <span className="text-sm font-semibold capitalize text-wrap text-text hover:text-primary transition">
                  {point.title}
                </span>
              </li>
              
            ))}
          </ul>
          <div className="mt-8">
            <Button href="#apply">Get Your Medical Marijuana Card</Button>
          </div>
        </div>
        <div className="group relative overflow-hidden rounded-[var(--radius-card)] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-card-hover)]">
          <Image
            src="/images/telehealth-consultation.jpg"
            alt="Licensed clinician speaking with a patient over a secure video visit"
            width={1280}
            height={853}
            className="h-full min-h-[320px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute bottom-4 left-4 right-4 rounded-2xl border border-white/60 bg-white/95 p-4 shadow-lg backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
            <p className="text-sm font-semibold text-text">Private telehealth evaluations</p>
            <p className="mt-1 text-sm text-text-muted">
              Complete your visit from home with a California-licensed professional.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
