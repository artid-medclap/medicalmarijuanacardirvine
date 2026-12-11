import { notFound } from "next/navigation";
import { AuthorProfile } from "@/components/authors/AuthorProfile";
import { getAuthorBySlug } from "@/data/authors";
import { SITE } from "@/data/site";

export async function AuthorSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    honorificSuffix: author.credentials,
    jobTitle: author.role,
    image: `${SITE.url}${author.image}`,
    url: `${SITE.url}/authors/${author.slug}`,
    description: author.summary,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AuthorProfile author={author} />
    </>
  );
}