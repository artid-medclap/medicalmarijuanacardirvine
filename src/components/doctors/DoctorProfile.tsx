import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Bone,
  Brain,
  Check,
  CircleHelp,
  Droplet,
  GraduationCap,
  Moon,
  Network,
  Quote,
  Ribbon,
  ScanLine,
  Shield,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { Doctor } from "@/data/doctors";
import { getOtherDoctors } from "@/data/doctors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { NpiRegistryBadge } from "@/components/doctors/NpiRegistryBadge";
import { FAQSection } from "@/components/home/FAQSection";
import "./DoctorProfile.css";

const visitSteps = [
  "Share your basic details and medical history through the online intake.",
  "Meet your clinician on a private video visit to discuss symptoms and prior care.",
  "If a recommendation is medically appropriate, receive next-step guidance for California access.",
];

const conditionIcons: Record<string, LucideIcon> = {
  "Chronic pain": Activity,
  "Anxiety disorders": Brain,
  PTSD: Shield,
  Arthritis: Bone,
  "Neurological discomfort": Network,
  "Cancer-related symptoms": Ribbon,
  Insomnia: Moon,
  Seizures: Zap,
  "Multiple sclerosis": ScanLine,
  "HIV/AIDS": ShieldCheck,
  "Severe nausea": Droplet,
};

