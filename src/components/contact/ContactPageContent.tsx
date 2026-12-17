import Image from "next/image";
import { ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SITE, formatAddress } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const mapsQuery = encodeURIComponent(formatAddress());

export function ContactPageContent() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner">
          <p className="page-eyebrow">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--color-accent)]" aria-hidden="true" />
            Here for you in Irvine
          </p>
          <h1 className="page-hero__title page-hero__title--wide">
            Let&apos;s make your next step{" "}
            <span className="page-hero__title-accent">feel simple.</span>
          </h1>
          <p className="page-hero__lead hero-lead">
            Questions about an evaluation, pricing, or your application? Connect directly with our
            Irvine support team by phone or email. We are happy to help.
          </p>
        </Container>
      </section>

      <section className="page-body contact-page-section pt-0">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] lg:gap-12">
            <div className="flex flex-col justify-center">
              <div className="contact-page-heading">
                <p className="page-section-eyebrow">Get in touch</p>
                <h2 className="page-h2 mt-3">A real person is ready to help.</h2>
                <p className="page-prose mt-3 max-w-xl">
                  Choose the option that works best for you. Whether you&apos;re just getting started
                  or need a hand along the way, we&apos;ll point you in the right direction.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <InfoTile
                  icon={Mail}
                  title="Send us an email"
                  href={`mailto:${SITE.email}`}
                  linkLabel={SITE.email}
                />
                <InfoTile icon={Clock3} title="Support hours" detail={SITE.hours} />
              </div>

              <div className="page-contact-office">
                <div className="page-contact-office__row">
                  <span className="contact-page-icon contact-page-icon--office">
                    <MapPin className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="page-contact-office__copy">
                    <h3>Our Irvine office</h3>
                    <p>{formatAddress()}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="page-text-link mt-3"
                    >
                      Get directions
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <aside className="page-contact-media">
              <Image
                src="/images/contact-consultation.png"
                alt="Patient and clinician reviewing a medical evaluation"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="page-contact-media__overlay">
                <div>
                  <p className="page-section-eyebrow text-[var(--color-primary)]">Fastest way to reach us</p>
                  <h2 className="page-h2 mt-2">Let&apos;s talk it through.</h2>
                </div>
                <a href={`tel:${SITE.phone}`} className="page-contact-phone group">
                  <span className="flex items-center gap-3">
                    <span className="contact-page-phone-icon text-[var(--color-primary)]">
                      <Phone className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    {SITE.phoneDisplay}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </aside>
          </div>

          <div className="page-inline-cta mt-16 border-[color-mix(in_srgb,var(--color-primary)_10%,var(--color-border))]">
            <p className="page-section-eyebrow">Whenever you&apos;re ready</p>
            <h2 className="page-h2">Prefer to apply online?</h2>
            <p className="page-prose max-w-xl">
              Start your medical marijuana evaluation online, or browse answers to common questions.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/#apply">Start your application</Button>
              <Button href="/faq" variant="secondary">
                Read FAQs
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function InfoTile({
  icon: Icon,
  title,
  detail,
  href,
  linkLabel,
}: {
  icon: typeof Mail;
  title: string;
  detail?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="page-contact-tile">
      <span className="contact-page-icon">
        <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <h3 className="page-contact-tile__title">{title}</h3>
      {href && linkLabel ? (
        <a href={href} className="page-text-link mt-2 break-all font-normal">
          {linkLabel}
        </a>
      ) : (
        <p className="page-prose mt-2 text-[length:var(--text-body-sm-size)]">{detail}</p>
      )}
    </div>
  );
}