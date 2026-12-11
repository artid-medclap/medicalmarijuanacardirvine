import { ClipboardList, FileCheck, Stethoscope } from "lucide-react";
import { Container } from "@/components/layout/Container";

const steps = [
  {
    number: "01",
    title: "Schedule an online appointment",
    description:
      "Takes just two minutes to share your basic info and book a video call with a licensed California doctor.",
    icon: ClipboardList,
    note: "Start online",
  },
  {
    number: "02",
    title: "Talk to a licensed professional",
    description:
      "Connect with a licensed mental health professional who will determine your eligibility for a medical marijuana recommendation.",
    icon: Stethoscope,
    note: "Private visit",
  },
  {
    number: "03",
    title: "Get approved & access dispensaries",
    description:
      "Get approved and receive your digital MMJ recommendation copy in 24 hours.",
    icon: FileCheck,
    note: "If you qualify",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="process-section relative isolate overflow-hidden bg-background py-16 sm:py-24">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#0d2a14_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <Container>
        <div className="process-heading mx-auto max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/25 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            How It Works
          </p>
          <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-primary sm:text-[2.5rem] sm:leading-tight">
            Get Your Medical Marijuana{" "}
            <span className="text-primary/75">Recommendation in 3 Simple Steps</span>
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-primary/75 sm:mx-auto sm:text-lg sm:leading-8">
            A clear evaluation path designed around a licensed medical visit, not a guaranteed approval.
          </p>
        </div>

        <ol className="relative isolate mt-14">
          <div
            className="pointer-events-none absolute bottom-8 left-[27px] top-8 z-0 w-px bg-gradient-to-b from-primary/20 via-primary to-primary/20 lg:left-[16%] lg:right-[16%] lg:top-[28px] lg:h-px lg:w-auto lg:bg-gradient-to-r"
            aria-hidden="true"
          />

          <div className="grid items-stretch gap-10 lg:grid-cols-3 lg:gap-8">
            {steps.map((step, index) => (
              <li key={step.number} className="process-card relative flex h-full flex-col pl-16 lg:pl-0 lg:pt-0">
                <div className="mb-5 flex h-14 shrink-0 items-center lg:justify-center">
                  <span className="absolute left-0 top-0 z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary/30 bg-primary text-lg font-semibold text-secondary shadow-[0_12px_32px_rgba(13,42,20,0.22)] ring-4 ring-secondary transition-[transform,box-shadow] duration-300 hover:scale-110 hover:shadow-[0_16px_40px_rgba(13,42,20,0.32)] lg:relative lg:left-auto lg:top-auto">
                    {step.number}
                  </span>
                </div>

                <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-primary/15 bg-primary p-7 shadow-[0_24px_60px_rgba(13,42,20,0.22)] transition-[transform,box-shadow,border-color,background-color] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-2 hover:border-primary hover:bg-primary-hover hover:shadow-[0_32px_70px_rgba(13,42,20,0.32)]">
                  <div className="absolute inset-x-7 top-0 h-px bg-gradient-to-r from-transparent via-secondary/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary shadow-[0_10px_24px_rgba(182,240,74,0.18)] transition-[transform,box-shadow] duration-500 group-hover:-rotate-3 group-hover:scale-110 group-hover:shadow-[0_16px_32px_rgba(182,240,74,0.28)]">
                      <step.icon className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-secondary/20 bg-secondary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary transition-colors duration-300 group-hover:border-secondary/40 group-hover:bg-secondary/15">
                      {step.note}
                    </span>
                  </div>
                  <h3 className="mt-6 min-h-[3.5rem] text-xl font-semibold leading-snug text-white transition-[color,transform] duration-500 group-hover:translate-x-1 group-hover:text-secondary">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-white/65 transition-colors duration-500 group-hover:text-white/80">
                    {step.description}
                  </p>
                  <div className="mt-6 h-1 w-10 rounded-full bg-secondary/40 transition-[width,background-color] duration-500 group-hover:w-16 group-hover:bg-secondary" />
                </article>
              </li>
            ))}
          </div>
        </ol>
      </Container>
    </section>
  );
}
