"use client";

import { useId, useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/data/faqs";
import "./FAQAccordion.css";

export function FAQAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="faq-accordion min-w-0">
      {items.map((item, index) => {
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
  );
}
