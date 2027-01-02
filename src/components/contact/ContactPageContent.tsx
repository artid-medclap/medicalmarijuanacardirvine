import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SITE, formatAddress } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import "./ContactPageContent.css";

const mapsQuery = encodeURIComponent(formatAddress());
const mapsHref = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

const channels = [
  {
    icon: Phone,
    title: "Call us",
    body: SITE.phoneDisplay,
    href: `tel:${SITE.phone}`,
    action: "Call now",
  },
  {
    icon: Mail,
    title: "Email support",
    body: SITE.email,
    href: `mailto:${SITE.email}`,
    action: "Send an email",
  },
  {
    icon: MapPin,
    title: "Irvine office",
    body: formatAddress(),
    href: mapsHref,
    action: "Get directions",
    external: true,
  },
  {
    icon: Clock3,
    title: "Support hours",
    body: SITE.hours,
    href: "/#process",
    action: "See the process",
  },
];

export function ContactPageContent() {
  return (
    <div className="contact-page">
      <section className="page-hero hero-contact">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            {/* <p className="page-eyebrow">Here for you in Irvine</p> */}
            <h1 className="page-hero__title hero-contact__title">
              <span className="page-hero__title-accent">
                Let's make your next step
              </span>
              <span className="page-hero__title-accent" style={{ display: "block" }}>
                feel simple.
              </span>
            </h1>
            <p className="page-hero__lead hero-lead hero-contact__lead !mt-5">
              Questions about an evaluation, pricing, or your application? Connect directly with our
              Irvine support team by phone or email. We are happy to help.
            </p>
            <div className="hero-contact__actions">
              <a
                href={`tel:${SITE.phone}`}
                className="hero-contact__call !mt-4"
                aria-label={`Call us at ${SITE.phoneDisplay}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us
              </a>
              <Button href="/#process" variant="secondary" className="!mt-4">
                See the process
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
          <div className="page-media">
            <div className="page-media__glow" aria-hidden="true" />
            <div className="page-media__frame">
              <Image
                src="/images/contact-consultation.png"
                alt="Patient and clinician reviewing a medical evaluation"
                width={1200}
                height={800}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* <section className="page-section page-section--tight">
        <Container>
          <ul className="page-trust">
            {channels.map(({ icon: Icon, title }) => (
              <li key={title} className="page-trust__item">
                <span className="page-trust__icon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="page-trust__label">{title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section> */}

      <section className="page-section">
        <Container>
          <header className="max-w-2xl mx-auto text-center">
            {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
            {/* <p className="page-section-eyebrow mt-4">Get in touch</p> */}
            <h2 className="page-h2 !capitalize">A real person is ready to help.</h2>
            <p className="hero-lead !mt-3 max-w-2xl">
              Choose the option that works best for you. Whether you're just getting started or
              need a hand along the way, we'll point you in the right direction.
            </p>
          </header>

          <ul className="contact-options-grid" role="list">
            {channels.map(({ icon: Icon, title, body, href, action, external }) => (
              <li key={title}>
                <article className="contact-options-card">
                  <span className="contact-options-card__icon">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="contact-options-card__title">{title}</h3>
                  <p className="contact-options-card__body">{body}</p>
                  {href && action ? (
                    <a
                      href={href}
                      className="page-text-link contact-options-card__cta"
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {action}
                      {external ? (
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      )}
                    </a>
                  ) : null}
                </article>
              </li>
            ))}
          </ul>
          <div className="contact-options-process-cta">
            <Button href="/#process" variant="secondary" className="!px-4 !py-2 !text-sm">
              See how the process works
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <div className="page-inline-cta contact-page-inline-cta">
            <span className="page-trust__icon !h-9 !w-9">
              <Phone className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="page-h2">Prefer to apply online?</h2>
            <p className="page-prose max-w-xl">
              Start your medical marijuana evaluation online, or browse answers to common questions.
            </p>
            <div className="contact-page-inline-cta__actions flex flex-col gap-3 sm:flex-row">
              <Button
                href="/#apply"
                className="page-last-cta__apply bg-white !text-primary"
              >
                Start your application
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
              <Button href="/faq" variant="secondary" className="page-last-cta__secondary">
                Read FAQs
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
