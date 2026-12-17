import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { MoneyBackGuaranteeBanner } from "@/components/home/MoneyBackGuaranteeBanner";

export function AboutMmjIrvineSection() {
  return (
    <section id="about-irvine" className="about-irvine-section bg-[var(--color-bg)] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="about-irvine-layout">
          <div className="about-irvine-layout__copy min-w-0">
            <span className="conditions-accent-bar" aria-hidden="true" />
            <h2 className="mt-4 text-balance text-[var(--color-heading)]">
              About Medical Marijuana Cards in Irvine
            </h2>
            <p className="hero-lead mt-4 max-w-xl">
              A physician&apos;s recommendation may support lawful medical cannabis use in
              California after an individualized evaluation. Irvine patients can complete intake
              online, meet with a licensed clinician by telehealth, and understand next steps
              before visiting a dispensary.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[0.9375rem]">
              This service focuses on medical evaluations—not retail sales. Eligibility, timing, and
              documentation depend on your health history and current California rules. A
              recommendation is not the same as a county-issued medical marijuana identification
              card (MMIC).
            </p>
            <Link href="#apply" className="about-irvine-ghost-cta mt-8">
              Book Your Consultation
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <figure className="about-irvine-map-figure">
            <Image
              src="/images/irvine-about-map.png"
              alt="Stylized map highlighting Irvine, California"
              width={566}
              height={377}
              className="about-irvine-map-image"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
            <figcaption className="about-irvine-map-tag">
              <span className="about-irvine-map-tag__city">Irvine</span>
              <span className="about-irvine-map-tag__state">California</span>
            </figcaption>
          </figure>
        </div>

        <MoneyBackGuaranteeBanner className="mt-10 lg:mt-12" />
      </Container>
    </section>
  );
}