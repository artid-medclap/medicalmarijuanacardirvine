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
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            <p className="page-eyebrow">About us</p>
            <h1 className="page-hero__title">
              Irvine patients. Licensed clinicians.{" "}
              <span className="page-hero__title-accent">A clear evaluation.</span>
            </h1>
            <p className="page-hero__lead hero-lead max-w-xl">
              Medical Marijuana Card Irvine helps people in Irvine and across California connect
              with licensed healthcare professionals for medical cannabis evaluations. We are not
              a dispensary, pharmacy, or a guaranteed-approval mill.
            </p>
          </div>
          <div className="page-media">
            <div
              className="pointer-events-none absolute -left-6 top-8 hidden h-[calc(100%-4rem)] w-24 rounded-3xl bg-[color-mix(in_srgb,var(--color-primary)_10%,transparent)] lg:block"
              aria-hidden="true"
            />
            <div className="page-media__glow" aria-hidden="true" />
            <div className="page-media__frame">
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
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="page-section-eyebrow">Who we are</p>
              <h2 className="page-h2 mt-3">A network, not a storefront</h2>
              <p className="page-prose mt-4">
                We operate as a network of doctors and nurse practitioners. After a qualifying
                evaluation, patients may use a physician recommendation at licensed California
                retailers according to state law. Federal law still classifies cannabis as illegal.
              </p>
            </div>
            <ol className="space-y-5">
              {pillars.map((item) => (
                <li
                  key={item.number}
                  className="grid gap-4 rounded-[1.375rem] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-6 sm:p-7"
                >
                  <span className="page-h2 text-[var(--color-primary)]">{item.number}</span>
                  <div>
                    <h3 className="page-h3">{item.title}</h3>
                    <p className="page-prose mt-2 text-[length:var(--text-body-sm-size)]">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--band">
        <Container>
          <SectionHeading
            eyebrow="How we work"
            title="What we stand"
            accent="for"
            description="The same principles show up on our doctor pages, author bios, pricing, and refund policy."
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2">
            {values.map(({ icon: Icon, title, body }) => (
              <li key={title} className="page-aside-card shadow-sm">
                <span className="page-trust__icon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="page-h3 mt-4">{title}</h3>
                <p className="page-prose mt-2 text-[length:var(--text-body-sm-size)]">{body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="page-section-eyebrow">People behind the work</p>
              <h2 className="page-h2 mt-2">Clinicians and authors</h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="/doctors" className="page-text-link">
                Our doctors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/authors" className="page-text-link">
                Our authors
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {doctors.map((person) => (
              <Link key={person.slug} href={`/doctors/${person.slug}`} className="page-person-card group">
                <div className="relative h-56 bg-[var(--color-bg)]">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                </div>
                <div className="p-4">
                  <p className="page-section-eyebrow text-[0.6875rem]">Physician</p>
                  <h3 className="mt-1 font-semibold text-[var(--color-deep)]">
                    {person.name}, {person.credentials}
                  </h3>
                </div>
              </Link>
            ))}
            {authors.map((person) => (
              <Link key={person.slug} href={`/authors/${person.slug}`} className="page-person-card group">
                <div className="relative h-56 bg-[var(--color-bg)]">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-105"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                  />
                </div>
                <div className="p-4">
                  <p className="page-section-eyebrow text-[0.6875rem]">Author</p>
                  <h3 className="mt-1 font-semibold text-[var(--color-deep)]">
                    {person.name}, {person.credentials}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="page-body pt-0">
        <Container>
          <div className="page-card grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div>
              <span className="page-trust__icon">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="page-h2 mt-4">Based in Irvine</h2>
              <p className="page-prose mt-3 max-w-xl">
                Support is available {SITE.hours}. Evaluations are typically completed online with a
                California-licensed professional.
              </p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-ink)]">{formatAddress()}</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/contact">Contact us</Button>
                <Button href="/#apply" variant="secondary">
                  Start an evaluation
                </Button>
              </div>
            </div>
            <div className="rounded-[1.375rem] bg-[var(--color-bg)] p-6">
              <p className="page-section-eyebrow">Important</p>
              <p className="page-prose mt-3 text-[length:var(--text-body-sm-size)]">
                Content on this website is educational and is not a substitute for professional
                medical advice. Cannabis remains illegal under federal law. Physician recommendations
                apply under California law after an evaluation. Eligibility is never guaranteed.
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}