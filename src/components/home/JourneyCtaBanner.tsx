import Image from "next/image";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import "./JourneyCtaBanner.css";

export function JourneyCtaBanner({ className = "" }: { className?: string }) {
  return (
    <aside className={`journey-cta ${className}`.trim()}>
      <div className="journey-cta__copy min-w-0">
        <h3 className="journey-cta__title">Ready to Start Your Journey?</h3>
        <p className="journey-cta__body">
          Join thousands of satisfied patients who have gotten their medical marijuana cards through
          our service.
        </p>
        <Link href="#apply" className="journey-cta__button">
          Schedule Consultation
          <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </Link>
      </div>

      <figure className="journey-cta__card-wrap">
        <div className="journey-cta__rings" aria-hidden="true" />
        <Image
          src="/images/Group (1).png"
          alt=""
          width={396}
          height={298}
          className="journey-cta__card-image"
          sizes="(max-width: 768px) 75vw, 17.5rem"
        />
      </figure>
    </aside>
  );
}