import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, GraduationCap, Quote } from "lucide-react";
import type { Doctor } from "@/data/doctors";
import { getOtherDoctors } from "@/data/doctors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const visitSteps = [
  "Share your basic details and medical history through the online intake.",
  "Meet your clinician on a private video visit to discuss symptoms and prior care.",
  "If a recommendation is medically appropriate, receive next-step guidance for California access.",
];

export function DoctorProfile({ doctor }: { doctor: Doctor }) {
  const others = getOtherDoctors(doctor.slug);
  const imageOnRight = doctor.slug === "johnathan-miller";

  return (
    <>
      <section className="hero-wash relative overflow-hidden pb-10 pt-8 sm:pb-14 sm:pt-12">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className={imageOnRight ? "lg:order-2" : ""}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div
                  className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-primary/25 via-secondary/10 to-transparent blur-sm"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_60px_rgba(13,42,20,0.16)]">
                  <Image
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    width={900}
                    height={900}
                    priority
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-4 left-6 right-6 flex flex-wrap gap-2 sm:left-8">
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-primary shadow-[var(--shadow-card)] ring-1 ring-border">
                    CA {doctor.licenseNumber}
                  </span>
                  <span className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-text shadow-[var(--shadow-card)] ring-1 ring-border">
                    NPI {doctor.npi}
                  </span>
                </div>
              </div>
            </div>

            <div className={imageOnRight ? "lg:order-1" : ""}>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                {doctor.title}
              </p>
              <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl">
                {doctor.name},{" "}
                <span className="text-primary">{doctor.credentials}</span>
              </h1>
              <p className="mt-4 text-lg font-medium text-text">{doctor.specialty}</p>
              <p className="mt-4 max-w-xl text-base leading-7 text-text-muted">{doctor.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                <li className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-text ring-1 ring-border">
                  {doctor.yearsExperience}
                </li>
                <li className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-text ring-1 ring-border">
                  Licensed in {doctor.licenseState}
                </li>
                {doctor.languages.map((language) => (
                  <li
                    key={language}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-text ring-1 ring-border"
                  >
                    {language}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/#apply">Book with {doctor.shortName}</Button>
                <Button href={doctor.npiUrl} variant="secondary">
                  Verify NPI
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
              How {doctor.shortName} works with patients
            </h2>
            <p className="mt-4 text-base leading-7 text-text-muted">{doctor.approach}</p>
            <p className="mt-4 text-base leading-7 text-text-muted">{doctor.visitNote}</p>

            <blockquote className="relative mt-8 rounded-[var(--radius-card)] border border-primary/15 bg-background p-6 sm:p-8">
              <Quote className="h-6 w-6 text-primary/50" aria-hidden="true" />
              <p className="mt-3 text-lg font-medium leading-8 text-text">{doctor.quote}</p>
              <footer className="mt-4 text-sm font-semibold text-primary">{doctor.name}</footer>
            </blockquote>

            <h3 className="mt-12 text-xl font-semibold text-text">What a visit looks like</h3>
            <ol className="mt-5 space-y-4">
              {visitSteps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-border bg-white p-4 shadow-sm"
                >
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-6 text-text-muted">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[22px] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="text-lg font-semibold text-text">Verifiable credentials</h2>
              <dl className="mt-5 space-y-4">
                {doctor.credentialsList.map((item) => (
                  <div key={item.label} className="flex items-start justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0">
                    <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-text-muted">
                      {item.label}
                    </dt>
                    <dd className="text-right text-sm font-semibold text-text">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-primary hover:underline"
                        >
                          {item.value}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="rounded-[22px] border border-border bg-white p-6">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-text">
                <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
                Education
              </h2>
              <ul className="mt-5 space-y-4">
                {doctor.education.map((item) => (
                  <li key={item.school} className="border-l-2 border-primary/30 pl-4">
                    <p className="font-semibold text-text">{item.school}</p>
                    <p className="mt-1 text-sm leading-6 text-text-muted">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-y border-border bg-background py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            Conditions commonly reviewed
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-7 text-text-muted">
            Qualifying circumstances vary. {doctor.shortName} decides after reviewing your history.
            A listed condition does not guarantee approval.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {doctor.conditions.map((condition) => (
              <li
                key={condition}
                className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-medium text-text shadow-sm"
              >
                {condition}
              </li>
            ))}
            <li className="rounded-full border border-dashed border-primary/30 bg-white/60 px-4 py-2 text-sm font-medium text-text-muted">
              Other physician-determined cases
            </li>
          </ul>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {doctor.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                Also on the team
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-text sm:text-3xl">
                Meet another licensed clinician
              </h2>
            </div>
            <Link
              href="/doctors"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              All doctors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/doctors/${other.slug}`}
                className="group grid overflow-hidden rounded-[22px] border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[var(--shadow-card)] sm:grid-cols-[160px_minmax(0,1fr)]"
              >
                <div className="relative min-h-[180px]">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="160px"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                    {other.title}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-text">
                    {other.name}, {other.credentials}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-text-muted">
                    {other.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    View profile
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
            <div className="flex flex-col justify-center rounded-[22px] bg-gradient-to-br from-primary via-accent to-cta-deep p-7 text-white shadow-[0_24px_60px_rgba(13,42,20,0.2)]">
              <h3 className="text-xl font-semibold">Start your evaluation</h3>
              <p className="mt-2 text-sm leading-6 text-white/85">
                Connect with a California-licensed professional from home. Refund available if you
                are found ineligible.
              </p>
              <Button href="/#apply" className="mt-6 w-fit bg-white text-primary hover:bg-background">
                Get your card
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}