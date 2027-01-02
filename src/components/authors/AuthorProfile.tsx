import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Check,
  Quote,
  ShieldCheck,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import type { Author } from "@/data/authors";
import { getOtherAuthors } from "@/data/authors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import "./AuthorProfile.css";

const highlightIcons: LucideIcon[] = [BadgeCheck, Stethoscope, BookOpen, ShieldCheck];

export function AuthorProfile({ author }: { author: Author }) {
  const others = getOtherAuthors(author.slug);
  const imageOnRight = author.slug === "carrie-gessler";

  return (
    <div className="author-profile-page">
      <section className="page-hero page-hero--compact">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner">
          <div
            className={`page-hero__grid page-hero__grid--profile${imageOnRight ? " page-hero__grid--profile-flip" : ""}`}
          >
            <div className={imageOnRight ? "lg:order-2" : ""}>
              <div className="page-media author-profile-photo">
                <div className="page-media__glow" aria-hidden="true" />
                <div className="page-media__frame">
                  <Image
                    src={author.image}
                    alt={author.imageAlt}
                    width={400}
                    height={500}
                    priority
                    className="author-profile-photo__image object-cover object-[center_18%]"
                  />
                </div>
              </div>
            </div>

            <div className={imageOnRight ? "lg:order-1" : ""}>
              <p className="page-section-eyebrow">{author.role}</p>
              <h1 className="page-profile__title">
                {author.name},{" "}
                <span className="page-hero__title-accent">{author.credentials}</span>
              </h1>
              <p className="page-prose mt-4">{author.summary}</p>
              <p className="mt-3 text-sm font-semibold text-[var(--color-ink)]">{author.experience}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href="#topics">Read {author.name.split(" ")[0]}'s articles</Button>
                <Button href="#editorial-standards" variant="secondary">
                  Our editorial standards
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section author-profile-section">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <div className="author-profile-section__heading">
              <h2 className="page-h2">About {author.name.split(" ")[0]}</h2>
            </div>
            <p className="page-prose mt-4">{author.bio}</p>
            <blockquote className="page-quote">
              <Quote className="h-6 w-6 text-[color-mix(in_srgb,var(--color-primary)_50%,transparent)]" aria-hidden="true" />
              <p>{author.quote}</p>
              <footer>
                {author.name}, {author.credentials}
              </footer>
            </blockquote>
            <h3 id="topics" className="page-h3 !mt-5 scroll-mt-24">
              Topics they cover
            </h3>
            <ul className="author-topic-list !mt-5">
              {author.topics.map((topic) => (
                <li key={topic} className="author-topic">
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="page-aside-card">
              <h2 className="page-h3">Education & credentials</h2>
              <ul className="mt-5 space-y-4">
                {author.education.map((item) => (
                  <li key={item.school} className="border-l-2 border-[color-mix(in_srgb,var(--color-primary)_30%,transparent)] pl-4">
                    <p className="font-semibold text-[var(--color-ink)]">{item.school}</p>
                    <p className="page-prose mt-1 text-[length:var(--text-body-sm-size)]">{item.detail}</p>
                  </li>
                ))}
                {author.npi ? (
                  <li className="border-l-2 border-[color-mix(in_srgb,var(--color-primary)_30%,transparent)] pl-4">
                    <p className="font-semibold text-[var(--color-ink)]">NPI</p>
                    <a
                      href={author.npiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="page-text-link mt-1"
                    >
                      {author.npi}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
            <div className="page-aside-card shadow-none">
              <h2 className="page-h3">Areas of focus</h2>
              <ul className="author-focus-list mt-4">
                {author.focus.map((item) => (
                  <li key={item}>
                    <span className="author-focus-list__icon">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.25} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <section
        id="editorial-standards"
        className="page-section page-section--band author-profile-section scroll-mt-24"
      >
        <Container>
          <header className="author-profile-highlights__intro">
            {/* <span className="conditions-accent-bar mx-auto" aria-hidden="true" /> */}
            <h2 className="page-h2">Editorial standards</h2>
            <p className="page-prose mx-auto !mt-3 max-w-2xl text-center">
              Credentials and clear editorial practices shape the patient education{" "}
              {author.name.split(" ")[0]} shares with readers.
            </p>
          </header>
          <ul className="author-profile-highlights__grid !mt-6" role="list">
            {author.highlights.map((item, index) => {
              const Icon = highlightIcons[index] ?? BadgeCheck;
              return (
                <li key={item}>
                  <article className="page-feature-card">
                    <span className="page-feature-card__icon">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p className="author-profile-highlights__text">{item}</p>
                  </article>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      <section className="page-section author-profile-section">
        <Container>
          <header className="author-profile-next-heading">
            <h2 className="page-h2">Meet another author</h2>
          </header>
          <div className="author-profile-next-list">
            {others.map((other) => (
              <article key={other.slug} className="author-profile-next-card">
                <div className="author-profile-next-card__photo">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    className="object-cover object-[center_18%]"
                    sizes="(max-width: 767px) 100vw, 320px"
                  />
                </div>
                <div className="author-profile-next-card__content">
                  <div>
                    <p className="page-section-eyebrow text-[0.6875rem]">Also on the desk</p>
                    <h3 className="page-h3 mt-2">
                      {other.name}, {other.credentials}
                    </h3>
                    <p className="page-prose mt-3 text-[length:var(--text-body-sm-size)]">
                      {other.summary}
                    </p>
                  </div>

                  <div className="author-profile-next-card__links">
                    <Link href={`/authors/${other.slug}`} className="page-text-link">
                      View full bio
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href="/authors" className="page-text-link">
                      All authors
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="author-profile-next-card__cta">
                    <div>
                      <h3>Need a clinical evaluation?</h3>
                      <p>
                        Authors share education. Licensed physicians decide eligibility after a
                        medical visit.
                      </p>
                    </div>
                    <Button href="/#apply">Get your card</Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}