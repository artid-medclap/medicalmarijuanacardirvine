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
      <section className="policy-hero">
        <div className="policy-hero__wash" aria-hidden="true" />
        <Container className="policy-hero__inner">
          <p className="policy-eyebrow">Legal, compliance & editorial</p>
          <h1 className="policy-hero__title">
            Policies you can <span className="policy-hero__title-accent">understand.</span>
          </h1>
          <p className="policy-hero__lead hero-lead">
            Review our privacy, healthcare, telehealth, payment, accessibility, editorial, and
            website policies in one place.
          </p>
        </Container>
      </section>

      <section className="policy-body">
        <Container>
          <div className="policy-grid">
            {legalPages.map((page, index) => {
              const Icon = icons[index];
              return (
                <Link key={page.slug} href={policyHref(page.slug)} className="policy-card">
                  <span className="policy-card__icon">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="policy-card__eyebrow">{page.eyebrow}</p>
                  <h2 className="policy-card__title">{page.title}</h2>
                  <p className="policy-card__summary">{page.summary}</p>
                  <span className="policy-card__cta">
                    Read policy
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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