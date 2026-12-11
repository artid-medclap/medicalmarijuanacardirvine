export const SITE = {
  name: "Medical Marijuana Card Irvine",
  shortName: "MMJ Card Irvine",
  url: "https://medicalmarijuanacardirvine.com",
  phone: "+19493415560",
  phoneDisplay: "+1 949 341 5560",
  email: "contact@medicalmarijuanacardirvine.com",
  hours: "Monday-Friday, 9:00 AM to 6:00 PM PST",
  address: {
    line1: "19800 MacArthur Blvd Suite 300",
    city: "Irvine",
    state: "CA",
    zip: "92612",
    country: "United States",
  },
  legal: {
    hub: "/policy",
    terms: "/policy/terms-of-use",
    privacy: "/policy/privacy-policy",
    refund: "/policy/refund-policy",
    disclaimer: "/policy/disclaimer",
    mmicFaqs:
      "https://www.cdph.ca.gov/Programs/CHSI/Pages/MMICP-FAQs.aspx",
  },
} as const;

export function formatAddress(separator = ", ") {
  const { line1, city, state, zip, country } = SITE.address;
  return [line1, `${city}, ${state} ${zip}`, country].join(separator);
}
