import { Suspense } from "react";
import type { Metadata } from "next";
import { AuthorProfileSkeleton } from "@/components/authors/AuthorProfileSkeleton";
import { AuthorSlugContent } from "@/components/authors/AuthorSlugContent";
import { authors, getAuthorBySlug } from "@/data/authors";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return authors.map((author) => ({ slug: author.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const author = getAuthorBySlug(slug);
  if (!author) {
    return { title: "Author not found" };
  }

  return {
    title: `${author.name}, ${author.credentials} | Medical Marijuana Card Irvine`,
    description: author.summary,
    alternates: {
      canonical: `/authors/${author.slug}`,
    },
    openGraph: {
      title: `${author.name}, ${author.credentials}`,
      description: author.summary,
      url: `${SITE.url}/authors/${author.slug}`,
      type: "profile",
      images: [{ url: author.image, alt: author.imageAlt }],
    },
  };
}

export default function AuthorSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<AuthorProfileSkeleton />}>
      <AuthorSlugContent params={params} />
    </Suspense>
  );
}