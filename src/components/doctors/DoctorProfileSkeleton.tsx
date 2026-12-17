import { Container } from "@/components/layout/Container";

export function DoctorProfileSkeleton() {
  return (
    <section className="page-hero page-hero--compact" aria-busy="true" aria-label="Loading doctor profile">
      <div className="page-hero__wash" aria-hidden="true" />
      <Container className="page-hero__inner">
        <div className="page-hero__grid page-hero__grid--profile">
          <div className="policy-skeleton__bar policy-skeleton__bar--title aspect-[4/5] max-w-md rounded-[1.75rem] lg:max-w-none" />
          <div className="space-y-4">
            <div className="policy-skeleton__bar h-3 w-40" />
            <div className="policy-skeleton__bar policy-skeleton__bar--title" />
            <div className="policy-skeleton__bar h-4 w-full max-w-xl" />
            <div className="policy-skeleton__bar h-4 w-5/6 max-w-lg" />
            <div className="mt-6 flex gap-2">
              <div className="policy-skeleton__bar h-7 w-24 rounded-full" />
              <div className="policy-skeleton__bar h-7 w-36 rounded-full" />
            </div>
            <div className="policy-skeleton__bar mt-6 h-12 w-48 rounded-[var(--radius-button)]" />
          </div>
        </div>
      </Container>
    </section>
  );
}