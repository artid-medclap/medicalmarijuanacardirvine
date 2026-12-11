import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/ContactPageContent";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us | Medical Marijuana Card Irvine",
  description:
    "Contact Medical Marijuana Card Irvine by phone, email, or message. Support hours Monday-Friday, 9 AM-6 PM PST.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Medical Marijuana Card Irvine",
    description:
      "Reach our Irvine team for evaluation support, billing questions, and patient guidance.",
    url: `${SITE.url}/contact`,
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactPageContent />;
}