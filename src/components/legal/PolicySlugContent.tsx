import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { getLegalPage, POLICY_HUB } from "@/data/legal-pages";
import "./PolicySlugContent.css";

export async function PolicySlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <article className="policy-article">
      <Container>
        <div className="policy-article__inner">
          <header className="policy-article__header">
            <p className="policy-article__eyebrow">{page.eyebrow}</p>
            <h1 className="policy-article__title">{page.title}</h1>
            <p className="policy-article__summary">{page.summary}</p>
            <p className="policy-article__updated">Last updated: {page.updated}</p>
          </header>

          <div className="policy-article__content">
            {page.sections.map((section) => (
              <section key={section.heading} className="policy-article__section">
                <h2 className="policy-article__section-title">{section.heading}</h2>
                <div className="policy-article__paragraphs">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <Link href={POLICY_HUB} className="policy-article__back">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All policies
          </Link>
        </div>
      </Container>
    </article>
  );
}
