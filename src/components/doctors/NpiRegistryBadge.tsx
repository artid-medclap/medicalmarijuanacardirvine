import { BadgeCheck, Check } from "lucide-react";
import "./NpiRegistryBadge.css";

export function NpiRegistryBadge() {
  return (
    <span className="npi-registry-badge">
      <span className="npi-registry-badge__mark" aria-hidden="true">
        <BadgeCheck className="npi-registry-badge__seal" />
        <Check className="npi-registry-badge__check" />
      </span>
      <span>NPI Verified</span>
    </span>
  );
}
