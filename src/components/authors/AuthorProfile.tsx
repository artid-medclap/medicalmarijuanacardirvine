import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Quote } from "lucide-react";
import type { Author } from "@/data/authors";
import { getOtherAuthors } from "@/data/authors";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function AuthorProfile({ author }: { author: Author }) {
  const others = getOtherAuthors(author.slug);
  const imageOnRight = author.slug === "carrie-gessler";

  return (
    <div className="author-profile-page">
      <section className="page-hero page-hero--compact">
        <div className="page-hero__wash" aria-hidden="true" />
        <Container className="page-hero__inner">
          <div className="page-hero__grid page-hero__grid--profile-wide">
            <div className={imageOnRight ? "lg:order-2" : ""}>
              <div className="page-media max-w-sm lg:max-w-none">
                <div className="page-media__glow rounded-full" aria-hidden="true" />
                <div className="page-media__frame rounded-[2rem]">
                  <Image
                    src={author.image}
                    alt={author.imageAlt}
                    width={800}
                    height={800}
                    priority
                    className="aspect-[4/5] w-full object-cover object-[center_18%]"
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
                <Button href="/authors">All authors</Button>
                {author.npiUrl ? (
                  <Button href={author.npiUrl} variant="secondary">
                    Verify NPI
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button href="/contact" variant="secondary">
                    Contact the team
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="page-section author-profile-section author-profile-section--background">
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
            <h3 className="page-h3 mt-12">Topics they cover</h3>
            <ul className="author-topic-list mt-5">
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

      <section className="page-section page-section--band author-profile-section author-profile-section--soft">
        <Container>
          <div className="author-profile-section__heading">
            <h2 className="page-h2">Editorial standards</h2>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {author.highlights.map((item) => (
              <li
                key={item}
                className="author-highlight-card"
              >
                <span className="author-highlight-card__icon">
                  <Check className="h-4 w-4" strokeWidth={2.25} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section author-profile-section author-profile-section--background">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="page-section-eyebrow">Also on the desk</p>
              <div className="author-profile-section__heading">
                <h2 className="page-h2 mt-2">Meet another author</h2>
              </div>
            </div>
            <Link href="/authors" className="page-text-link">
              All authors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/authors/${other.slug}`}
                className="page-person-card page-person-card--row group"
              >
                <div className="relative min-h-[180px]">
                  <Image
                    src={other.image}
                    alt={other.imageAlt}
                    fill
                    className="object-cover object-[center_18%]"
                    sizes="160px"
                  />
                </div>
                <div className="p-5">
                  <p className="page-section-eyebrow text-[0.6875rem]">{other.role}</p>
                  <h3 className="page-h3 mt-1">
                    {other.name}, {other.credentials}
                  </h3>
                  <p className="page-prose mt-2 line-clamp-3 text-[length:var(--text-body-sm-size)]">
                    {other.summary}
                  </p>
                </div>
              </Link>
            ))}
            <div className="page-promo-panel">
              <h3 className="page-h3 text-[var(--color-surface)]">Need a clinical evaluation?</h3>
              <p>
                Authors write education. Licensed physicians review eligibility on a private visit.
              </p>
              <Button href="/#apply" className="mt-6 w-fit bg-[var(--color-surface)] text-[var(--color-primary)] hover:bg-[var(--color-bg)]">
                Get your card
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}