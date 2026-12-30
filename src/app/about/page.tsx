import type { Metadata } from "next";
import { AboutPageContent } from "@/components/about/AboutPageContent";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us | Medical Marijuana Card Irvine",
  description:
    "Learn how Medical Marijuana Card Irvine connects patients with California-licensed physicians for private medical cannabis evaluations. We are not a dispensary or pharmacy.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Us | Medical Marijuana Card Irvine",
    description:
      "A network of licensed clinicians serving Irvine patients with private online evaluations - not a guaranteed approval or a cannabis storefront.",
    url: `${SITE.url}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutPageContent />;
}