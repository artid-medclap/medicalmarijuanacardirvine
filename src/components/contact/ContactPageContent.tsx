import { ArrowRight, ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SITE, formatAddress } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const mapsQuery = encodeURIComponent(formatAddress());

export function ContactPageContent() {
  return (
    <>
      <section className="hero-wash relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
            <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
            Here for you in Irvine
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl capitalize font-semibold tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-6xl">
            Let's make your next step <span className="text-primary">feel simple.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
            Questions about an evaluation, pricing, or your application? Connect directly with our
            Irvine support team by phone or email. We are happy to help.
          </p>
        </Container>
      </section>

      <section className="relative bg-surface pb-20 pt-8 sm:pb-28 sm:pt-12">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.9fr)] lg:gap-12">
            <div className="flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                Get in touch
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                A real person is ready to help.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-text-muted sm:text-base">
                Choose the option that works best for you. Whether you're just getting started
                or need a hand along the way, we'll point you in the right direction.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <InfoTile
                  icon={Mail}
                  title="Send us an email"
                  href={`mailto:${SITE.email}`}
                  linkLabel={SITE.email}
                />
                <InfoTile icon={Clock3} title="Support hours" detail={SITE.hours} />
              </div>

              <div className="mt-4 rounded-[var(--radius-card)] border border-border bg-background p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-primary shadow-sm ring-1 ring-border">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-text">Our Irvine office</h3>
                    <p className="mt-2 text-sm leading-6 text-text-muted">{formatAddress()}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition-colors hover:text-primary-hover"
                    >
                      Get directions
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <aside className="relative isolate flex min-h-[390px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-primary via-accent to-cta-deep p-7 text-white shadow-[0_24px_64px_rgba(13,42,20,0.2)] sm:p-10">
              <div
                className="pointer-events-none absolute -right-20 -top-20 -z-10 h-64 w-64 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -right-10 -top-10 -z-10 h-44 w-44 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20 backdrop-blur-sm">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </span>
                <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                  Fastest way to reach us
                </p>
                <h2 className="mt-3 max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Let's talk it through.
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-7 text-white/80 sm:text-base">
                  Call our team for friendly guidance with evaluations, applications, and more.
                </p>
              </div>

              <div className="mt-10">
                <a
                  href={`tel:${SITE.phone}`}
                  className="group inline-flex w-full items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 font-semibold text-primary shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6"
                >
                  <span className="text-lg sm:text-xl">{SITE.phoneDisplay}</span>
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 transition-transform group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </a>
                <p className="mt-4 flex items-center gap-2 text-sm text-white/75">
                  <Clock3 className="h-4 w-4" aria-hidden="true" />
                  {SITE.hours}
                </p>
              </div>
            </aside>
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-primary/10 bg-gradient-to-br from-background to-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
              Whenever you're ready
            </p>
            <h2 className="text-2xl font-semibold text-text sm:text-3xl">Prefer to apply online?</h2>
            <p className="max-w-xl text-sm leading-6 text-text-muted sm:text-base">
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
    <div className="rounded-[var(--radius-card)] border border-border bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/20 hover:shadow-[var(--shadow-card)]">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <h3 className="mt-3 font-semibold text-text">{title}</h3>
      {href && linkLabel ? (
        <a href={href} className="mt-2 block break-all text-sm text-primary hover:underline">
          {linkLabel}
        </a>
      ) : (
        <p className="mt-2 text-sm leading-6 text-text-muted">{detail}</p>
      )}
    </div>
  );
}