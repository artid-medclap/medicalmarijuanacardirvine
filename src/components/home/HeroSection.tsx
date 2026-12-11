import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Clock3, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

const highlights = [
  {
    icon: BadgeCheck,
    label: "Licensed",
    description: "California-licensed medical professionals",
  },
  {
    icon: Clock3,
    label: "Online",
    description: "Convenient online evaluations",
  },
  {
    icon: ShieldCheck,
    label: "Refund",
    description: "Refund if you are found ineligible",
  },
];

function HighlightBadge({
  Icon,
  label,
  description,
}: {
  Icon: LucideIcon;
  label: string;
  description: string;
}) {
  return (
    <div
      className="flex h-full min-w-0 items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3 py-3 shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:bg-white/15 hover:shadow-[0_18px_40px_rgba(0,0,0,0.2)] sm:gap-3 sm:px-4 sm:py-3.5"
      aria-label={description}
    >
      <span
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary"
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" strokeWidth={2} />
      </span>
      <span className="text-sm font-semibold leading-snug text-white">{label}</span>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="apply" className="relative isolate overflow-hidden bg-primary">
      <div className="pointer-events-none absolute inset-0 -z-20">
        <Image
          src="/images/telehealth-consultation.jpg"
          alt="Patient speaking with a healthcare professional during a video consultation"
          fill
          className="object-cover object-center opacity-45"
          sizes="100vw"
          priority       
          quality={100}
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/95 to-primary/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(182,240,74,0.18),transparent_38%)]" />
      </div>

      <Container className="relative py-16 sm:py-20 xl:py-28">
        <div className="max-w-4xl">
          {/* <p className="inline-flex rounded-full border border-secondary/20 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-secondary shadow-sm">
            Irvine, California
          </p> */}
          <h1 className="hero-heading mt-5 max-w-4xl text-balance text-4xl font-semibold tracking-tight text-secondary sm:text-5xl sm:leading-[1.12] lg:text-6xl">
            Get Your <span className="text-secondary">Medical Marijuana Card</span> in
            Irvine
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg sm:leading-8">
            Connect with licensed California medical professionals through a
            convenient online evaluation process. Get personalized guidance and
            discover whether you qualify for a medical marijuana recommendation.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="#apply" variant="secondary">Get Your Medical Marijuana Card</Button>
            <Button href="#process" variant="ghost">
              How It Works
            </Button>
          </div>
          <ul className="mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, label, description }) => (
              <li key={label} className="min-w-0">
                <HighlightBadge
                  Icon={Icon}
                  label={label}
                  description={description}
                />
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
