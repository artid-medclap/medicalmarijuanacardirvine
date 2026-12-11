import { Suspense } from "react";
import type { Metadata } from "next";
import { PolicyPageSkeleton } from "@/components/legal/PolicyPageSkeleton";
import { PolicySlugContent } from "@/components/legal/PolicySlugContent";
import { getLegalPage, legalPages, policyHref } from "@/data/legal-pages";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return legalPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) return { title: "Policy not found" };

  return {
    title: `${page.title} | ${SITE.name}`,
    description: page.summary,
    alternates: { canonical: policyHref(page.slug) },
  };
}

export default function PolicySlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<PolicyPageSkeleton />}>
      <PolicySlugContent params={params} />
    </Suspense>
  );
}
