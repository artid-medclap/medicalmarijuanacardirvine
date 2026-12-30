export type DoctorCredential = {
  label: string;
  value: string;
  href?: string;
};

export type DoctorEducation = {
  school: string;
  detail: string;
};

export type Doctor = {
  slug: "rick-rieser" | "johnathan-miller";
  name: string;
  shortName: string;
  credentials: string;
  title: string;
  specialty: string;
  image: string;
  imageAlt: string;
  yearsExperience: string;
  licenseState: string;
  licenseNumber: string;
  npi: string;
  npiUrl: string;
  languages: string[];
  summary: string;
  approach: string;
  visitNote: string;
  quote: string;
  education: DoctorEducation[];
  credentialsList: DoctorCredential[];
  conditions: string[];
  highlights: string[];
};

export const doctors: Doctor[] = [
  {
    slug: "rick-rieser",
    name: "Dr. Rick Rieser",
    shortName: "Dr. Rieser",
    credentials: "MD",
    title: "Nuclear Medicine Physician",
    specialty: "Medical cannabis evaluations",
    image: "/images/rick-rieser.webp",
    imageAlt: "Dr. Rick Rieser, California-licensed physician, in a white coat",
    yearsExperience: "10+ years",
    licenseState: "California",
    licenseNumber: "G55156",
    npi: "1740735737",
    npiUrl: "https://npiregistry.cms.hhs.gov/provider-view/1740735737",
    languages: ["English", "Spanish"],
    summary:
      "Dr. Rick Rieser is a California-licensed physician and nuclear medicine specialist who reviews medical cannabis eligibility through private telehealth visits. He is methodical: history, symptoms, then a recommendation only when the clinical picture supports it.",
    approach:
      "Patients complete a short intake, then meet Dr. Rieser on a secure video visit. He reviews medical history, current symptoms, and prior treatments before deciding whether a recommendation is medically appropriate under California law.",
    visitNote:
      "Approval is never automatic. Dr. Rieser issues a recommendation only when he believes it is clinically justified.",
    quote:
      "The visit should feel like a real clinical review - not a formality. If the facts do not support a recommendation, I will say so clearly.",
    education: [
      {
        school: "University of Louisville School of Medicine",
        detail: "Doctor of Medicine, Class of 1983",
      },
      {
        school: "American Board of Nuclear Medicine",
        detail: "Board certification in nuclear medicine",
      },
    ],
    credentialsList: [
      {
        label: "NPI",
        value: "1740735737",
        href: "https://npiregistry.cms.hhs.gov/provider-view/1740735737",
      },
      { label: "California license", value: "G55156" },
      { label: "Status", value: "Active" },
      { label: "Specialty", value: "Nuclear medicine" },
    ],
    conditions: [
      "Chronic pain",
      "Anxiety disorders",
      "PTSD",
      "Arthritis",
      "Neurological discomfort",
      "Cancer-related symptoms",
      "Insomnia",
    ],
    highlights: [
      "Board-certified nuclear medicine physician",
      "California medical license G55156",
      "HIPAA-compliant video evaluations",
      "Recommendation issued only when medically appropriate",
    ],
  },
  {
    slug: "johnathan-miller",
    name: "Dr. Johnathan Miller",
    shortName: "Dr. Miller",
    credentials: "MD",
    title: "General Practice Physician",
    specialty: "Patient-focused cannabis evaluations",
    image: "/images/johnathan-miller.webp",
    imageAlt: "Dr. Johnathan Miller, California-licensed physician, in a white coat",
    yearsExperience: "8 years",
    licenseState: "California",
    licenseNumber: "A199605",
    npi: "1235623372",
    npiUrl: "https://npiregistry.cms.hhs.gov/provider-view/1235623372",
    languages: ["English", "Spanish"],
    summary:
      "Dr. Johnathan Miller is a California-licensed physician who conducts medical cannabis evaluations with a calm, patient-first style. He reviews each person's history and circumstances, then explains next steps in plain language.",
    approach:
      "During a HIPAA-compliant telehealth visit, Dr. Miller may discuss symptoms, medications, prior treatments, and questions about medical cannabis. Eligibility is determined only after that clinical review.",
    visitNote:
      "A qualifying condition does not guarantee a recommendation. Dr. Miller makes an independent medical determination for each patient.",
    quote:
      "I want patients to leave the visit knowing what I reviewed, why I made the decision, and what to do next - whether that is a recommendation or another path of care.",
    education: [
      {
        school: "Columbia University Vagelos College of Physicians and Surgeons",
        detail: "Doctor of Medicine, Class of 2018",
      },
      {
        school: "Washington University / B-JH / SLCH Consortium",
        detail: "Residency in Orthopaedic Surgery, 2018-2020",
      },
      {
        school: "University of Alabama at Birmingham",
        detail: "B.A. in Foreign Languages and Literatures - Spanish, Summa Cum Laude",
      },
    ],
    credentialsList: [
      {
        label: "NPI",
        value: "1235623372",
        href: "https://npiregistry.cms.hhs.gov/provider-view/1235623372",
      },
      { label: "California license", value: "A199605" },
      { label: "Status", value: "Active" },
      { label: "Specialty", value: "General practice" },
    ],
    conditions: [
      "Chronic pain",
      "Cancer-related symptoms",
      "PTSD",
      "Seizures",
      "Multiple sclerosis",
      "HIV/AIDS",
      "Severe nausea",
    ],
    highlights: [
      "Columbia-trained physician",
      "California medical license A199605",
      "Orthopaedic surgery residency background",
      "Clear, conversational telehealth visits",
    ],
  },
];

export function getDoctorBySlug(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}

export function getOtherDoctors(slug: string) {
  return doctors.filter((doctor) => doctor.slug !== slug);
}