import Image from "next/image";
import { ArrowRight, Check, Info, Scale, ShieldCheck, UsersRound } from "lucide-react";
import Link from "next/link";
import { irvineLawTopics } from "@/data/irvine-laws";
import { Container } from "@/components/layout/Container";
import "./IrvineLawsSection.css";

export function IrvineLawsSection() {
  return (
    <section id="laws" className="irvine-laws-section py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="irvine-laws-layout">
          <div className="irvine-laws-layout__intro min-w-0">
            {/* <span className="irvine-laws__icon" aria-hidden="true">
              <Scale className="h-6 w-6" strokeWidth={1.75} />
            </span> */}
            <h2 className="irvine-laws__title">
              <span>Medical Marijuana</span>
              <span className="irvine-laws__title-emphasis">Card Laws</span>
              <span>in Irvine, CA</span>
            </h2>
            <p className="irvine-laws__lead">
              Know the local and state laws for medical marijuana in California.
            </p>
            <div className="irvine-laws__image">
              <Image
                src="/images/is-marijuana-legal-in-oklahoma.webp"
                alt="Gavel, scales of justice, and a cannabis plant"
                fill
                className="irvine-laws__photo object-cover"
                sizes="(max-width: 899px) 100vw, 32vw"
              />
            </div>
          </div>

          <div className="irvine-laws-layout__content min-w-0">
            {irvineLawTopics.map((topic) => (
              <article
                key={topic.id}
                className="irvine-laws-block"
              >
                <span className="irvine-laws-block__icon" aria-hidden="true">
                  {topic.id === "prop-215" ? (
                    <ShieldCheck className="h-7 w-7" strokeWidth={1.8} />
                  ) : (
                    <UsersRound className="h-7 w-7" strokeWidth={1.8} />
                  )}
                </span>
                <div className="irvine-laws-block__content">
                  <h3 className="irvine-laws-block__title">{topic.title}</h3>
                  <p className="irvine-laws-block__body">{topic.body}</p>
                  {topic.bullets.length > 0 ? (
                    <ul className="irvine-laws-block__list" role="list">
                      {topic.bullets.map((item) => (
                        <li key={item}>
                          <Check className="irvine-laws-block__check" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </article>
            ))}

            <aside className="irvine-laws__notice">
              <span className="irvine-laws__notice-icon" aria-hidden="true">
                <Info className="h-5 w-5" strokeWidth={2.25} />
              </span>
              <div>
                <h3 className="irvine-laws__notice-title">Stay Informed</h3>
                <p className="irvine-laws__notice-body">
                  Understanding California&apos;s medical marijuana laws helps you use your card
                  safely and legally.
                </p>
              </div>
            </aside>
          </div>
        </div>
        <div className="irvine-laws__cta-wrap">
          <Link href="#apply" className="irvine-laws__cta">
            Schedule Consultation
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}