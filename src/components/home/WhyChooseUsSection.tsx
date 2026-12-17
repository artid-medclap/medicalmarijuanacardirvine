import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { BadgeCheck, Clock3, Lock, Video } from "lucide-react";
import { Container } from "@/components/layout/Container";

const features: { title: string; description: string; icon: LucideIcon }[] = [
  {
    title: "Licensed California Professionals",
    description: "Consult with experienced, state-certified doctors you can trust.",
    icon: BadgeCheck,
  },
  {
    title: "Fully Compliant & Insured",
    description:
      "We follow all California rules and give care that is safe, reliable, and keeps your information private.",
    icon: Lock,
  },
  {
    title: "Fast Same-Day Approval",
    description: "Consult with experienced, state-certified doctors you can trust.",
    icon: Clock3,
  },
  {
    title: "100% Online & Hassle-Free",
    description:
      "No office visits - complete the entire process from the comfort of your home.",
    icon: Video,
  },
];

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="why-choose-section bg-[var(--color-bg)] py-12 sm:py-16 lg:py-20">
      <Container>
        <header className="why-choose-section__header mx-auto max-w-3xl text-center">
          <span className="conditions-accent-bar mx-auto" aria-hidden="true" />
          <h2 className="mt-4 text-balance text-[var(--color-heading)]">
            Why Choose Us for Your Irvine Medical Cannabis Card?
          </h2>
        </header>

        <div className="why-choose-layout mt-10 lg:mt-12">
          <div className="why-choose-layout__media min-w-0">
            <div className="why-choose-media relative overflow-hidden rounded-[1.25rem]">
              <Image
                src="/images/why-choose-home-office.png"
                alt="Patient at home on a laptop for an online medical evaluation"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>

          <ul className="why-choose-features" role="list">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <li key={feature.title}>
                  <article className="why-choose-feature">
                    <span className="why-choose-feature__icon" aria-hidden="true">
                      <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
                    </span>
                    <h3 className="why-choose-feature__title">{feature.title}</h3>
                    <p className="why-choose-feature__body">{feature.description}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}