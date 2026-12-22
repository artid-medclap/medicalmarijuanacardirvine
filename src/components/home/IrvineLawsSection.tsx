import { Scale } from "lucide-react";
import { irvineLawTopics } from "@/data/irvine-laws";
import { Container } from "@/components/layout/Container";
import { JourneyCtaBanner } from "@/components/home/JourneyCtaBanner";
import "./IrvineLawsSection.css";

export function IrvineLawsSection() {
  return (
    <section id="laws" className="irvine-laws-section py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="irvine-laws-layout">
          <div className="irvine-laws-layout__intro min-w-0">
            <span className="irvine-laws__icon" aria-hidden="true">
              <Scale className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <h2 className="irvine-laws__title text-[var(--color-heading)]">
              Medical Marijuana Card Laws
              <br />
              in Irvine, CA
            </h2>
          </div>

          <div className="irvine-laws-layout__content min-w-0">
            {irvineLawTopics.map((topic, index) => (
              <article
                key={topic.id}
                className={`irvine-laws-block${index > 0 ? " irvine-laws-block--divider" : ""}`}
              >
                <h3 className="irvine-laws-block__title">{topic.title}</h3>
                <p className="irvine-laws-block__body">{topic.body}</p>
                {topic.bullets.length > 0 ? (
                  <ul className="irvine-laws-block__list" role="list">
                    {topic.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
        </div>

        <JourneyCtaBanner className="mt-5 lg:mt-14" />
      </Container>
    </section>
  );
}