import { SITE } from "@/data/site";
import { splitFullName, type ApplicationFormFields } from "@/lib/validation";

export function getHeallyUtmSource(): string {
  const hostname = SITE.url
    .replace(/^https?:\/\//, "")
    .replace(/\/$/, "");
  return `utm-${hostname}`;
}

function encodeHeallyPreset(payload: Record<string, unknown>): string {
  return btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export function buildHeallyPrefillUrl(fields: ApplicationFormFields): string {
  const heallyUtmSource = getHeallyUtmSource();
  const { firstName, lastName } = splitFullName(fields.fullName);

  const payload = {
    first_name: firstName,
    last_name: lastName,
    email: fields.email.trim().toLowerCase(),
    phone: fields.phone,
    state: SITE.address.state,
    state_of_evaluation: SITE.address.state,
    timezone: "PST",
    extra_data: {
      "contact[contact_type]": "Web Form",
      "product[name]": SITE.name,
      utm_source: heallyUtmSource,
    },
  };

  const preset = encodeHeallyPreset(payload);

  return `https://mymmj.getheally.com/patient_admin/prefill?redirect=sched&preset=${preset}&utm_source=${encodeURIComponent(heallyUtmSource)}`;
}

export function pushHeallyFormSubmitted(utmSource: string): void {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: "heally_Validated_Submit",
    utm_source: utmSource,
  });
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}
