export type Author = {
  slug: "camille-cabas" | "carrie-gessler";
  name: string;
  credentials: string;
  role: string;
  image: string;
  imageAlt: string;
  experience: string;
  npi?: string;
  npiUrl?: string;
  summary: string;
  bio: string;
  quote: string;
  education: { school: string; detail: string }[];
  focus: string[];
  topics: string[];
  highlights: string[];
};

export const authors: Author[] = [
  {
    slug: "camille-cabas",
    name: "Camille Cabas",
    credentials: "PharmD",
    role: "Licensed pharmacist and healthcare education writer",
    image: "/images/profile-image-of-camille-cabas.webp",
    imageAlt: "Camille Cabas, PharmD, medical author",
    experience: "Pharmacy practice & scientific writing",
    summary:
      "Camille Cabas, a licensed pharmacist and healthcare writer, creates practical, clear, evidence-based guides on medication safety and California cannabis topics for local Irvine patients.",
    bio: "Camille earned her Doctor of Pharmacy from Midwestern University in 2024. Her background includes community pharmacy, medication counseling, patient education, and training in scientific writing and pharmacovigilance. She writes so readers can understand eligibility, safety, and next steps without medical jargon.",
    quote:
      "My goal is healthcare content that is clear, accurate, and easy to understand - so readers can make informed decisions about their health.",
    education: [
      {
        school: "Midwestern University",
        detail: "Doctor of Pharmacy (PharmD), 2024",
      },
      {
        school: "Scientific writing",
        detail: "Training in evidence-based healthcare communication",
      },
    ],
    focus: ["Medication counseling", "Drug safety", "Patient education", "Evidence-based writing"],
    topics: [
      "California medical cannabis education",
      "Dispensary quality and product safety",
      "Recommendation renewal timelines",
      "Pharmacy and drug-interaction literacy",
    ],
    highlights: [
      "Licensed pharmacist (PharmD)",
      "Community pharmacy and drug-safety background",
      "Focus on readable, source-backed patient guides",
      "Educational content is not a personal medical recommendation",
    ],
  },
  {
    slug: "carrie-gessler",
    name: "Carrie Gessler",
    credentials: "MSN, NP-C",
    role: "Board-certified nurse practitioner and medical writer",
    image: "/images/profile-image-of-carrie-gessler.webp",
    imageAlt: "Carrie Gessler, MSN, NP-C, medical author",
    experience: "Experienced in clinical practice",
    npi: "1538565957",
    npiUrl: "https://npiregistry.cms.hhs.gov/provider-view/1538565957",
    summary:
      "Carrie Gessler, a board-certified nurse practitioner and medical writer with 17+ years of experience, creates clear guides on evaluations, eligibility, and California patient rules.",
    bio: "Carrie holds a Master of Science in Nursing from South University and is a board-certified adult nurse practitioner (ANP-BC / NP-C). Her clinical work has included cardiology, acute care, and treatment planning. She writes to help patients understand what an evaluation covers - and what content on this site cannot replace.",
    quote:
      "As a nurse practitioner and writer, I want healthcare information to feel accurate and accessible - so patients can ask better questions of their own clinicians.",
    education: [
      {
        school: "South University",
        detail: "Master of Science in Nursing (MSN)",
      },
      {
        school: "Adult nurse practitioner",
        detail: "Board-certified (NP-C / ANP-BC)",
      },
    ],
    focus: ["Cardiology", "Acute care", "Patient education", "Clinical writing"],
    topics: [
      "Patient eligibility and evaluations",
      "California medical cannabis regulations",
      "Medication safety conversations",
      "What to expect before and after a visit",
    ],
    highlights: [
      "Board-certified adult nurse practitioner",
      "17+ years of clinical experience",
      "NPI 1538565957 (publicly verifiable)",
      "Educational writing reviewed against California program rules",
    ],
  },
];

export function getAuthorBySlug(slug: string) {
  return authors.find((author) => author.slug === slug);
}

export function getOtherAuthors(slug: string) {
  return authors.filter((author) => author.slug !== slug);
}