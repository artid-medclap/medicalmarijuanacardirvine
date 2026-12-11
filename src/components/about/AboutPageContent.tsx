import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Building2, HeartHandshake, Shield, Stethoscope } from "lucide-react";
import { authors } from "@/data/authors";
import { doctors } from "@/data/doctors";
import { SITE, formatAddress } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const pillars = [
  {
    number: "01",
    title: "A medical visit first",
    body: "We connect Irvine patients with California-licensed physicians for private evaluations. Eligibility is decided only after that visit—never in advance.",
  },
  {
    number: "02",
    title: "Transparent from the start",
    body: "Pricing is published before you apply. If you are found ineligible, our refund policy is designed so you are not left guessing.",
  },
  {
    number: "03",
    title: "Education you can verify",
    body: "Guides are written by pharmacists and nurse practitioners. Doctor credentials, including NPI numbers, are listed so you can check them yourself.",
  },
];

const values = [
  {
    icon: Stethoscope,
    title: "Clinical independence",
    body: "Physicians make their own medical determination. We do not sell cannabis or pressure a yes.",
  },
  {
    icon: Shield,
    title: "Patient privacy",
    body: "Evaluations are private telehealth visits. Your health information is treated as confidential.",
  },
  {
    icon: BadgeCheck,
    title: "Licensed professionals",
    body: "Recommendations come only from clinicians authorized under California law.",
  },
  {
    icon: HeartHandshake,
    title: "Clear communication",
    body: "Support hours, address, and next steps are published so you know who to call and what happens after the visit.",
  },
];

export function AboutPageContent() {
  return (
    <>
      <section className="hero-wash relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
                About us
              </p>
              <h1 className="mt-6 max-w-xl text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-6xl">
                Irvine patients. Licensed clinicians.{" "}
                <span className="text-primary">A clear evaluation.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
                Medical Marijuana Card Irvine helps people in Irvine and across California connect
                with licensed healthcare professionals for medical cannabis evaluations. We are not
                a dispensary, pharmacy, or a guaranteed-approval mill.
              </p>
            </div>
            <div className="relative">
              <div
                className="absolute -left-6 top-8 hidden h-[calc(100%-4rem)] w-24 rounded-3xl bg-primary/10 lg:block"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_60px_rgba(13,42,20,0.14)]">
                <Image
                  src="/images/aacb9bb2-fbaa-4208-b8c1-21d67fd343b0.png"
                  alt="Team members collaborating at a laptop in a bright office"
                  width={1200}
                  height={800}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                Who we are
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                A network, not a storefront
              </h2>
              <p className="mt-4 text-base leading-7 text-text-muted">
                We operate as a network of doctors and nurse practitioners. After a qualifying
                evaluation, patients may use a physician recommendation at licensed California
                retailers according to state law. Federal law still classifies cannabis as illegal.
              </p>
            </div>
            <ol className="space-y-5">
              {pillars.map((item) => (
                <li
                  key={item.number}
                  className="grid gap-4 rounded-[22px] border border-border bg-white p-6 shadow-sm sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6 sm:p-7"
                >
                  <span className="text-2xl font-semibold text-primary">{item.number}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-text">{item.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-text-muted">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-background py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="What we stand"
            accent="for"
            description="The same principles show up on our doctor pages, author bios, pricing, and refund policy."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-[22px] border border-border bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-text">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-text-muted">{body}</p>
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
                People behind the work
              </p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                Clinicians and authors
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/doctors" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                Our doctors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/authors" className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                Our authors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((person) => (
              <Link
                key={person.slug}
                href={`/doctors/${person.slug}`}
                className="group overflow-hidden rounded-[22px] border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative h-56 bg-background">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    Physician
                  </p>
                  <h3 className="mt-1 font-semibold text-text">
                    {person.name}, {person.credentials}
                  </h3>
                </div>
              </Link>
            ))}
            {authors.map((person) => (
              <Link
                key={person.slug}
                href={`/authors/${person.slug}`}
                className="group overflow-hidden rounded-[22px] border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[var(--shadow-card)]"
              >
                <div className="relative h-56 bg-background">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-secondary">
                    Author
                  </p>
                  <h3 className="mt-1 font-semibold text-text">
                    {person.name}, {person.credentials}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="hero-wash py-16 sm:py-20">
        <Container className="grid items-center gap-8 rounded-[28px] border border-border bg-white p-6 shadow-[var(--shadow-card)] sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <Building2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 text-2xl font-semibold text-text sm:text-3xl">Based in Irvine</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
              Support is available {SITE.hours}. Evaluations are typically completed online with a
              California-licensed professional.
            </p>
            <p className="mt-4 text-sm font-semibold text-text">{formatAddress()}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button href="/contact">Contact us</Button>
              <Button href="/#apply" variant="secondary">
                Start an evaluation
              </Button>
            </div>
          </div>
          <div className="rounded-[22px] bg-background p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
              Important
            </p>
            <p className="mt-3 text-sm leading-7 text-text-muted">
              Content on this website is educational and is not a substitute for professional
              medical advice. Cannabis remains illegal under federal law. Physician recommendations
              apply under California law after an evaluation. Eligibility is never guaranteed.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}