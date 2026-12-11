import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import { faqs } from "@/data/faqs";
import { SITE } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

export function FAQPageContent() {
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
            Patient guide
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-6xl">
            Clear answers. <span className="text-primary">Confident next steps.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
            Find helpful information about medical marijuana evaluations, recommendations, and
            California's Medical Marijuana Identification Card program.
          </p>
        </Container>
      </section>

      <section className="bg-surface pb-20 pt-8 sm:pb-28 sm:pt-12">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            <div>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                    Frequently asked
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                    Your questions, answered.
                  </h2>
                </div>
                <p className="text-sm text-text-muted">{faqs.length} helpful answers</p>
              </div>

              <div className="space-y-3">
                {faqs.map((item, index) => (
                  <details
                    key={item.question}
                    open={index === 0}
                    className="group rounded-[var(--radius-card)] border border-border bg-white shadow-sm transition-all duration-300 open:border-primary/25 open:shadow-[var(--shadow-card)]"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold text-text transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary sm:px-7 sm:text-base [&::-webkit-details-marker]:hidden">
                      {item.question}
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-open:rotate-180 group-open:bg-primary group-open:text-white motion-reduce:transition-none">
                        <ChevronDown className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>
                    <div className="px-5 pb-6 sm:px-7">
                      <p className="max-w-4xl border-t border-border pt-4 text-sm leading-7 text-text-muted">
                        {item.answer}
                      </p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <aside className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-primary via-accent to-cta-deep p-7 text-white shadow-[0_24px_64px_rgba(13,42,20,0.2)] sm:p-8 lg:sticky lg:top-28">
              <div
                className="pointer-events-none absolute -right-16 -top-16 -z-10 h-48 w-48 rounded-full border border-white/10"
                aria-hidden="true"
              />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-7 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">
                Need a hand?
              </p>
              <h2 className="mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                We're happy to help.
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/80">
                Our Irvine support team can help you understand the process and find your next step.
              </p>
              <a
                href={`tel:${SITE.phone}`}
                className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-4 font-semibold text-primary shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{SITE.phoneDisplay}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs leading-5 text-white/75">{SITE.hours}</p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email our team
              </a>
              <div className="mt-8 border-t border-white/20 pt-6">
                <p className="text-sm leading-6 text-white/80">
                  Ready to get started?
                </p>
                <Button
                  href="/#apply"
                  variant="ghost"
                  className="mt-4 w-full border-white/40"
                >
                  Start your application
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
