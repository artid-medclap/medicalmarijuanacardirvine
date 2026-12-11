import type { Metadata } from "next";
import { LegalPolicyHub } from "@/components/legal/LegalPolicyHub";
import { POLICY_HUB } from "@/data/legal-pages";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `Policies | ${SITE.name}`,
  description:
    "View privacy, HIPAA, telehealth consent, terms, refund, accessibility, editorial, and medical disclaimer policies.",
  alternates: {
    canonical: POLICY_HUB,
  },
};

export default function PolicyHubPage() {
  return <LegalPolicyHub />;
}
