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
    name: "Bronze package",
    price: 55,
    summary: "Digital recommendation after a qualifying physician evaluation.",
    features: [
      "Instant Digital Recommendation",
      "Legal Protection",
      "Grow Up to 6 Plants",
      "Possess Up to 8 Ounces",
      "24/7 Patient Support",
    ],
  },
  {
    id: "silver",
    name: "Silver package",
    price: 99,
    summary: "Digital recommendation plus printed documentation and mailed ID.",
    highlighted: true,
    features: [
      "All Bronze Package Benefits",
      "Printed Doctor Recommendation",
      "Official Plastic ID Delivered by Mail",
      "Verified Patient Access",
    ],
  },
  {
    id: "gold",
    name: "Gold package",
    price: 199,
    summary: "Silver documentation plus grower recommendation paperwork when appropriate.",
    features: [
      "All Gold Plan Benefits",
      "Authorization to Grow Up to 99 Plants",
      "Official Grower's License Copy",
      "Plastic ID Card",
    ],
  },
];