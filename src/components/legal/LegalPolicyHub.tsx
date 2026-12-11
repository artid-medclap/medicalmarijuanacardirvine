import Link from "next/link";
import {
  Accessibility,
  ArrowRight,
  EyeOff,
  FileText,
  PenLine,
  RefreshCcw,
  ShieldCheck,
  TriangleAlert,
  Video,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { legalPages, policyHref } from "@/data/legal-pages";

const icons = [
  EyeOff,
  ShieldCheck,
  Video,
  FileText,
  RefreshCcw,
  Accessibility,
  PenLine,
  TriangleAlert,
];

export function LegalPolicyHub() {
  return (
    <>
      <section className="hero-wash relative overflow-hidden pb-14 pt-14 sm:pb-20 sm:pt-20">
        <div
          className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative">
          <p className="inline-flex items-center rounded-full border border-primary/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary shadow-sm">
            Legal, compliance & editorial
          </p>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl sm:leading-[1.12] lg:text-6xl">
            Policies you can <span className="text-primary">understand.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-text-muted sm:text-lg sm:leading-8">
            Review our privacy, healthcare, telehealth, payment, accessibility, editorial,
            and website policies in one place.
          </p>
        </Container>
      </section>

      <section className="bg-surface pb-20 pt-10 sm:pb-28 sm:pt-14">
        <Container>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {legalPages.map((page, index) => {
              const Icon = icons[index];
              return (
                <Link
                  key={page.slug}
                  href={policyHref(page.slug)}
                  className="group rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-[var(--shadow-card)] transition duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-card-hover)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-[0.16em] text-secondary">
                    {page.eyebrow}
                  </p>
                  <h2 className="mt-2 text-xl font-semibold text-text">{page.title}</h2>
                  <p className="mt-3 min-h-20 text-sm leading-7 text-text-muted">
                    {page.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Read policy
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
