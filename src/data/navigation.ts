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
} as const;

export const headerNav: NavItem[] = [
  { label: "Home", href: homeAnchors.top },
  // { label: "About Us", href: "/about" },
  { label: "How It Works", href: homeAnchors.process },
  {label:"Why Choose Us", href: homeAnchors.whyUs},
  { label: "Our Doctors", href: "/doctors" },
  { label: "Pricing", href: homeAnchors.pricing },
  { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
  // { label: "Authors", href: "/authors" },
];

/** Primary header/mobile menu. Kept as an alias for existing imports. */
export const navigation: NavItem[] = headerNav;

export const footerNav: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "How It Works", href: homeAnchors.process },
  // { label: "Why Choose Us", href: homeAnchors.whyUs },
  // { label: "Our Doctors", href: "/doctors" },
  { label: "Authors", href: "/authors" },
  { label: "Qualifying Conditions", href: homeAnchors.conditions },
  { label: "Pricing", href: homeAnchors.pricing },
  // { label: "FAQ", href: "/faq" },
  { label: "Contact Us", href: "/contact" },
  // { label: "Legal Policy", href: "/policy" },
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