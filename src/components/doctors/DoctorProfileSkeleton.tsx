import { Container } from "@/components/layout/Container";

export function DoctorProfileSkeleton() {
  return (
    <section className="hero-wash relative overflow-hidden pb-10 pt-8 sm:pb-14 sm:pt-12" aria-busy="true">
      <Container>
        <div className="h-4 w-48 rounded-full bg-border/80" />
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="aspect-[4/5] max-w-md rounded-[28px] bg-white/70 shadow-sm lg:max-w-none" />
          <div className="space-y-4">
            <div className="h-3 w-40 rounded-full bg-border" />
            <div className="h-12 w-3/4 rounded-2xl bg-border/80" />
            <div className="h-4 w-full max-w-xl rounded-full bg-border/60" />
            <div className="h-4 w-5/6 max-w-lg rounded-full bg-border/60" />
            <div className="mt-6 flex gap-2">
              <div className="h-7 w-24 rounded-full bg-white" />
              <div className="h-7 w-36 rounded-full bg-white" />
            </div>
            <div className="mt-6 h-12 w-48 rounded-[var(--radius-button)] bg-primary/20" />
          </div>
        </div>
      </Container>
    </section>
  );
}