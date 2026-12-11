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
      <section className="hero-wash relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
              Licensed clinicians
            </p>
            <h1 className="mt-6 max-w-3xl text-balance capitalize text-4xl font-semibold tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-6xl">
              Meet the doctors behind your{" "}
              <span className="text-primary">Irvine evaluation.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
              Two California-licensed physicians review medical history, discuss symptoms, and decide
              whether a recommendation is appropriate. Eligibility is never guaranteed.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-md"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_60px_rgba(13,42,20,0.14)]">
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

      <section className="bg-background pb-6 pt-2 sm:pb-10">
        <Container>
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {trust.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-border bg-white px-4 py-3.5 shadow-sm"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold leading-snug text-text">{label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface pb-20 sm:pb-28">
        <Container className="space-y-10 lg:space-y-16">
          <article className="overflow-hidden rounded-[28px] border border-border bg-white shadow-[var(--shadow-card)]">
            <div className="grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
              <div className="relative min-h-[340px] bg-background lg:min-h-[520px]">
                <Image
                  src={lead.image}
                  alt={lead.imageAlt}
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 34vw, 90vw max-w-[520px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/35 via-transparent to-transparent lg:bg-gradient-to-r" />
                <p className="absolute bottom-5 left-5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-sm">
                  {lead.yearsExperience} in medicine
                </p>
              </div>
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                  {lead.title}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                  {lead.name}, {lead.credentials}
                </h2>
                <p className="mt-4 text-base leading-7 text-text-muted">{lead.summary}</p>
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

          <article className="overflow-hidden rounded-[28px] border border-border bg-gradient-to-br from-background via-white to-white shadow-[var(--shadow-card)]">
            <div className="grid lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
              <div className="order-2 flex flex-col justify-center p-7 sm:p-10 lg:order-1 lg:p-12">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                  {second.title}
                </p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
                  {second.name}, {second.credentials}
                </h2>
                <p className="mt-4 text-base leading-7 text-text-muted">{second.summary}</p>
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
              <div className="relative order-1 min-h-[340px] bg-background lg:order-2 lg:min-h-[520px]">
                <Image
                  src={second.image}
                  alt={second.imageAlt}
                  fill
                  className="object-cover object-top"
                  sizes="(min-width: 1024px) 44vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/25 via-transparent to-transparent lg:bg-gradient-to-l" />
                <p className="absolute bottom-5 right-5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-primary shadow-sm">
                  {second.yearsExperience} in practice
                </p>
              </div>
            </div>
          </article>
        </Container>
      </section>

      <DoctorsHubSections />

      <section className="bg-surface pb-20 pt-4 sm:pb-28">
        <Container>
          <div className="flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-border bg-background px-6 py-10 text-center sm:px-10">
            <h2 className="text-2xl font-semibold text-text">Ready to meet a licensed clinician?</h2>
            <p className="max-w-xl text-sm leading-6 text-text-muted sm:text-base">
              Start online in a few minutes. A California-licensed professional reviews your case
              and explains whether a recommendation may be appropriate.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button href="/#apply">Start your application</Button>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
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
    <div className="rounded-2xl border border-border bg-background px-4 py-3">
      <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-text-muted">
        {label}
      </dt>
      <dd className="mt-1 font-semibold text-text">{value}</dd>
    </div>
  );
}