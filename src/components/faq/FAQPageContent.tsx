import Image from "next/image";
import { ArrowRight, ChevronDown, Mail, Phone } from "lucide-react";
import { faqs } from "@/data/faqs";
import { SITE } from "@/data/site";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import "./FAQAccordion.css";

export function FAQPageContent() {
  return (
    <div className="faq-page">
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            <h1 className="page-hero__title">
              <span className="page-hero__title-accent block">Clear answers.</span>
              <span className="page-hero__title-accent block">Confident next steps.</span>
            </h1>
            <p className="page-hero__lead hero-lead">
              Find helpful information about medical marijuana evaluations, recommendations, and
              California&apos;s Medical Marijuana Identification Card program.
            </p>
          </div>
          <div className="page-media">
            <div className="page-media__glow" aria-hidden="true" />
            <div className="page-media__frame">
              <Image
                src="/images/telehealth-consultation.jpg"
                alt="Patient speaking with a licensed clinician during an online evaluation"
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
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-12">
            <div>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="conditions-accent-bar" aria-hidden="true" />
                  <p className="page-section-eyebrow mt-4">Frequently asked</p>
                  <h2 className="page-h2 mt-2">Your questions, answered.</h2>
                </div>
                <p className="text-sm text-[var(--color-muted)]">{faqs.length} helpful answers</p>
              </div>

              <div className="faq-accordion">
                {faqs.map((item, index) => (
                  <details
                    key={item.question}
                    open={index === 0}
                    className="faq-item group"
                  >
                    <summary className="faq-item__trigger [&::-webkit-details-marker]:hidden">
                      <span className="faq-item__question">{item.question}</span>
                      <span className="faq-item__toggle" aria-hidden="true">
                        <ChevronDown
                          className="h-3.5 w-3.5 transition-transform duration-300 group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </span>
                    </summary>
                    <div className="faq-item__panel-inner">
                      <p className="faq-item__answer">{item.answer}</p>
                    </div>
                  </details>
                ))}
              </div>
            </div>

            <aside className="faq-page-support relative isolate overflow-hidden rounded-[22px] p-7 shadow-[var(--shadow-card)] sm:p-8 lg:sticky lg:top-28">
              <div className="faq-page-support__rings" aria-hidden="true" />
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-why-icon-bg)] text-[var(--color-heading)]">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="faq-page-support__eyebrow mt-6 text-xs font-semibold uppercase tracking-[0.16em]">
                Need a hand?
              </p>
              <h3 className="mt-2 font-[family-name:var(--font-family-heading)] text-2xl font-bold leading-tight text-white">
                We&apos;re happy to help.
              </h3>
              <p className="mt-3 text-sm leading-7">
                Our Irvine support team can help you understand the process and find your next step.
              </p>
              <a
                href={`tel:${SITE.phone}`}
                className="mt-6 flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-4 font-semibold text-primary shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>{SITE.phoneDisplay}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-3 text-xs leading-5">{SITE.hours}</p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email our team
              </a>
              <div className="mt-7 border-t border-white/20 pt-6">
                <p className="text-sm leading-6">Ready to get started?</p>
                <Button href="/#apply" variant="ghost" className="mt-4 w-full border-white/40">
                  Start your application
                </Button>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      <section className="page-section">
        <Container>
          <div className="page-inline-cta">
            <h2 className="page-h2">Still have questions?</h2>
            <p className="page-prose max-w-xl">
              Start your medical marijuana evaluation online, or reach out to our Irvine support team
              directly.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/#apply">Start your application</Button>
              <Button href="/contact" variant="secondary">
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
