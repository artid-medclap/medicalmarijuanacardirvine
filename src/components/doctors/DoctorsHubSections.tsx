import { ChevronDown, FileSearch, HeartPulse, Scale, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";

const reasons = [
  {
    icon: ShieldCheck,
    title: "California-licensed physicians",
    body: "Dr. Rieser and Dr. Miller hold active California licenses. NPI numbers are published on their profiles so you can verify credentials independently.",
  },
  {
    icon: Scale,
    title: "A real clinical yes or no",
    body: "The visit is an evaluation, not a sales call. A recommendation is issued only when the physician believes it is medically appropriate under California law.",
  },
  {
    icon: HeartPulse,
    title: "Private telehealth from home",
    body: "Meet on a HIPAA-aware video visit. You discuss history and symptoms without traveling to an office for the initial screening.",
  },
  {
    icon: FileSearch,
    title: "Clear next steps either way",
    body: "If you qualify, you receive the documentation in your package. If you do not, you leave knowing why—and our ineligible-patient refund policy still applies.",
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

const doctorFaqs = [
  {
    question: "Are your doctors licensed to recommend medical marijuana in California?",
    answer:
      "Yes. Evaluations are conducted by California-licensed physicians. You can review each doctor's license number and NPI on their profile page and confirm those details in public registries.",
  },
  {
    question: "Can I choose which doctor I see?",
    answer:
      "You can read both physician profiles before you apply. Scheduling depends on clinician availability. Every visit is still an independent medical evaluation.",
  },
  {
    question: "Does having a qualifying condition guarantee a recommendation?",
    answer:
      "No. A listed condition does not guarantee approval. The physician decides after reviewing your history, symptoms, and whether a recommendation is medically appropriate.",
  },
  {
    question: "What should I have ready for the visit?",
    answer:
      "Have a valid ID, details of your medical history, current medications, and notes on symptoms you want to discuss. The clinician may ask follow-up questions during the video visit.",
  },
  {
    question: "Is the consultation private?",
    answer:
      "Visits are conducted as private telehealth evaluations. We treat your information as confidential healthcare information and ask you to join from a quiet, private space.",
  },
];

export function DoctorsHubSections() {
  return (
    <>
      <section className="page-section page-section--band doctors-hub-section doctors-hub-section--soft">
        <Container>
          <div className="doctors-hub-section__heading">
            <SectionHeading
              eyebrow="Why this team"
              title="Why Our Doctors"
              accent="Are the Right Choice"
              description="Licensed physicians, verifiable credentials, and a clinical decision—not a guaranteed card."
            />
          </div>
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {reasons.map(({ icon: Icon, title, body }) => (
              <li key={title} className="page-feature-card">
                <span className="page-feature-card__icon">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="page-h3">{title}</h3>
                  <p className="page-prose mt-2 text-[length:var(--text-body-sm-size)]">{body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="page-section doctors-hub-section doctors-hub-section--background">
        <Container>
          <div className="doctors-hub-section__heading">
            <SectionHeading
              eyebrow="The visit"
              title="How Our Doctors"
              accent="Evaluate Patients"
              description="Four clinical steps. The last one is a medical judgment, not an automatic approval."
            />
          </div>
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {evaluationSteps.map((step) => (
              <li key={step.number} className="page-step-card">
                <span className="page-step-card__badge">{step.number}</span>
                <h3 className="page-h3 capitalize">{step.title}</h3>
                <p className="page-prose mt-3 flex-1 text-[length:var(--text-body-sm-size)]">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex justify-center capitalize">
            <Button href="/#apply">Book your evaluation</Button>
          </div>
        </Container>
      </section>

      <section className="page-section page-section--band doctors-hub-section doctors-hub-section--soft">
        <Container>
          <div className="doctors-hub-section__heading">
            <SectionHeading
              eyebrow="Doctor visits"
              title="Frequently Asked"
              accent="Questions"
              description="Straight answers about licenses, choice of clinician, and what the evaluation can—and cannot—promise."
            />
          </div>
          <div className="mx-auto mt-12 max-w-4xl space-y-3">
            {doctorFaqs.map((item, index) => (
              <details key={item.question} open={index === 0} className="page-faq group">
                <summary>
                  {item.question}
                  <span className="page-faq__chevron">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <div className="page-faq__body">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}