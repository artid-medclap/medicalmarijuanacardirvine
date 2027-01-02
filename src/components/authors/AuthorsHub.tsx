import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ClipboardCheck,
  FileSearch,
  MessageCircle,
  PenLine,
  Scale,
  Shield,
} from "lucide-react";
import { authors } from "@/data/authors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { FAQSection } from "@/components/home/FAQSection";
import "./AuthorsHub.css";

const standards = [
  { icon: BookOpen, label: "Evidence-based education" },
  { icon: ClipboardCheck, label: "Fact-checked California rules" },
  { icon: PenLine, label: "Clear, patient-first writing" },
  { icon: Shield, label: "Not a substitute for medical advice" },
];

const whyAuthors = [
  {
    icon: Scale,
    title: "Licensed clinical writers",
    body: "Our guides are researched by pharmacists and nurse practitioners with real patient-care backgrounds - not generic marketing copy.",
  },
  {
    icon: FileSearch,
    title: "Sources you can check",
    body: "Articles lean on California agencies, clinical references, and our published policies so you know where information comes from.",
  },
  {
    icon: PenLine,
    title: "Plain language first",
    body: "We explain evaluations, eligibility, and state rules in words Irvine patients can use without wading through jargon.",
  },
  {
    icon: Shield,
    title: "Education, not diagnosis",
    body: "Author content helps you prepare for a visit. Only a licensed physician decides whether a recommendation is appropriate.",
  },
];

export function AuthorsHub() {
  return (
    <div className="authors-page">
      <section className="page-hero">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner page-hero__grid !max-w-[1320px]">
          <div>
            {/* <p className="page-eyebrow">Editorial team</p> */}
            <h1 className="page-hero__title">
              The authors who write our{" "}
              <span className="page-hero__title-accent">patient education.</span>
            </h1>
            <p className="page-hero__lead hero-lead">
              Licensed clinicians and pharmacists research, write, and review the guides on this site.
              Their pages explain who they are - and that educational content is never a diagnosis.
            </p>
          </div>
          <div className="page-media">
            <div className="page-media__glow" aria-hidden="true" />
            <div className="page-media__frame">
              <Image
                src="/images/lfvuguyzerbtipderwhb.webp"
                alt="Medical author writing patient education at a desk with a laptop"
                width={640}
                height={800}
                priority
                className="w-full object-cover"
                sizes="(min-width: 1024px) 512px, 100vw"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--tight">
        <Container className="!max-w-[1320px]">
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

      <section className="page-body">
        <Container>
          <header className="authors-hub-section__intro mx-auto max-w-3xl text-center">
            {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
            <h2 className="page-h2">Meet our authors</h2>
            <p className="hero-lead !mt-3 max-w-2xl">
              Read who writes our patient guides and open a full bio with education, topics, and
              editorial standards.
            </p>
          </header>

          <ul className="authors-hub-grid !mt-6" role="list">
            {authors.map((author, index) => (
              <li key={author.slug} className="authors-hub-grid__item">
                <Link href={`/authors/${author.slug}`} className="authors-hub-card">
                  <div className="authors-hub-card__media">
                    <Image
                      src={author.image}
                      alt={author.imageAlt}
                      fill
                      priority={index === 0}
                      className="authors-hub-card__image object-cover object-[center_18%]"
                      sizes="(min-width: 640px) 360px, 88vw"
                    />
                  </div>
                  <h3 className="authors-hub-card__name">
                    {author.name}, {author.credentials}
                  </h3>
                  <p className="authors-hub-card__role">{author.role}</p>
                  <p className="authors-hub-card__summary">{author.summary}</p>
                  <span className="authors-hub-card__cta">
                    View {author.name.split(" ")[0]}'s full bio
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section authors-hub-why">
        <Container>
          <header className="authors-hub-section__intro !mx-auto max-w-3xl text-center">
            {/* <span className="conditions-accent-bar" aria-hidden="true" /> */}
            <h2 className="page-h2">
              Why Our Authors Matter for Your Visit
            </h2>
            <p className="hero-lead !mt-3 max-w-2xl">
              Credible education before you apply - and a clear line between what we publish and what
              only a clinician can decide.
            </p>
          </header>
          <ul className="authors-hub-why__grid !mt-6" role="list">
            {whyAuthors.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <article className="page-feature-card">
                  <span className="page-feature-card__icon">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="page-h3">{title}</h3>
                    <p className="page-prose mt-2 text-[length:var(--text-body-sm-size)]">{body}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FAQSection id="authors-faq" />

      <section className="page-section">
        <Container className="!max-w-[1320px]">
          <div className="page-inline-cta authors-page-inline-cta">
            <span className="page-trust__icon !h-9 !w-9">
              <BookOpen className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="page-h2">Questions about an evaluation?</h2>
            <p className="page-prose max-w-xl">
              Authors explain the process. Licensed physicians decide eligibility after a medical visit.
            </p>
            <div className="authors-page-inline-cta__actions flex flex-col gap-3 sm:flex-row">
              <Button
                href="/#apply"
                className="page-last-cta__apply bg-white !text-primary"
              >
                Start your application
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="secondary" className="page-last-cta__secondary">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Contact us
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}