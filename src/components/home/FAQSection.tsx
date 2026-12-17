"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { ArrowRight, Mail, Minus, Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { Container } from "@/components/layout/Container";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <section id="faq" className="faq-section bg-[var(--color-bg)] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="faq-layout">
          <aside className="faq-sidebar min-w-0">
            <p className="faq-eyebrow">◆ FAQ ◆</p>
            <h2 className="faq-title text-[var(--color-heading)]">Frequently Asked Questions</h2>

            <div className="faq-contact-card">
              <div className="faq-contact-card__rings" aria-hidden="true" />
              <span className="faq-contact-card__icon" aria-hidden="true">
                <Mail className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
              </span>
              <p className="faq-contact-card__text">Still have questions?</p>
              <Link href="/contact" className="faq-contact-card__button">
                Contact Us
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <div className="faq-accordion min-w-0">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              const panelId = `${baseId}-panel-${index}`;
              const buttonId = `${baseId}-button-${index}`;

              return (
                <article
                  key={item.question}
                  className={`faq-item${isOpen ? " faq-item--open" : ""}`}
                >
                  <h3 className="faq-item__heading">
                    <button
                      id={buttonId}
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span className="faq-item__question">{item.question}</span>
                      <span className="faq-item__toggle" aria-hidden="true">
                        {isOpen ? (
                          <Minus className="h-3.5 w-3.5" strokeWidth={2.25} />
                        ) : (
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.25} />
                        )}
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={`faq-item__panel${isOpen ? " faq-item__panel--open" : ""}`}
                  >
                    <div className="faq-item__panel-inner">
                      <p className="faq-item__answer">{item.answer}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}