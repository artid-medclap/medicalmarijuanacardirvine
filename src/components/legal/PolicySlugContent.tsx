import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { getLegalPage, POLICY_HUB } from "@/data/legal-pages";

export async function PolicySlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <article className="bg-surface pb-20 pt-12 sm:pb-28 sm:pt-16">
      <Container>
        <header className="max-w-3xl border-b border-border pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-secondary">
            {page.eyebrow}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-text sm:text-5xl">
            {page.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-text-muted sm:text-lg">
            {page.summary}
          </p>
          <p className="mt-4 text-sm text-text-muted">Last updated: {page.updated}</p>
        </header>

        <div className="mt-10 max-w-3xl space-y-10">
          {page.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl font-semibold text-text sm:text-2xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="leading-7 text-text-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-12 max-w-3xl">
          <Link
            href={POLICY_HUB}
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All policies
          </Link>
        </p>
      </Container>
    </article>
  );
}
