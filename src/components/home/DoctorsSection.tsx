import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { doctors } from "@/data/doctors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function DoctorsSection() {
  return (
    <section id="doctors" className="bg-surface py-16 sm:py-24">
      <Container>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
              Licensed clinicians
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              Consult with Licensed{" "}
              <span className="text-primary">Medical Professionals in Irvine</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-text-muted">
              Connect with California-licensed physicians who review your medical history and
              discuss whether a recommendation may be appropriate. Eligibility is determined only
              after a medical evaluation.
            </p>
          </div>
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
          >
            Meet the team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {doctors.map((doctor) => (
            <Link
              key={doctor.slug}
              href={`/doctors/${doctor.slug}`}
              className="group overflow-hidden rounded-[var(--radius-card)] border border-border bg-white shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[var(--shadow-card-hover)]"
            >
              <div className="relative h-72 overflow-hidden bg-background">
                <Image
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  fill
                  className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(min-width: 768px) 45vw, 100vw"
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                  {doctor.title}
                </p>
                <h3 className="mt-1 text-xl font-semibold text-text">
                  {doctor.name}, {doctor.credentials}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-text-muted">{doctor.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View profile
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href="/#apply">Book Your Consultation</Button>
        </div>
      </Container>
    </section>
  );
}