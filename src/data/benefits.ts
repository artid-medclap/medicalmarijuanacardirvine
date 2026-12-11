export type Benefit = {
  title: string;
  description: string;
  icon: "scale" | "stethoscope" | "user" | "video" | "lock" | "receipt";
};

export const benefits: Benefit[] = [
  {
    title: "Medical Recommendation Under California Law",
    description:
      "A physician's recommendation may support lawful medical cannabis use in California after an individualized evaluation. It is not a county-issued identification card.",
    icon: "scale",
  },
  {
    title: "Physician-Guided Evaluation",
    description:
      "Licensed California healthcare professionals review your history and symptoms before determining whether a recommendation is appropriate.",
    icon: "stethoscope",
  },
  {
    title: "Personalized Medical Guidance",
    description:
      "Your evaluation focuses on your health needs. Eligibility and any recommendation are determined by the treating professional, not by a website checklist.",
    icon: "user",
  },
  {
    title: "Convenient Online Consultations",
    description:
      "Complete your application and meet with a licensed professional through a remote evaluation, without traveling to an in-person clinic.",
    icon: "video",
  },
  {
    title: "Patient Privacy",
    description:
      "Consultations are conducted privately. Personal and medical details are collected only to support your evaluation and related service communications.",
    icon: "lock",
  },
  {
    title: "Potential Medical Patient Tax Benefits",
    description:
      "California may exempt certain medicinal cannabis retail purchases from sales and use tax for patients who present a valid county-issued MMIC. A physician recommendation alone is not an MMIC.",
    icon: "receipt",
  },
];
