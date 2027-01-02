"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { benefitCards } from "@/data/benefits";
import { Container } from "@/components/layout/Container";
import "./BenefitsSection.css";

/** Only one benefit card open across the whole section (any row). */
const DEFAULT_OPEN_ID = "home-cultivation";
const BENEFIT_ROWS = [benefitCards.slice(0, 3), benefitCards.slice(3, 6)];

export function BenefitsSection() {
  const [openId, setOpenId] = useState<string | null>(DEFAULT_OPEN_ID);

  function toggle(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section id="benefits" className="benefits-section py-12 sm:py-16 lg:py-20">
      <Container>
        <header className="max-w-3xl !mx-auto !text-center">
          {/* <span className="mb-4 block h-1 w-10 rounded-full bg-[var(--color-accent)]" aria-hidden="true" /> */}
          <h2 className="text-balance">
            Benefits of Getting Your Medical Marijuana Card in Irvine, CA
          </h2>
          <p className="hero-lead mt-4 max-w-2xl !mx-auto !text-center">
            Unlock exclusive legal, medical, and lifestyle advantages with your official CA MMJ
            card.
          </p>
        </header>

        <div className="benefits-board !mt-6 !lg:mt-6">
          {BENEFIT_ROWS.map((row, rowIndex) => (
            <ul key={rowIndex} className="benefits-board__row">
              {row.map((card) => {
                const isOpen = openId === card.id;
                const detailId = `benefit-detail-${card.id}`;
                const triggerId = `benefit-trigger-${card.id}`;

                return (
                  <li key={card.id}>
                    <article
                      className={`benefit-tile${isOpen ? " is-open" : ""}`}
                      onClick={() => toggle(card.id)}
                    >
                      <div className="benefit-tile__copy">
                        <h3 className="benefit-tile__title">
                          <button
                            id={triggerId}
                            type="button"
                            className="benefit-tile__trigger"
                            aria-expanded={isOpen}
                            aria-controls={detailId}
                            onClick={(event) => {
                              event.stopPropagation();
                              toggle(card.id);
                            }}
                          >
                            <span className="benefit-tile__label">{card.title}</span>
                          </button>
                        </h3>

                        <div
                          id={detailId}
                          role="region"
                          aria-labelledby={triggerId}
                          aria-hidden={!isOpen}
                          className="benefit-tile__detail"
                        >
                          <p className="benefit-tile__description">{card.description}</p>
                        </div>
                      </div>

                      <span className="benefit-tile__fab" aria-hidden="true">
                        <ArrowRight className="benefit-tile__arrow h-4 w-4" strokeWidth={2} />
                      </span>

                      <div className="benefit-tile__media">
                        <Image
                          src={card.image}
                          alt={card.imageAlt}
                          fill
                          className="object-cover object-center"
                          sizes="(max-width: 1024px) 90vw, 28vw"
                        />
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </Container>
    </section>
  );
}
