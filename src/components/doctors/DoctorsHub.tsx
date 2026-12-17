import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, Lock, Stethoscope, Video } from "lucide-react";
import { doctors } from "@/data/doctors";
import { DoctorsHubSections } from "@/components/doctors/DoctorsHubSections";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const trust = [
  { icon: BadgeCheck, label: "California-licensed MDs" },
  { icon: Video, label: "Private telehealth visits" },
  { icon: Lock, label: "HIPAA-aware evaluations" },
  { icon: Stethoscope, label: "Clinical review, not a sales call" },
];

export function DoctorsHub() {
  const lead = doctors[0];
  const second = doctors[1];

  if (!lead || !second) return null;

  return (
    <>
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            <p className="page-eyebrow">Licensed clinicians</p>
            <h1 className="page-hero__title">
              Meet the doctors behind your{" "}
              <span className="page-hero__title-accent">Irvine evaluation.</span>
            </h1>
            <p className="page-hero__lead hero-lead">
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

      <section className="page-section page-section--tight">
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

      <section className="page-body">
        <Container className="space-y-10 lg:space-y-16">
          <article className="page-card">
            <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <div className="relative min-h-[340px] bg-[var(--color-bg)] lg:min-h-[520px]">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 34vw, 90vw max-w-[520px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--color-primary)_35%,transparent)] via-transparent to-transparent lg:bg-gradient-to-r" />
                <p className="page-chip page-chip--primary absolute bottom-5 left-5">
                  {lead.yearsExperience} in medicine
                </p>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <p className="page-section-eyebrow">{lead.title}</p>
                <h2 className="page-h2 mt-2">
                  {lead.name}, {lead.credentials}
                </h2>
                <p className="page-prose mt-4">{lead.summary}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  <Meta label="NPI" value={lead.npi} />
                  <Meta label="CA license" value={lead.licenseNumber} />
                </dl>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={`/doctors/${lead.slug}`}>
                    View profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button href="/#apply" variant="secondary">
                    Book a consultation
                  </Button>
                </div>
              </div>
            </div>
          </article>

          <article className="page-card">
            <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div className="order-2 flex flex-col justify-center p-7 sm:p-10 lg:order-1 lg:p-12">
                <p className="page-section-eyebrow">{second.title}</p>
                <h2 className="page-h2 mt-2">
                  {second.name}, {second.credentials}
                </h2>
                <p className="page-prose mt-4">{second.summary}</p>
                <dl className="mt-6 grid grid-cols-2 gap-3">
                  <Meta label="NPI" value={second.npi} />
                  <Meta label="CA license" value={second.licenseNumber} />
                </dl>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button href={`/doctors/${second.slug}`}>
                    View profile
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                  <Button href="/#apply" variant="secondary">
                    Book a consultation
                  </Button>
                </div>
              </div>
              <div className="relative order-1 min-h-[340px] bg-[var(--color-bg)] lg:order-2 lg:min-h-[520px]">
                <Image
                  src={second.image}
                  alt={second.imageAlt}
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 44vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--color-accent)_25%,transparent)] via-transparent to-transparent lg:bg-gradient-to-l" />
                <p className="page-chip page-chip--primary absolute bottom-5 right-5">
                  {second.yearsExperience} in practice
                </p>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <DoctorsHubSections />

      <section className="page-body pt-0">
        <Container>
          <div className="page-inline-cta">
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
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div className="page-meta-tile">
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}