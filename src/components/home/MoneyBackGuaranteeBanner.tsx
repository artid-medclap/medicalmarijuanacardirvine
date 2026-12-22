import { ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import "./MoneyBackGuaranteeBanner.css";

export function MoneyBackGuaranteeBanner({ className = "" }: { className?: string }) {
  return (
    <aside className={`guarantee-banner ${className}`.trim()}>
      <span className="guarantee-banner__icon" aria-hidden="true">
        <ShieldCheck className="h-6 w-6 text-[var(--color-heading)]" strokeWidth={1.75} />
      </span>
      <div className="guarantee-banner__copy min-w-0">
        <h3 className="guarantee-banner__title">100% Money Back Guarantee</h3>
        <p className="guarantee-banner__body">
          A full refund is available if you are found ineligible after your evaluation, subject to
          our published refund policy terms.
        </p>
      </div>
      <Link href="#apply" className="conditions-cta__button guarantee-banner__cta shrink-0">
        Book Your Consultation
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      </Link>
    </aside>
  );
}