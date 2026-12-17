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
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid">
          <div>
            <p className="page-eyebrow">Editorial team</p>
            <h1 className="page-hero__title">
              The authors who write our{" "}
              <span className="page-hero__title-accent">patient education.</span>
            </h1>
            <p className="page-hero__lead hero-lead">
              Licensed clinicians and pharmacists research, write, and review the guides on this site.
              Their pages explain who they are—and that educational content is never a diagnosis.
            </p>
          </div>
          <div className="page-media">
            <div className="page-media__glow" aria-hidden="true" />
            <div className="page-media__frame">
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

      <section className="page-section page-section--tight authors-hub-section authors-hub-section--soft">
        <Container>
          <ul className="authors-hub-trust">
            {standards.map(({ icon: Icon, label }) => (
              <li key={label} className="authors-hub-trust__item">
                <span className="authors-hub-trust__icon">
                  <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="page-trust__label">{label}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-body authors-hub-section authors-hub-section--background">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            {authors.map((author, index) => (
              <article
                key={author.slug}
                className="authors-hub-card"
              >
                <div className="authors-hub-card__media relative">
                  <Image
                    src={author.image}
                    alt={author.imageAlt}
                    fill
                    priority={index === 0}
                    className="object-cover object-[center_18%]"
                    sizes="(min-width: 1024px) 45vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--color-ink)_55%,transparent)] via-transparent to-transparent" />
                  <div className="authors-hub-card__identity">
                    <p className="authors-hub-card__role">
                      {author.role}
                    </p>
                    <h2 className="authors-hub-card__name">
                      {author.name}, {author.credentials}
                    </h2>
                  </div>
                </div>
                <div className="authors-hub-card__body">
                  <p>{author.summary}</p>
                  <Link href={`/authors/${author.slug}`} className="page-text-link">
                    Read full bio
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="page-inline-cta mt-16 sm:mt-24">
            <h2 className="page-h2">Questions about an evaluation?</h2>
            <p className="page-prose max-w-xl">
              Authors explain the process. Licensed physicians decide eligibility after a medical visit.
            </p>
            <Button href="/#apply">Start your application</Button>
          </div>
        </Container>
      </section>
    </>
  );
}