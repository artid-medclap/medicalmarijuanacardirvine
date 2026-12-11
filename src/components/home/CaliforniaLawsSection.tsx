import { SITE } from "@/data/site";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const topics = [
  {
    title: "Proposition 215 (Compassionate Use Act)",
    body: "Passed in 1996, Proposition 215 created statewide protections for seriously ill patients who have a physician's recommendation to use marijuana for medical purposes, and for physicians and primary caregivers who assist them.",
  },
  {
    title: "Proposition 64",
    body: "The Adult Use of Marijuana Act (2016) legalized adult-use cannabis for people 21 and older while preserving the Medical Marijuana Identification Card Program. Qualified MMIC holders may be exempt from retail sales tax on eligible medicinal cannabis purchases when they present a valid card.",
  },
  {
    title: "California's MMIC Program",
    body: "The Medical Marijuana Identification Card is issued by county programs, not by physicians or evaluation centers. Applicants generally need a current recommendation, proof of identity, proof of residency, and a county fee that cannot exceed $100, with reductions or waivers in some cases.",
  },
  {
    title: "Recommendation vs. MMIC",
    body: "A physician's recommendation documents medical appropriateness after an evaluation. An MMIC is a voluntary county-issued photo ID that can help law enforcement verify patient status. The two documents are related but not the same.",
  },
];

export function CaliforniaLawsSection() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Understanding Medical Marijuana Laws in California"
          description="This overview is educational and is not legal advice. Possession limits, cultivation rules, and identification requirements can depend on your documentation and current statute."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {topics.map((topic) => (
            <Card key={topic.title} className="p-7">
              <h3 className="text-lg font-semibold text-text">{topic.title}</h3>
              <p className="mt-3 text-sm leading-6 text-text-muted">{topic.body}</p>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-sm text-text-muted">
          For official MMIC program details, visit the{" "}
          <a href={SITE.legal.mmicFaqs} className="font-medium text-primary hover:underline">
            California Department of Public Health MMICP FAQs
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
