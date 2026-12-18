export type NavItem = {
  label: string;
  href: string;
};

/** Homepage section anchors (use from any route). */
export const homeAnchors = {
  top: "/",
  apply: "/#apply",
  process: "/#process",
  whyUs: "/#why-us",
  doctors: "/#doctors",
  conditions: "/#conditions",
  pricing: "/#pricing",
  faq: "/#faq",
  benefits: "/#benefits",
} as const;

export const headerNav: NavItem[] = [
  { label: "Benefits", href: homeAnchors.benefits },
  { label: "Pricing", href: homeAnchors.pricing },
  { label: "FAQ", href: homeAnchors.faq },
  { label: "Contact Us", href: homeAnchors.whyUs },
];

/** Primary header/mobile menu. Kept as an alias for existing imports. */
export const navigation: NavItem[] = headerNav;

export const footerNav: NavItem[] = [
  { label: "Process", href: homeAnchors.process },
  { label: "Benefits", href: homeAnchors.benefits },
  { label: "FAQ", href: homeAnchors.faq },
  { label: "Price", href: homeAnchors.pricing },
];

export const footerLegalLinks: NavItem[] = [
  { label: "Terms of Use", href: "/policy/terms-of-use" },
  { label: "Privacy Policy", href: "/policy/privacy-policy" },
  { label: "Refund Policy", href: "/policy/refund-policy" },
];

export const authorNav: NavItem[] = [
  { label: "All authors", href: "/authors" },
  { label: "Camille Cabas, PharmD", href: "/authors/camille-cabas" },
  { label: "Carrie Gessler, MSN, NP-C", href: "/authors/carrie-gessler" },
];

export const policyNav: NavItem[] = [
  { label: "Privacy Policy", href: "/policy/privacy-policy" },
  { label: "HIPAA Compliance", href: "/policy/hipaa-compliance" },
  { label: "Consent for Telehealth", href: "/policy/consent-for-telehealth" },
  { label: "Terms of Use", href: "/policy/terms-of-use" },
  { label: "Refund Policy", href: "/policy/refund-policy" },
  { label: "Accessibility Statement", href: "/policy/accessibility-statement" },
  { label: "Editorial Policy", href: "/policy/editorial-policy" },
  { label: "Disclaimer", href: "/policy/disclaimer" },
];