import type { Metadata } from "next";
import { FAQPageContent } from "@/components/faq/FAQPageContent";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | Medical Marijuana Card Irvine",
  description:
    "Get answers about medical marijuana evaluations, recommendations, pricing, and California's Medical Marijuana Identification Card program.",
  alternates: {
    canonical: "/faq",
  },
  openGraph: {
    title: "Frequently Asked Questions | Medical Marijuana Card Irvine",
    description:
      "Learn about evaluations, recommendations, pricing, and California's Medical Marijuana Identification Card program.",
    url: `${SITE.url}/faq`,
    type: "website",
  },
};

export default function FAQPage() {
  return <FAQPageContent />;
}
