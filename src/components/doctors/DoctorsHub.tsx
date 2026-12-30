import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Lock, Stethoscope, Video } from "lucide-react";
import { doctors } from "@/data/doctors";
import { DoctorsHubSections } from "@/components/doctors/DoctorsHubSections";
import { FAQSection } from "@/components/home/FAQSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import "./DoctorsHub.css";

const trust = [
  { icon: BadgeCheck, label: "California-licensed MDs" },
  { icon: Video, label: "Private telehealth visits" },
  { icon: Lock, label: "HIPAA-aware evaluations" },
  { icon: Stethoscope, label: "Clinical review, not a sales call" },
];

export function DoctorsHub() {
  return (
    <div className="doctors-page">
      <section className="page-hero hero-doctor">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            {/* <p className="page-eyebrow">Licensed clinicians</p> */}
            <h1 className="page-hero__title hero-doctor__title">
              <span className="page-hero__title-accent">
                Meet the Doctors Behind
              </span>
              <span className="page-hero__title-accent" style={{ display: "block" }}>
                Your Irvine Evaluation
              </span>
            </h1>
            <p className="page-hero__lead hero-lead hero-doctor__lead">
              Two California-licensed physicians review medical history, discuss symptoms, and decide
              whether a recommendation is appropriate. Eligibility is never guaranteed.
            </p>
          </div>
          <div className="page-media">
            <div className="page-media__glow" aria-hidden="true" />
            <div className="page-media__frame">
              <Image
                src="/images/kvwzwetkrprpcgrz312b.webp"
                alt="Licensed clinician speaking with a patient during a medical consultation"
                width={1200}
                height={800}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--tight py-12 sm:py-16 lg:py-20">
        <Container>
          <ul className="page-trust">
            {trust.map(({ icon: Icon, label }) => (
              <li key={label} className="page-trust__item">
                <span className="page-trust__icon">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="page-trust__label">{label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-body py-12 sm:py-16 lg:py-20">
        <Container>
          <header className="doctors-hub-meet text-center mx-auto">
            {/* <p className="page-section-eyebrow text-center">Our Doctors</p> */}
            <h2 className="page-h2">Our Doctors</h2>
            <p className="hero-lead mt-3 max-w-xl mx-auto text-center">
              Two licensed physicians. One evaluation standard.
            </p>
          </header>
          <ul className="doctors-hub-list" role="list">
            {doctors.map((doctor, index) => (
              <li key={doctor.slug}>
                <article
                  className={`doctors-hub-spotlight${index % 2 ? " doctors-hub-spotlight--flip" : ""}`}
                >
                  <div className="doctors-hub-spotlight__photo">
                    <Image
                      src={doctor.image}
                      alt={doctor.imageAlt}
                      fill
                      priority={index === 0}
                      className="object-cover object-top"
                      sizes="(max-width: 900px) 72vw, 280px"
                    />
                  </div>
                  <div className="doctors-hub-spotlight__body">
                    <h3 className="doctors-hub-spotlight__name">
                      {doctor.name}, {doctor.credentials}
                    </h3>
                    <p className="doctors-hub-spotlight__specialty">{doctor.specialty}</p>
                    <p className="doctors-hub-spotlight__summary">{doctor.summary}</p>
                    <ul className="doctors-hub-spotlight__chips" role="list">
                      <li className="page-chip page-chip--primary">{doctor.yearsExperience}</li>
                      <li className="page-chip">CA {doctor.licenseNumber}</li>
                      <li className="page-chip">NPI {doctor.npi}</li>
                      {doctor.languages.map((language) => (
                        <li key={language} className="page-chip">
                          {language}
                        </li>
                      ))}
                    </ul>
                    <div className="doctors-hub-spotlight__actions">
                      <Button href={`/doctors/${doctor.slug}`}>
                        View profile
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Button>
                      <Button href="/#apply" variant="secondary">
                        Book
                      </Button>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <DoctorsHubSections />

      <section className="page-body pt-0 py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="page-inline-cta text-center">
            <h2 className="page-h2">Ready to meet a licensed clinician?</h2>
            <p className="page-prose max-w-xl">
              Start online in a few minutes. A California-licensed professional reviews your case
              and explains whether a recommendation may be appropriate.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/#apply">Start your application</Button>
              <Link href="/contact" className="page-text-link">
                Questions first? Contact us
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      <FAQSection id="doctors-faq" />
    </div>
  );
}