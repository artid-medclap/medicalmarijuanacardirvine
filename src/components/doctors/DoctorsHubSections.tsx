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
      <section className="border-y border-border bg-background py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Why this team"
            title="Why Our Doctors"
            accent="Are the Right Choice"
            description="Licensed physicians, verifiable credentials, and a clinical decision—not a guaranteed card."
          />
          <ul className="mt-12 grid gap-5 md:grid-cols-2">
            {reasons.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="group relative flex items-start gap-5 overflow-hidden rounded-[33px] border border-border bg-white p-6 pb-7 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[var(--shadow-card)] sm:gap-6 sm:p-7 sm:pb-8"
              >
                <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-[4.75rem] sm:w-[4.75rem]">
                  <Icon className="h-8 w-8 sm:h-9 sm:w-9" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <h3 className="text-lg font-semibold leading-snug text-text">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-text-muted">{body}</p>
                </div>
                <span
                  className="pointer-events-none absolute inset-x-6 bottom-0 h-[3px] origin-left scale-x-0 rounded-full bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 sm:inset-x-7"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-surface py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="The visit"
            title="How Our Doctors"
            accent="Evaluate Patients"
            description="Four clinical steps. The last one is a medical judgment, not an automatic approval."
          />
          <ol className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {evaluationSteps.map((step) => (
              <li
                key={step.number}
                className="relative flex h-full flex-col rounded-[30px] border border-border bg-white p-6 pt-8 shadow-[var(--shadow-card)]"
              >
                <span className="absolute -top-3 left-25 inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-primary px-6 py-2 text-sm font-bold text-white">
                  {step.number}
                </span>
                <h3 className="text-lg font-semibold text-text capitalize">{step.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-text-muted">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex justify-center capitalize">
            <Button href="/#apply">Book your evaluation</Button>
          </div>
        </Container>
      </section>

      <section className="bg-background py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Doctor visits"
            title="Frequently Asked"
            accent="Questions"
            description="Straight answers about licenses, choice of clinician, and what the evaluation can—and cannot—promise."
          />
          <div className="mx-auto mt-12 max-w-4xl space-y-3">
            {doctorFaqs.map((item, index) => (
              <details
                key={item.question}
                open={index === 0}
                className="group rounded-[var(--radius-card)] border border-border bg-white shadow-sm transition-all duration-300 open:border-primary/25 open:shadow-[var(--shadow-card)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left text-sm font-semibold text-text transition-colors hover:text-primary sm:px-7 sm:text-base [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition-transform duration-300 group-open:rotate-180 group-open:bg-primary group-open:text-white">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <div className="px-5 pb-6 sm:px-7">
                  <p className="border-t border-border pt-4 text-sm leading-7 text-text-muted">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}