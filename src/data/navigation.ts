
import {
  Workflow,
  HeartPulse,
  CircleHelp,
  BookOpen,
  Mail,
  ShieldCheck,
  FileText,
  Wallet,
  Accessibility,
  BookCheck,
  Info,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon?: React.ElementType;
};

export const homeAnchors = {
  top: "/",
  apply: "/#apply",
  process: "/#process",
  whyUs: "/#why-us",
  doctors: "/#doctors",
  conditions: "/#conditions",
  pricing: "/#pricing",
  faq: "/faq",
  benefits: "/#benefits",
} as const;

export const headerNav: NavItem[] = [
  // { label: "Home", href: homeAnchors.top },
  // { label: "Apply", href: homeAnchors.apply, }
  { label: "Process", href: homeAnchors.process },
  { label: "About us", href: "/about" },
  { label: " Our Doctors", href: "/doctors" },
  { label: "Contact us", href: "/contact" },
];

export const footerNav: NavItem[] = [
  // { label: "Process", href: homeAnchors.process, icon: Workflow },
  { label: "Why Us", href: homeAnchors.whyUs, icon: HeartPulse },
  { label: "Our Authors", href: "/authors", icon: BookOpen },
  { label: "FAQs", href: homeAnchors.faq, icon: CircleHelp },
  { label: "Contact Us", href: "/contact", icon: Mail },
  // { label: "Policies", href: "/policy", icon: ShieldCheck },
];

export const footerLegalLinks: NavItem[] = [
  { label: "Our Policies", href: "/policy", icon: ShieldCheck },
  { label: "Terms of Use", href: "/policy/terms-of-use", icon: FileText },
  { label: "Privacy Policy", href: "/policy/privacy-policy", icon: ShieldCheck },
  { label: "Refund Policy", href: "/policy/refund-policy", icon: Wallet },
  {
    label: "Accessibility Statement",
    href: "/policy/accessibility-statement",
    icon: Accessibility,
  },
  { label: "Editorial Policy", href: "/policy/editorial-policy", icon: BookCheck },
  { label: "Disclaimer", href: "/policy/disclaimer", icon: Info },
];
