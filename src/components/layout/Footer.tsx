import Image from "next/image";
import Link from "next/link";
import {
  Accessibility,
  BadgeCheck,
  CircleHelp,
  Contact,
  DollarSign,
  EyeOff,
  FileText,
  HeartPulse,
  Info,
  Mail,
  MapPin,
  PenLine,
  Phone,
  RefreshCcw,
  Scale,
  ShieldCheck,
  Stethoscope,
  TriangleAlert,
  UserRoundPen,
  Video,
  Workflow,
} from "lucide-react";
import { footerNav, policyNav } from "@/data/navigation";
import { SITE, formatAddress } from "@/data/site";
import { Container } from "@/components/layout/Container";

export function Footer() {
  const exploreIcons = [
    Info,
    Workflow,
    UserRoundPen,
    BadgeCheck,
    DollarSign,
    Contact,
    // HeartPulse,
    Stethoscope,
    CircleHelp,
    Scale,
  ];
  const policyIcons = [EyeOff, ShieldCheck, Video, FileText, RefreshCcw, Accessibility, PenLine, TriangleAlert];

  return (
    <footer className="border-t border-secondary/25 bg-footer text-white">
      <Container className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1.15fr] lg:gap-8 lg:py-14">
        <div>
          <Image
            src="/images/footerlogo.webp"
            alt={`${SITE.name} logo`}
            width={522}
            height={251}
            className="h-auto w-full max-w-[280px] rounded-xl"
          />
          <p className="mt-5 max-w-[280px] text-sm leading-6 text-white/70">
            Convenient, patient-focused medical marijuana evaluations in Irvine and across California.
          </p>
          <Link
            href="/#apply"
            className="mt-5 inline-flex rounded-[var(--radius-button)] bg-secondary px-5 py-3 text-sm font-semibold text-primary shadow-[var(--shadow-button)] transition hover:-translate-y-1 hover:bg-secondary/90 hover:shadow-[0_18px_36px_rgba(0,0,0,0.28)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-heading"
          >
            Start Your Application
          </Link>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-footer-heading">
            Explore
          </h2>
          <ul className="mt-5 space-y-2.5">
            {footerNav.map((item, index) => {
              const Icon = exploreIcons[index];
              return (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-footer-link">
                    <Icon className="h-4 w-4 shrink-0 text-footer-link" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-footer-heading">
          Our Policies
          </h2>
          <ul className="mt-5 space-y-2.5">
            <li>
              <Link href="/policy" className="inline-flex items-center gap-2.5 text-sm font-semibold text-white/80 transition-colors hover:text-footer-link">
                <Scale className="h-4 w-4 shrink-0 text-footer-link" aria-hidden="true" />
                Legal Policy
              </Link>
            </li>
            {policyNav.map((item, index) => {
              const Icon = policyIcons[index];
              return (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex items-center gap-2.5 text-sm text-white/80 transition-colors hover:text-footer-link">
                    <Icon className="h-4 w-4 shrink-0 text-footer-link" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-footer-heading">
            Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm text-white/80">
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-footer-link">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              <a href={`tel:${SITE.phone}`} className="pt-1 transition-colors hover:text-footer-link">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-footer-link">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <a href={`mailto:${SITE.email}`} className="pt-1 text-wrap transition-colors hover:text-footer-link">
                {SITE.email}
              </a>
            </li>
            <li className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/10 text-footer-link">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="pt-1 text-wrap transition-colors hover:text-footer-link">{formatAddress()}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="mt-10 border-t border-white/10">
        <Container className="flex flex-col gap-4 py-6 text-xs leading-5 text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {SITE.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <Link href={SITE.legal.privacy} className="hover:text-footer-link">
              Privacy Policy
            </Link>
            <Link href={SITE.legal.terms} className="hover:text-footer-link">
              Terms of Use
            </Link>
            <Link href={SITE.legal.refund} className="hover:text-footer-link">
              Refund Policy
            </Link>
            <Link href={SITE.legal.disclaimer} className="hover:text-footer-link">
              Medical Disclaimer
            </Link>
          </div>
        </Container>
        <Container className="pb-8 text-xs leading-5 text-white/55">
          Content on this website is for educational purposes and is not a substitute
          for professional medical advice. Cannabis remains illegal under federal law.
          Physician recommendations apply under California law after an evaluation.
          Eligibility is never guaranteed. This website is a network of doctors and
          nurse practitioners, not a pharmacy or dispensary.
        </Container>
      </div>
    </footer>
  );
}
