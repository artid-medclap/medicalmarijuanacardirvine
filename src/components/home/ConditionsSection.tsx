import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { qualifyingConditionsGrid } from "@/data/conditions";
import { qualifyingConditionIconMap } from "@/components/home/conditionIcons";
import { Container } from "@/components/layout/Container";
import "./ConditionsSection.css";

export function ConditionsSection() {
  return (
    <section id="conditions" className="conditions-section py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="conditions-layout">
          <div className="conditions-layout__content min-w-0">
            <span className="conditions-accent-bar" aria-hidden="true" />

            <h2 className="mt-4 text-balance text-[var(--color-heading)]">
              Irvine Qualifying Medical Conditions
            </h2>
            <p className="hero-lead mt-3 max-w-xl">
              California recognizes a wide range of medical conditions for medical marijuana
              treatment.
            </p>

            <ul className="conditions-matrix" role="list">
              {qualifyingConditionsGrid.map(({ name, icon }) => {
                const Icon = qualifyingConditionIconMap[icon];
                return (
                  <li key={name}>
                    <span className="conditions-matrix__cell">
                      <span className="conditions-matrix__icon" aria-hidden="true">
                        <Icon className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.75} />
                      </span>
                      {name}
                    </span>
                  </li>
                );
              })}
            </ul>

            <p className="conditions-footnote mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Don&apos;t see your condition? We evaluate each case individually.
            </p>

            <Link href="#apply" className="conditions-cta__button mt-6">
              Check If You Qualify
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="conditions-layout__media min-w-0">
            <div className="conditions-media-frame relative overflow-hidden rounded-[1.25rem] border border-border bg-[var(--color-form-field-bg)] shadow-[0_16px_40px_rgba(31,73,56,0.08)]">
              <Image
                src="/images/qualifying-conditions.webp"
                alt="Healthcare professional reviewing forms with a patient during a consultation"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 45vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}