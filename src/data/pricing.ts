export type PricingPlan = {
  id: "bronze" | "silver" | "gold";
  name: string;
  price: number;
  summary: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "bronze",
    name: "Bronze Package",
    price: 55,
    summary: "Digital recommendation after a qualifying physician evaluation.",
    features: [
      "Instant digital recommendation, if you qualify",
      "Information on California medical cannabis protections",
      "Patient support during the evaluation process",
    ],
  },
  {
    id: "silver",
    name: "Silver Package",
    price: 99,
    summary: "Digital recommendation plus printed documentation and mailed ID.",
    highlighted: true,
    badge: "Most requested",
    features: [
      "All Bronze package inclusions",
      "Printed physician recommendation",
      "Plastic patient ID mailed after approval (typically 10-12 business days)",
      "Patient support during the evaluation process",
    ],
  },
  {
    id: "gold",
    name: "Gold Package",
    price: 199,
    summary: "Silver documentation plus grower recommendation paperwork when appropriate.",
    features: [
      "All Silver package inclusions",
      "Grower recommendation documentation, when the physician determines it is appropriate",
      "Printed documentation included with the package",
      "Patient support during the evaluation process",
    ],
  },
];
