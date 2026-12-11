import { Container } from "@/components/layout/Container";

export function AuthorProfileSkeleton() {
  return (
    <section className="hero-wash relative overflow-hidden pb-10 pt-8 sm:pb-14 sm:pt-12" aria-busy="true">
      <Container>
        <div className="h-4 w-40 rounded-full bg-border/80" />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="aspect-[4/5] max-w-sm rounded-[32px] bg-white/70 lg:max-w-none" />
          <div className="space-y-4">
            <div className="h-3 w-48 rounded-full bg-border" />
            <div className="h-12 w-3/4 rounded-2xl bg-border/80" />
            <div className="h-4 w-full max-w-xl rounded-full bg-border/60" />
            <div className="h-4 w-2/3 rounded-full bg-border/60" />
          </div>
        </div>
      </Container>
    </section>
  );
}