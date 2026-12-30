"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";
import { authors } from "@/data/authors";
import { doctors } from "@/data/doctors";
import { SITE } from "@/data/site";
import { Container } from "@/components/layout/Container";

export type Crumb = {
  label: string;
  href: string;
};

const SEGMENT_LABELS: Record<string, string> = {
  about: "About Us",
  contact: "Contact Us",
  faq: "FAQ",
  doctors: "Our Doctors",
  authors: "Authors",
  policy: "Policy",
  "legal-policy": "Policy",
  "privacy-policy": "Privacy Policy",
  "hipaa-compliance": "HIPAA Compliance",
  "consent-for-telehealth": "Consent for Telehealth",
  "terms-of-use": "Terms of Use",
  "refund-policy": "Refund Policy",
  "accessibility-statement": "Accessibility Statement",
  "editorial-policy": "Editorial Policy",
  disclaimer: "Disclaimer",
};

function labelForSegment(segment: string) {
  if (SEGMENT_LABELS[segment]) return SEGMENT_LABELS[segment];
  const doctor = doctors.find((item) => item.slug === segment);
  if (doctor) return doctor.name;
  const author = authors.find((item) => item.slug === segment);
  if (author) return author.name;
  return segment
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function crumbsFromPathname(pathname: string): Crumb[] {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: Crumb[] = [{ label: "Home", href: "/" }];
  let href = "";

  for (const segment of segments) {
    href += `/${segment}`;
    crumbs.push({ label: labelForSegment(segment), href });
  }

  return crumbs;
}

export function Breadcrumbs() {
  const pathname = usePathname();
  if (!pathname || pathname === "/") return null;

  const crumbs = crumbsFromPathname(pathname);
  if (crumbs.length < 2) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.label,
      item: `${SITE.url}${crumb.href === "/" ? "/" : crumb.href}`,
    })),
  };

  return (
    <div className="border-b border-[var(--color-border)] bg-[var(--color-bg)]">
      <Container>
        <nav aria-label="Breadcrumb" className="py-3.5">
          <ol className="flex flex-wrap items-center justify-center gap-1.5 text-sm">
            {crumbs.map((crumb, index) => {
              const last = index === crumbs.length - 1;
              return (
                <li key={crumb.href} className="flex items-center gap-1.5">
                  {index > 0 ? (
                    <ChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[var(--color-primary)]/70"
                      aria-hidden="true"
                    />
                  ) : null}
                  {last ? (
                    <span
                      className="rounded-full bg-[var(--color-accent-soft)] px-2.5 py-0.5 font-semibold text-[var(--color-primary)]"
                      aria-current="page"
                    >
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      href={crumb.href}
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--color-ink)] transition-colors hover:text-[var(--color-primary)]"
                    >
                      {index === 0 ? (
                        <Home className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
                      ) : null}
                      {crumb.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      </Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </div>
  );
}
