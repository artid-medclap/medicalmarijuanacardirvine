import type { Metadata } from "next";
import { DoctorsHub } from "@/components/doctors/DoctorsHub";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Doctors | Medical Marijuana Card Irvine",
  description:
    "Meet California-licensed physicians who conduct private telehealth medical marijuana evaluations for Irvine patients.",
  alternates: {
    canonical: "/doctors",
  },
  openGraph: {
    title: "Our Doctors | Medical Marijuana Card Irvine",
    description:
      "Meet Dr. Rick Rieser and Dr. Johnathan Miller, California-licensed physicians for online medical cannabis evaluations.",
    url: `${SITE.url}/doctors`,
    type: "website",
  },
};

export default function DoctorsPage() {
  return <DoctorsHub />;
}