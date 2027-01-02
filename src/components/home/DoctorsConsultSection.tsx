import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BadgeCheck, FileText, Lock, Stethoscope } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import "./DoctorsConsultSection.css";

const highlights: { title: string; icon: LucideIcon }[] = [
  { title: "Board-Certified Professionals", icon: BadgeCheck },
  { title: "Experts in Cannabis Medicine", icon: Stethoscope },
  { title: "Private & Confidential Consultations", icon: Lock },
  { title: "Personalized Treatment Plans", icon: FileText },
];

export function  DoctorsConsultSection() {
  return (
    <section id="doctors" className="doctors-consult-section !py-12 !sm:py-16 !lg:py-20">
      <Container>
        <div className="doctors-consult-panel">
          <div className="doctors-consult-panel__rings" aria-hidden="true" />

          <div className="doctors-consult-panel__grid">
            <div className="doctors-consult-panel__copy min-w-0">
              {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
              <h2 className="mt-4 text-balance text-[var(--color-heading)]">
                Consult with Licensed Medical Marijuana Doctors in Irvine
              </h2>
              <p className="hero-lead mt-4 max-w-lg">
                Get expert guidance from licensed California physicians specializing in
                cannabis-based treatments. Our doctors provide professional evaluations,
                confidential care, and tailored recommendations, all from the comfort of your
                home.
              </p>
              <Link href="#apply" className="conditions-cta__button mt-8">
                Book Your Consultation
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <div className="doctors-consult-panel__visual min-w-0">
              <div className="doctors-consult-media relative overflow-hidden rounded-[1rem] border border-white/60 shadow-[0_12px_36px_rgba(31,73,56,0.1)]">
                <Image
                  src="/images/telehealth-840.webp"
                  alt="Patient on a video call with a licensed physician"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>

              <ul className="doctors-consult-features" role="list">
                {highlights.map(({ title, icon: Icon }) => (
                  <li key={title}>
                    <article className="doctors-consult-feature">
                      <span className="doctors-consult-feature__icon" aria-hidden="true">
                        <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
                      </span>
                      <h3 className="doctors-consult-feature__title">{title}</h3>
                    </article>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}