export function DoctorProfile({ doctor }: { doctor: Doctor }) {
  const others = getOtherDoctors(doctor.slug);
  const imageOnRight = doctor.slug === "johnathan-miller";

  return (
    <div className="doctor-profile-page">
      <section className="page-hero page-hero--compact">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner">
          <div
            className={`page-hero__grid page-hero__grid--profile${imageOnRight ? " page-hero__grid--profile-flip" : ""}`}
          >
            <div className={imageOnRight ? "lg:order-2" : ""}>
              <div className="page-media doctor-profile-photo">
                <div className="page-media__glow" aria-hidden="true" />
                <div className="page-media__frame">
                  <Image
                    src={doctor.image}
                    alt={doctor.imageAlt}
                    width={480}
                    height={600}
                    priority
                    className="doctor-profile-photo__image object-cover object-top"
                  />
                </div>
                <div className="doctor-profile-photo__badges">
                  <NpiRegistryBadge doctorName={doctor.name} href={doctor.npiUrl} />
                </div>
              </div>
            </div>

            <div className={imageOnRight ? "lg:order-1" : ""}>
              <p className="page-section-eyebrow">{doctor.title}</p>
              <h1 className="page-profile__title">
                {doctor.name},{" "}
                <span className="page-hero__title-accent">{doctor.credentials}</span>
              </h1>
              <p className="page-prose page-prose--lg mt-4 font-medium text-[var(--color-ink)]">
                {doctor.specialty}
              </p>
              <p className="page-prose mt-4 max-w-xl">{doctor.summary}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                <li className="page-chip">{doctor.yearsExperience}</li>
                <li className="page-chip">Licensed in {doctor.licenseState}</li>
                {doctor.languages.map((language) => (
                  <li key={language} className="page-chip">
                    {language}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="/#apply">Book with {doctor.shortName}</Button>
                <Button href={doctor.npiUrl} variant="secondary">
                  Verify Physician Profile
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section doctor-profile-section doctor-profile-section--background">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
          <div>
            <div className="doctor-profile-section__heading">
              <h2 className="page-h2">How {doctor.shortName} works with patients</h2>
            </div>
            <p className="page-prose mt-4">{doctor.approach}</p>
            <p className="page-prose mt-4">{doctor.visitNote}</p>

            <blockquote className="page-quote">
              <Quote className="h-6 w-6 text-[color-mix(in_srgb,var(--color-primary)_50%,transparent)]" aria-hidden="true" />
              <p>{doctor.quote}</p>
              <footer>{doctor.name}</footer>
            </blockquote>

            <h3 className="page-h3 mt-12">What a visit looks like</h3>
            <ol className="mt-5 space-y-4">
              {visitSteps.map((step, index) => (
                <li key={step} className="doctor-profile__step">
                  <span className="doctor-profile__step-number">
                    {index + 1}
                  </span>
                  <p className="page-prose pt-1.5 text-[length:var(--text-body-sm-size)]">{step}</p>
                </li>
              ))}
            </ol>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="page-aside-card">
              <h2 className="page-h3">Verifiable credentials</h2>
              <dl className="mt-5 space-y-4">
                {doctor.credentialsList.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="page-section-eyebrow text-[0.6875rem]">{item.label}</dt>
                    <dd className="text-right text-sm font-semibold text-[var(--color-ink)]">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="page-text-link"
                        >
                          {item.value}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="page-aside-card shadow-none">
              <h2 className="page-h3 flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-[var(--color-primary)]" aria-hidden="true" />
                Education
              </h2>
              <ul className="mt-5 space-y-4">
                {doctor.education.map((item) => (
                  <li key={item.school} className="border-l-2 border-[color-mix(in_srgb,var(--color-primary)_30%,transparent)] pl-4">
                    <p className="font-semibold text-[var(--color-ink)]">{item.school}</p>
                    <p className="page-prose mt-1 text-[length:var(--text-body-sm-size)]">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <section className="page-section page-section--band doctor-profile-section doctor-profile-section--soft">
        <Container>
          <div className="doctor-conditions-panel">
            <div className="doctor-conditions-panel__header">
              <div className="doctor-profile-section__heading">
                {/* <p className="doctor-conditions-panel__eyebrow">Clinical review</p> */}
                <h2 className="page-h2">Conditions commonly reviewed</h2>
              </div>
              <p className="page-prose max-w-2xl">
                Qualifying circumstances vary. {doctor.shortName} decides after reviewing your history.
                A listed condition does not guarantee approval.
              </p>
            </div>

            <ul className="doctor-conditions-panel__conditions" role="list">
              {doctor.conditions.map((condition) => {
                const Icon = conditionIcons[condition] ?? Activity;
                return (
                  <li key={condition} className="doctor-condition">
                    <span className="doctor-condition__icon" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="doctor-condition__name">{condition}</span>
                  </li>
                );
              })}
              <li className="doctor-condition doctor-condition--other">
                <span className="doctor-condition__icon" aria-hidden="true">
                  <CircleHelp className="h-5 w-5" strokeWidth={1.9} />
                </span>
                <span className="doctor-condition__name">Other physician-determined cases</span>
              </li>
            </ul>

            <ul className="doctor-conditions-panel__highlights" role="list">
              {doctor.highlights.map((item) => (
                <li key={item} className="doctor-condition-highlight">
                  <span className="doctor-condition-highlight__icon">
                    <Check className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="page-section doctor-profile-section doctor-profile-section--background">
        <Container>
          <header className="doctor-profile-next-heading">
            <h2 className="page-h2">Meet another licensed clinician</h2>
          </header>

          <div className="doctor-profile-next-list">
            {others.map((other) => (
              <article key={other.slug} className="doctor-profile-next-card">
                <div className="doctor-profile-next-card__photo">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 767px) 100vw, 320px"
                  />
                </div>
                <div className="doctor-profile-next-card__content">
                  <div>
                    <p className="page-section-eyebrow text-[0.6875rem]">Also on the team</p>
                    <h3 className="page-h3 mt-2">
                      {other.name}, {other.credentials}
                    </h3>
                    <p className="page-prose mt-3 text-[length:var(--text-body-sm-size)]">
                      {other.summary}
                    </p>
                  </div>

                  <div className="doctor-profile-next-card__links">
                    <Link href={`/doctors/${other.slug}`} className="page-text-link">
                      View full profile
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href="/doctors" className="page-text-link">
                      All doctors
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="doctor-profile-next-card__cta">
                    <div>
                      <h3>Need a clinical evaluation?</h3>
                      <p>
                        Our licensed physicians review each case through a private telehealth visit.
                      </p>
                    </div>
                    <Button href="/#apply">Get your card</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FAQSection id="doctor-faq" />
    </div>
  );
}