export type BenefitCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  size: "large" | "small";
};

export const benefitCards: BenefitCard[] = [
  {
    id: "legal-protection",
    title: "Legal Protection",
    description:
      "Stay protected under California's medical marijuana laws when using cannabis for approved medical purposes.",
    image: "/images/benefit-legal.webp",
    imageAlt: "Legal documentation for medical cannabis patient protections",
    size: "large",
  },
  {
    id: "possession-limits",
    title: "Higher Possession Limits",
    description:
      "Medical patients may carry larger amounts than recreational limits allow under California law.",
    image: "/images/benefit-storage.webp",
    imageAlt: "Organized storage for medical cannabis products",
    size: "small",
  },
  {
    id: "stronger-products",
    title: "Access to Stronger Products",
    description:
      "Licensed dispensaries may offer formulations and potencies oriented toward medical patient needs.",
    image: "/images/benefit-products.webp",
    imageAlt: "Medical products discussed with a healthcare professional",
    size: "small",
  },
  {
    id: "home-cultivation",
    title: "Home Cultivation",
    description:
      "Grow up to 6 mature or 12 immature plants at home, where permitted under California medical cannabis rules.",
    image: "/images/benefit-cultivation.webp",
    imageAlt: "Home cultivation of medicinal plants",
    size: "large",
  },
  {
    id: "priority-access",
    title: "Priority Access",
    description:
      "Many dispensaries prioritize medical patients for consultations, pickup, and dedicated support lines.",
    image: "/images/benefit-reception.webp",
    imageAlt: "Patient greeted at a medical service reception desk",
    size: "small",
  },
  {
    id: "lower-age",
    title: "Lower age",
    description:
      "Patients 18 and older may qualify for a medical evaluation; minors require appropriate guardian consent and clinical review.",
    image: "/images/benefit-consultation.webp",
    imageAlt: "Doctor speaking with a patient during a consultation",
    size: "small",
  },
];

export const largeBenefitCards = benefitCards.filter((card) => card.size === "large");
export const smallBenefitCards = benefitCards.filter((card) => card.size === "small");