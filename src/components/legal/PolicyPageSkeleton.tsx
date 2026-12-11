import { Container } from "@/components/layout/Container";

export function PolicyPageSkeleton() {
  return (
    <article className="bg-surface pb-20 pt-12 sm:pb-28 sm:pt-16" aria-busy="true">
      <Container>
        <div className="max-w-3xl border-b border-border pb-8">
          <div className="h-3 w-32 rounded-full bg-border" />
          <div className="mt-4 h-12 w-3/4 rounded-2xl bg-border/80" />
          <div className="mt-5 h-4 w-full rounded-full bg-border/60" />
          <div className="mt-3 h-4 w-5/6 rounded-full bg-border/60" />
        </div>
        <div className="mt-10 max-w-3xl space-y-8">
          <div className="h-7 w-48 rounded-xl bg-border/80" />
          <div className="h-4 w-full rounded-full bg-border/50" />
          <div className="h-4 w-11/12 rounded-full bg-border/50" />
          <div className="h-4 w-4/5 rounded-full bg-border/50" />
        </div>
      </Container>
    </article>
  );
}
