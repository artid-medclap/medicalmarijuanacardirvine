import { Container } from "@/components/layout/Container";
import "./PolicySlugContent.css";

export function PolicyPageSkeleton() {
  return (
    <article className="policy-article" aria-busy="true" aria-label="Loading policy">
      <Container>
        <div className="policy-article__header">
          <div className="policy-skeleton__bar h-3 w-32" />
          <div className="policy-skeleton__bar policy-skeleton__bar--title" />
          <div className="policy-skeleton__bar mt-5 h-4 w-full" />
          <div className="policy-skeleton__bar mt-3 h-4 w-5/6" />
        </div>
        <div className="policy-article__content">
          <div className="policy-skeleton__bar h-7 w-48 rounded-xl" />
          <div className="policy-article__paragraphs mt-4">
            <div className="policy-skeleton__bar h-4 w-full" />
            <div className="policy-skeleton__bar h-4 w-11/12" />
            <div className="policy-skeleton__bar h-4 w-4/5" />
          </div>
        </div>
      </Container>
    </article>
  );
}
