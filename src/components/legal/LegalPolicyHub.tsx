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
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { legalPages, policyHref } from "@/data/legal-pages";
import "./LegalPolicyHub.css";

const icons: Record<string, LucideIcon> = {
  "privacy-policy": EyeOff,
  "hipaa-compliance": ShieldCheck,
  "consent-for-telehealth": Video,
  "terms-of-use": FileText,
  "refund-policy": RefreshCcw,
  "accessibility-statement": Accessibility,
  "editorial-policy": PenLine,
  disclaimer: TriangleAlert,
};

export function LegalPolicyHub() {
  return (
    <div className="policy-page">
      <section className="policy-shell">
        <div className="policy-hero__wash" aria-hidden="true" />
        <Container className="policy-shell__inner">
          {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
          {/* <p className="policy-kicker">Legal, compliance &amp; editorial</p> */}
          <h1 className="policy-hero__title !capitalize">
            Policies you can{" "}
            <span className="policy-hero__title-accent">Understand.</span>
          </h1>
          <p className="policy-hero__lead hero-lead !mt-2">
            Privacy, healthcare, telehealth, payments, accessibility, editorial standards, and
            website terms - written in the same language we use across the rest of this site.
          </p>

          <div className="policy-grid !mt-6">
            {legalPages.map((page) => {
              const Icon = icons[page.slug] ?? FileText;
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
    </div>
  );
}
