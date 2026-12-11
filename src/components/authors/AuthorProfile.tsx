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
    <>
      <section className="hero-wash relative overflow-hidden pb-10 pt-8 sm:pb-14 sm:pt-12">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14">
            <div className={imageOnRight ? "lg:order-2" : ""}>
              <div className="relative mx-auto max-w-sm lg:max-w-none">
                <div
                  className="absolute -inset-3 rounded-full bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent blur-md"
                  aria-hidden="true"
                />
                <div className="relative overflow-hidden rounded-[32px] border border-white bg-white shadow-[0_24px_60px_rgba(13,42,20,0.16)]">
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
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                {author.role}
              </p>
              <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight text-text sm:text-5xl">
                {author.name}, <span className="text-primary">{author.credentials}</span>
              </h1>
              <p className="mt-4 text-base leading-7 text-text-muted">{author.summary}</p>
              <p className="mt-3 text-sm font-semibold text-text">{author.experience}</p>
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

      <section className="bg-surface py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-text sm:text-3xl">About {author.name.split(" ")[0]}</h2>
            <p className="mt-4 text-base leading-7 text-text-muted">{author.bio}</p>
            <blockquote className="mt-8 rounded-[var(--radius-card)] border border-primary/15 bg-background p-6 sm:p-8">
              <Quote className="h-6 w-6 text-primary/50" aria-hidden="true" />
              <p className="mt-3 text-lg font-medium leading-8 text-text">{author.quote}</p>
              <footer className="mt-4 text-sm font-semibold text-primary">
                {author.name}, {author.credentials}
              </footer>
            </blockquote>
            <h3 className="mt-12 text-xl font-semibold text-text">Topics they cover</h3>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {author.topics.map((topic) => (
                <li
                  key={topic}
                  className="rounded-full border border-primary/15 bg-white px-4 py-2 text-sm font-medium text-text shadow-sm"
                >
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[22px] border border-border bg-white p-6 shadow-[var(--shadow-card)]">
              <h2 className="text-lg font-semibold text-text">Education & credentials</h2>
              <ul className="mt-5 space-y-4">
                {author.education.map((item) => (
                  <li key={item.school} className="border-l-2 border-primary/30 pl-4">
                    <p className="font-semibold text-text">{item.school}</p>
                    <p className="mt-1 text-sm leading-6 text-text-muted">{item.detail}</p>
                  </li>
                ))}
                {author.npi ? (
                  <li className="border-l-2 border-primary/30 pl-4">
                    <p className="font-semibold text-text">NPI</p>
                    <a
                      href={author.npiUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                    >
                      {author.npi}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ) : null}
              </ul>
            </div>
            <div className="rounded-[22px] border border-border bg-white p-6">
              <h2 className="text-lg font-semibold text-text">Areas of focus</h2>
              <ul className="mt-4 space-y-2">
                {author.focus.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-text">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-y border-border bg-background py-16 sm:py-20">
        <Container>
          <h2 className="text-2xl font-semibold text-text">Editorial standards</h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {author.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-border bg-white px-4 py-3 text-sm text-text"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <Check className="h-3 w-3" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary">
                Also on the desk
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-text sm:text-3xl">Meet another author</h2>
            </div>
            <Link
              href="/authors"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              All authors
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/authors/${other.slug}`}
                className="group grid overflow-hidden rounded-[22px] border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-[var(--shadow-card)] sm:grid-cols-[160px_minmax(0,1fr)]"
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
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                    {other.role}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-text">
                    {other.name}, {other.credentials}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-text-muted">{other.summary}</p>
                </div>
              </Link>
            ))}
            <div className="flex flex-col justify-center rounded-[22px] bg-gradient-to-br from-primary via-accent to-cta-deep p-7 text-white">
              <h3 className="text-xl font-semibold">Need a clinical evaluation?</h3>
              <p className="mt-2 text-sm leading-6 text-white/85">
                Authors write education. Licensed physicians review eligibility on a private visit.
              </p>
              <Button href="/#apply" className="mt-6 w-fit bg-white text-primary hover:bg-background">
                Get your card
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}