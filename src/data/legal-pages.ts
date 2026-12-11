export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalPage = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    eyebrow: "Your information",
    summary: "How information is collected, used, and protected when you use this website.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Information we collect", paragraphs: ["We may collect contact details and health-related information that you voluntarily provide through forms, appointment requests, calls, or email. We may also collect basic device, browser, referral, and usage information."] },
      { heading: "How information is used", paragraphs: ["Information is used to respond to inquiries, arrange evaluations, provide requested services, improve the website, maintain security, and meet applicable legal and professional obligations."] },
      { heading: "Sharing information", paragraphs: ["Information may be shared with participating licensed professionals, service providers that support operations, and parties when required by law or authorized by you. We do not sell personal information for advertising."] },
      { heading: "Your choices", paragraphs: ["You may ask to access, correct, or delete applicable information by contacting us. Certain records may need to be retained to comply with healthcare, tax, licensing, or other legal requirements."] },
      { heading: "Contact", paragraphs: ["For privacy questions or requests, contact contact@medicalmarijuanacardirvine.com or call +1 949 341 5560."] },
    ],
  },
  {
    slug: "hipaa-compliance",
    title: "HIPAA Compliance",
    eyebrow: "Privacy and security",
    summary: "How privacy protections apply to protected health information on this platform.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Protected health information", paragraphs: ["Protected health information may include information you provide during a telehealth consultation, in a secure form, or through other communications with a licensed healthcare provider."] },
      { heading: "Administrative safeguards", paragraphs: ["Clinician and operational partners are expected to use reasonable administrative, physical, and technical safeguards, including role-based access, staff training, authentication controls, and incident procedures."] },
      { heading: "Permitted uses", paragraphs: ["Health information is used or disclosed for treatment, payment, healthcare operations, and where otherwise permitted or required by applicable law."] },
      { heading: "Patient rights", paragraphs: ["Applicable patients may request access to or amendment of records, an accounting of certain disclosures, restrictions on specific uses, confidential communications, and a copy of a notice of privacy practices."] },
      { heading: "Questions", paragraphs: ["Submit privacy or security questions through our contact page or call +1 949 341 5560."] },
    ],
  },
  {
    slug: "consent-for-telehealth",
    title: "Consent for Telehealth",
    eyebrow: "Before your visit",
    summary: "Important information about receiving an evaluation through a remote telehealth visit.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Nature of telehealth", paragraphs: ["Telehealth uses secure audio or video technology to conduct some or all of an evaluation when an in-person visit is not required. You may decline telehealth and choose an alternative available service."] },
      { heading: "Benefits and limitations", paragraphs: ["Potential benefits include convenience and access. Limitations may include reduced control over the technology environment, possible interruptions, and the clinician's inability to perform a physical examination that would otherwise be performed in person."] },
      { heading: "Technology and privacy", paragraphs: ["Use a private location and a trusted device and network. Although reasonable safeguards are used, no internet communication or storage system can be guaranteed completely secure."] },
      { heading: "Your consent", paragraphs: ["By requesting or participating in a telehealth evaluation, you acknowledge the described benefits and limitations and consent to remote communication for care. Consent may be withdrawn before the visit is performed, subject to applicable law."] },
      { heading: "Emergencies", paragraphs: ["Telehealth is not for emergencies. Call 911 or go to the nearest emergency department if you believe you are experiencing a medical emergency."] },
    ],
  },
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    eyebrow: "Website terms",
    summary: "Terms that govern access to and use of this website and its educational content.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Acceptance", paragraphs: ["By accessing or using this website, you agree to these Terms of Use and applicable laws. If you do not agree, do not use the website."] },
      { heading: "Permitted use", paragraphs: ["The website is provided for lawful informational use and for learning about possible evaluation services. You may not misuse the website, disrupt access, scrape protected systems, or provide false information."] },
      { heading: "No guarantee", paragraphs: ["Submission of an application or completion of a consultation does not guarantee eligibility, a physician recommendation, a card, or a particular outcome. Every decision is made independently by the evaluating licensed professional."] },
      { heading: "Intellectual property", paragraphs: ["Website text, branding, graphics, and software are owned or licensed by the applicable owner and may not be reused without written permission, except as allowed by law."] },
      { heading: "Changes", paragraphs: ["We may update these terms at any time. The date above indicates the latest revision. Continued use after a revision constitutes acceptance of the revised terms."] },
    ],
  },
  {
    slug: "refund-policy",
    title: "Refund Policy",
    eyebrow: "Payments and eligibility",
    summary: "General payment and refund terms for medical marijuana evaluation services.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Eligibility refunds", paragraphs: ["A refund may be available if a licensed clinician determines that you are not eligible or has not issued a recommendation, subject to the service terms shown at checkout."] },
      { heading: "After a recommendation", paragraphs: ["Fees are generally non-refundable after a consultation is completed and a recommendation has been issued. This does not affect rights that cannot legally be waived."] },
      { heading: "Processing", paragraphs: ["Approved refunds are normally returned to the original payment method. Processing times depend on the payment provider and financial institution."] },
      { heading: "Requests", paragraphs: ["To request a refund or resolve a charge, contact +1 949 341 5560 or email contact@medicalmarijuanacardirvine.com. Include your name, appointment date, and reason for the request."] },
    ],
  },
  {
    slug: "accessibility-statement",
    title: "Accessibility Statement",
    eyebrow: "Inclusive access",
    summary: "Our commitment to making this website usable for people of different abilities.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Our commitment", paragraphs: ["We aim to maintain a website that is perceivable, operable, understandable, and robust for users with a wide range of abilities."] },
      { heading: "Accessibility features", paragraphs: ["The website uses semantic structure, keyboard-operable controls, visible focus states, text alternatives where applicable, and responsive layouts."] },
      { heading: "Known limitations", paragraphs: ["Some third-party content or older linked resources may not fully meet current accessibility standards. We review issues as they are identified and prioritize barriers that affect core tasks."] },
      { heading: "Feedback", paragraphs: ["If you encounter an accessibility barrier, email contact@medicalmarijuanacardirvine.com or call +1 949 341 5560. Please include the page and a description of the difficulty."] },
    ],
  },
  {
    slug: "editorial-policy",
    title: "Editorial Policy",
    eyebrow: "Content standards",
    summary: "How health, legal, and service information is researched, reviewed, and maintained.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Purpose", paragraphs: ["Our content is intended to provide general educational information and explain the online evaluation process. It is not a substitute for individualized medical or legal advice."] },
      { heading: "Sources", paragraphs: ["Editorial topics should be supported by authoritative sources, including applicable California agencies, peer-reviewed literature, and recognized professional guidance."] },
      { heading: "Review", paragraphs: ["Health and policy content is reviewed for accuracy, clarity, and relevance before publication and when laws or clinical guidance materially change."] },
      { heading: "Corrections", paragraphs: ["If a reader identifies a possible factual error, the editorial team will investigate the concern and update inaccurate or unclear information promptly."] },
    ],
  },
  {
    slug: "disclaimer",
    title: "Medical Disclaimer",
    eyebrow: "Important notice",
    summary: "Limitations on website content and the information provided through this service.",
    updated: "December 7, 2026",
    sections: [
      { heading: "Educational information", paragraphs: ["Content on this website is for educational purposes only and does not provide diagnosis, treatment, or a patient-specific recommendation."] },
      { heading: "Professional evaluation", paragraphs: ["A licensed healthcare professional must determine whether an evaluation or recommendation is appropriate after considering an individual's circumstances and applicable law. Eligibility is never guaranteed."] },
      { heading: "Emergency care", paragraphs: ["Do not use this website or telehealth messaging for urgent or emergency symptoms. Call 911 or seek emergency care when appropriate."] },
      { heading: "Cannabis and law", paragraphs: ["Cannabis remains illegal under federal law. California laws and restrictions may change. It is the responsibility of users to understand and comply with applicable laws."] },
    ],
  },
];

export const POLICY_HUB = "/policy";

export function policyHref(slug: string) {
  return `${POLICY_HUB}/${slug}`;
}

export function getLegalPage(slug: string) {
  return legalPages.find((page) => page.slug === slug);
}
