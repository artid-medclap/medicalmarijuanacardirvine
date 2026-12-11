import type { Metadata } from "next";
import { AuthorsHub } from "@/components/authors/AuthorsHub";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Authors | Medical Marijuana Card Irvine",
  description:
    "Meet the pharmacists and nurse practitioners who research and write patient education for Medical Marijuana Card Irvine.",
  alternates: {
    canonical: "/authors",
  },
  openGraph: {
    title: "Authors | Medical Marijuana Card Irvine",
    description:
      "Meet Camille Cabas, PharmD, and Carrie Gessler, MSN, NP-C, our medical education authors.",
    url: `${SITE.url}/authors`,
    type: "website",
  },
};

export default function AuthorsPage() {
  return <AuthorsHub />;
}