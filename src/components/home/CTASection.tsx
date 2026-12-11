import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";

export function CTASection() {
  return (
    <section className="bg-cta-deep py-16 sm:py-20">
      <Container className="text-center">
        <h2 className="text-balance text-3xl font-semibold text-white sm:text-4xl">
          Ready to Begin Your Medical Marijuana Evaluation?
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/85">
          Take the next step toward a convenient medical evaluation with a
          California-licensed healthcare professional.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="#apply" className="bg-white text-primary hover:bg-background">
            Get Started Today
          </Button>
          <Button href="#contact" variant="ghost">
            Contact Our Team
          </Button>
        </div>
      </Container>
    </section>
  );
}
