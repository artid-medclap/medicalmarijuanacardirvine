import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, ClipboardCheck, PenLine, Shield } from "lucide-react";
import { authors } from "@/data/authors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const standards = [
  { icon: BookOpen, label: "Evidence-based education" },
  { icon: ClipboardCheck, label: "Fact-checked California rules" },
  { icon: PenLine, label: "Clear, patient-first writing" },
  { icon: Shield, label: "Not a substitute for medical advice" },
];

export function AuthorsHub() {
  return (
    <>
      <section className="hero-wash relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div
          className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-secondary/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
              Editorial team
            </p>
            <h1 className="mt-6 max-w-3xl text-balance capitalize text-4xl font-semibold tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-6xl">
              The authors who write our{" "}
              <span className="text-primary">patient education.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
              Licensed clinicians and pharmacists research, write, and review the guides on this site.
              Their pages explain who they are—and that educational content is never a diagnosis.
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div
              className="absolute -inset-3 rounded-[32px] bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-md"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_24px_60px_rgba(13,42,20,0.14)]">
              <Image
                src="/images/lfvuguyzerbtipderwhb.webp"
                alt="Medical author writing patient education at a desk with a laptop"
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
            {standards.map(({ icon: Icon, label }) => (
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
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {authors.map((author, index) => (
              <article
                key={author.slug}
                className={`overflow-hidden rounded-[28px] border border-border bg-white shadow-[var(--shadow-card)] ${
                  index === 1 ? "lg:translate-y-8" : ""
                }`}
              >
                <div className="relative h-80 bg-background">
                  <Image
                    src={author.image}
                    alt={author.imageAlt}
                    fill
                    priority={index === 0}
                    className="object-cover object-[center_20%]"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-text/55 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/80">
                      {author.role}
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">
                      {author.name}, {author.credentials}
                    </h2>
                  </div>
                </div>
                <div className="p-7 sm:p-8">
                  <p className="text-sm leading-7 text-text-muted">{author.summary}</p>
                  <Link
                    href={`/authors/${author.slug}`}
                    className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    Read full bio
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col items-center gap-4 rounded-[var(--radius-card)] border border-border bg-background px-6 py-10 text-center sm:mt-24 sm:px-10">
            <h2 className="text-2xl font-semibold text-text">Questions about an evaluation?</h2>
            <p className="max-w-xl text-sm leading-6 text-text-muted sm:text-base">
              Authors explain the process. Licensed physicians decide eligibility after a medical visit.
            </p>
            <Button href="/#apply">Start your application</Button>
          </div>
        </Container>
      </section>
    </>
  );
}