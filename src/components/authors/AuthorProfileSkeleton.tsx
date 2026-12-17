import { Container } from "@/components/layout/Container";

export function AuthorProfileSkeleton() {
  return (
    <section className="page-hero page-hero--compact" aria-busy="true" aria-label="Loading author profile">
      <div className="page-hero__wash" aria-hidden="true" />
      <Container className="page-hero__inner">
        <div className="page-hero__grid page-hero__grid--profile-wide">
          <div className="policy-skeleton__bar aspect-[4/5] max-w-sm rounded-[2rem] lg:max-w-none" />
          <div className="space-y-4">
            <div className="policy-skeleton__bar h-3 w-48" />
            <div className="policy-skeleton__bar policy-skeleton__bar--title" />
            <div className="policy-skeleton__bar h-4 w-full max-w-xl" />
            <div className="policy-skeleton__bar h-4 w-2/3" />
          </div>
        </div>
      </Container>
    </section>
  );
}