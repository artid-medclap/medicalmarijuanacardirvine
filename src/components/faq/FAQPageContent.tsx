import Image from "next/image";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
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
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-12">
            <div>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
                  {/* <p className="page-section-eyebrow mt-4">Frequently asked</p> */}
                  <h2 className="page-h2 mt-2">Frequently Asked Questions</h2>
                </div>
                {/* <p className="text-sm text-[var(--color-muted)]">{faqs.length} helpful answers</p> */}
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

            <aside className="faq-page-support relative isolate overflow-hidden rounded-[28px] shadow-[var(--shadow-card)] lg:sticky lg:top-28 lg:mt-[74px]">
              <span className="faq-page-support__status">
                <span className="faq-page-support__status-dot" aria-hidden="true" />
                Open now until 6:00 PM PST
              </span>
              <h3 className="faq-page-support__title">
                Talk to our Irvine team
              </h3>
              <p className="faq-page-support__body !mt-2">
                Get help understanding the process and finding your next step.
              </p>
              <div className="faq-page-support__actions !mt-4">
                <a href={`tel:${SITE.phone}`} className="faq-page-support__call">
                  Call {SITE.phoneDisplay}
                </a>
                <a href={`mailto:${SITE.email}`} className="faq-page-support__email">
                  Email us
                </a>
              </div>
              <p className="faq-page-support__hours">{SITE.hours}</p>
            </aside>
          </div>
        </Container>
      </section>

      <section className="page-section">
        <Container className="!max-w-[1320px]">
          <div className="page-inline-cta faq-page-inline-cta">
            <h2 className="page-h2">Still have questions?</h2>
            <p className="page-prose max-w-xl">
              Start your medical marijuana evaluation online, or reach out to our Irvine support team
              directly.
            </p>
            <div className="faq-page-inline-cta__actions flex flex-col gap-3 sm:flex-row">
              <Button
                href="/#apply"
                className="page-last-cta__apply bg-white !text-primary"
              >
                Start your application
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
