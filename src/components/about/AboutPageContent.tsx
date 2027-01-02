import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Building2,
  HeartHandshake,
  MessageCircle,
  Scale,
  Shield,
  Stethoscope,
} from "lucide-react";
import { authors } from "@/data/authors";
import { doctors } from "@/data/doctors";
import { SITE, formatAddress } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import "./AboutPageContent.css";

const pillars = [
  {
    icon: Stethoscope,
    title: "A medical visit first",
    body: "We connect Irvine patients with California-licensed physicians for private evaluations. Eligibility is decided only after that visit - never in advance.",
  },
  {
    icon: Scale,
    title: "Transparent from the start",
    body: "Pricing is published before you apply. If you are found ineligible, our refund policy is designed so you are not left guessing.",
  },
  {
    icon: BookOpen,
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
    <div className="about-page">
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            {/* <p className="page-eyebrow">About us</p> */}
            <h1 className="page-hero__title">
              Irvine patients. Licensed clinicians.{" "}
              <span className="page-hero__title-accent">A clear evaluation.</span>
            </h1>
            <p className="page-hero__lead hero-lead max-w-xl">
              Medical Marijuana Card Irvine helps people in Irvine and across California connect
              with licensed healthcare professionals for medical cannabis evaluations. We are not
              a dispensary, pharmacy, or a guaranteed-approval mill.
            </p>
            <div className="mt-5 flex">
              <Button href="/contact">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Contact us
              </Button>
            </div>
          </div>
          <div className="page-media">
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
          <header className="max-w-2xl !mx-auto !text-center">
            {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
            {/* <p className="page-section-eyebrow mt-4">Who we are</p> */}
            <h2 className="page-h2 !mt-3">A network, not a storefront</h2>
            <p className="page-prose">
              We operate as a network of doctors and nurse practitioners. After a qualifying
              evaluation, patients may use a physician recommendation at licensed California
              retailers according to state law. Federal law still classifies cannabis as illegal.
            </p>
          </header>
          <ul className="about-equal-grid about-equal-grid--three !mt-6" role="list">
            {pillars.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <article className="about-equal-card">
                  <span className="about-equal-card__icon">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="about-equal-card__title">{title}</h3>
                  <p className="about-equal-card__body">{body}</p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <header className="max-w-2xl !mx-auto !text-center">
            {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
            {/* <p className="page-section-eyebrow mt-4">How we work</p> */}
            <h2 className="page-h2 !mt-3">What we stand for</h2>
            <p className="hero-lead max-w-2xl">
              The same principles show up on our doctor pages, author bios, pricing, and refund
              policy.
            </p>
          </header>
          <ul className="about-equal-grid about-equal-grid--two " role="list">
            {values.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <article className="about-equal-card">
                  <span className="about-equal-card__icon">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="about-equal-card__title">{title}</h3>
                  <p className="about-equal-card__body">{body}</p>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <header className="max-w-4xl !mx-auto !text-center">
            {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
            {/* <p className="page-section-eyebrow !mt-4">People behind the work</p> */}
            <h2 className="page-h2 !mt-3">Clinicians and authors</h2>
            <p className="hero-lead">
              Licensed physicians evaluate eligibility. Pharmacists and nurse practitioners write the
              guides you read before a visit.
            </p>
          </header>

          <div className="about-team !mt-6 !lg:mt-8">
            <div className="about-team__group">
              <div className="about-team__group-head">
                <h3 className="about-team__group-title">Licensed clinicians</h3>
                <Link href="/doctors" className="page-text-link">
                  All doctors
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="about-team__list" role="list">
                {doctors.map((person) => (
                  <li key={person.slug}>
                    <Link href={`/doctors/${person.slug}`} className="about-team-card">
                      <span className="about-team-card__photo">
                        <Image
                          src={person.image}
                          alt={person.imageAlt}
                          fill
                          className="object-cover object-top"
                          sizes="116px"
                        />
                      </span>
                      <span className="about-team-card__copy">
                        <span className="about-team-card__role">Physician</span>
                        <span className="about-team-card__name">
                          {person.name}, {person.credentials}
                        </span>
                        <span className="page-text-link about-team-card__cta">
                          View profile
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="about-team__group">
              <div className="about-team__group-head">
                <h3 className="about-team__group-title">Editorial authors</h3>
                <Link href="/authors" className="page-text-link">
                  All authors
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <ul className="about-team__list" role="list">
                {authors.map((person) => (
                  <li key={person.slug}>
                    <Link href={`/authors/${person.slug}`} className="about-team-card">
                      <span className="about-team-card__photo">
                        <Image
                          src={person.image}
                          alt={person.imageAlt}
                          fill
                          className="object-cover object-[center_18%]"
                          sizes="116px"
                        />
                      </span>
                      <span className="about-team-card__copy">
                        <span className="about-team-card__role">Author</span>
                        <span className="about-team-card__name">
                          {person.name}, {person.credentials}
                        </span>
                        <span className="page-text-link about-team-card__cta">
                          View bio
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section">
        <Container className="!max-w-[1320px]">
          <div className="page-inline-cta about-page-inline-cta">
            <span className="page-trust__icon !h-9 !w-9">
              <Building2 className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="page-h2 ">Based in Irvine</h2>
            <p className="page-prose max-w-xl">
              Support is available {SITE.hours}. Evaluations are typically completed online with a
              California-licensed professional. {formatAddress()}
            </p>
            <div className="about-page-inline-cta__actions flex flex-col gap-3 sm:flex-row">
              <Button
                href="/#apply"
                className="page-last-cta__apply bg-white !text-primary"
              >
                Start an evaluation
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="secondary" className="page-last-cta__secondary">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
