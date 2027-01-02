import Link from "next/link";
import { ArrowRight, Mail, MessageCircleQuestionMark } from "lucide-react";
import { faqs, type FaqItem } from "@/data/faqs";
import { Container } from "@/components/layout/Container";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import "./FAQSection.css";

export function FAQSection({
  items = faqs,
  id = "faq",
}: {
  items?: FaqItem[];
  id?: string;
}) {
  return (
    <section id={id} className="faq-section py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="faq-layout">
          <aside className="faq-sidebar min-w-0">
            {/* <p className="faq-eyebrow">◆ FAQ ◆</p> */}
            <h2 className="faq-title text-[var(--color-heading)]">Frequently Asked Questions</h2>

            <div className="faq-contact-card">
              <div className="faq-contact-card__rings" aria-hidden="true" />
              <span className="faq-contact-card__icon" aria-hidden="true">
                <MessageCircleQuestionMark className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <p className="faq-contact-card__text">Still have questions?</p>
              <Link href="/contact" className="faq-contact-card__button">
                Contact Us
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <FAQAccordion items={items} />
        </div>
      </Container>
    </section>
  );
}
