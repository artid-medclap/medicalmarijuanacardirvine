import { FileSearch, HeartPulse, Scale, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import "../home/WhyChooseUsSection.css";
import "./DoctorsHubSections.css";

const reasons = [
  {
    icon: ShieldCheck,
    title: "California-licensed physicians",
    body: "Dr. Rieser and Dr. Miller hold active California licenses. NPI numbers are published on their profiles so you can verify credentials independently.",
  },
  {
    icon: Scale,
    title: "A real clinical yes or no",
    body: "The visit is an evaluation, not a sales call. Physicians recommend only when medically appropriate under California law for your individual circumstances.",
  },
  {
    icon: HeartPulse,
    title: "Private telehealth from home",
    body: "Meet on a HIPAA-aware video visit. Discuss your history and symptoms from home without traveling to an office for the initial screening.",
  },
  {
    icon: FileSearch,
    title: "Clear next steps either way",
    body: "If eligible, you receive the documentation in your package. If not, you leave knowing why and our ineligible-patient refund policy still applies.",
  },
];

const evaluationSteps = [
  {
    number: "01",
    title: "Intake review",
    body: "Your clinician reads the medical history and symptoms you shared when you booked, so the visit starts with context-not a blank form.",
  },
  {
    number: "02",
    title: "Clinical conversation",
    body: "They discuss current symptoms, prior treatments, medications, and questions about medical cannabis in a private video visit.",
  },
  {
    number: "03",
    title: "California guidelines",
    body: "Eligibility is weighed against California's medical cannabis framework and your individual circumstances-not a checklist alone.",
  },
  {
    number: "04",
    title: "Documented decision",
    body: "You receive a clear outcome. If a recommendation is appropriate, next-step guidance follows. Approval is never guaranteed.",
  },
];

export function DoctorsHubSections() {
  return (
    <>
      <section className="page-section doctors-hub-section doctors-hub-section--soft py-12 sm:py-16 lg:py-20">
        <Container>
          <header className="doctors-hub-section__intro mx-auto max-w-3xl text-center">
            <h2 className="text-balance text-[var(--color-heading)]">
              Why Our Doctors Are the Right Choice
            </h2>
            <p className="hero-lead mx-auto !mt-3 max-w-2xl text-center">
              Licensed physicians, verifiable credentials, and a clinical decision - not a guaranteed
              card.
            </p>
          </header>
          <ul className="doctors-hub-reasons-grid !mt-6 grid gap-5 md:grid-cols-2" role="list">
            {reasons.map(({ icon: Icon, title, body }) => (
              <li key={title}>
                <article className="page-feature-card">
                  <span className="page-feature-card__icon">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="page-h3">{title}</h3>
                    <p className="page-prose mt-2 text-[length:var(--text-body-sm-size)]">{body}</p>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section doctors-hub-section doctors-hub-section--background py-12 sm:py-16 lg:py-20">
        <Container>
          <header className="doctors-hub-section__intro mx-auto max-w-3xl text-center">
            {/* <span className="conditions-accent-bar mx-auto" aria-hidden="true" /> */}
            <h2 className=" text-balance text-[var(--color-heading)]">
              How Our Doctors Evaluate Patients
            </h2>
            <p className="hero-lead mx-auto !mt-3 max-w-2xl text-center">
              Four clinical steps. The last one is a medical judgment, not an automatic approval.
            </p>
          </header>
          <ol className="doctors-eval-grid !mt-6">
            {evaluationSteps.map((step) => (
              <li key={step.number}>
                <article className="why-choose-feature">
                  <span className="why-choose-feature__rail" aria-hidden="true" />
                  <span className="why-choose-feature__icon" aria-hidden="true">
                    {step.number}
                  </span>
                  <div className="why-choose-feature__copy">
                    <h3 className="why-choose-feature__title">{step.title}</h3>
                    <p className="why-choose-feature__body">{step.body}</p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
          <div className=" mt-6 justify-center align-center flex">
            <Button href="/#apply">Book your evaluation</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
