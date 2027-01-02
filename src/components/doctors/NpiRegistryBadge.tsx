import { BadgeCheck } from "lucide-react";
import "./NpiRegistryBadge.css";

type NpiRegistryBadgeProps = {
  doctorName: string;
  href: string;
};

export function NpiRegistryBadge({ doctorName, href }: NpiRegistryBadgeProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="npi-registry-badge"
      aria-label={`View ${doctorName}'s NPI Registry profile`}
    >
      <BadgeCheck aria-hidden="true" />
      <span>NPI Registry</span>
    </a>
  );
}
