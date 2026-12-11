import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import { SITE, formatAddress } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="bg-surface py-16 sm:py-20">
      <Container>
        <SectionHeading
          title="Contact Medical Marijuana Card Irvine"
          description="Reach the team by phone or email during published support hours, or start your evaluation online."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <Card className="p-6">
            <Phone className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-semibold text-text">Phone</h3>
            <a href={`tel:${SITE.phone}`} className="mt-2 block text-sm text-primary hover:underline">
              {SITE.phoneDisplay}
            </a>
          </Card>
          <Card className="p-6">
            <Mail className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-semibold text-text">Email</h3>
            <a href={`mailto:${SITE.email}`} className="mt-2 block break-all text-sm text-primary hover:underline">
              {SITE.email}
            </a>
          </Card>
          <Card className="p-6">
            <MapPin className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-semibold text-text">Address</h3>
            <p className="mt-2 text-sm leading-6 text-text-muted">{formatAddress()}</p>
          </Card>
          <Card className="p-6">
            <Clock3 className="h-5 w-5 text-primary" aria-hidden="true" />
            <h3 className="mt-4 font-semibold text-text">Support hours</h3>
            <p className="mt-2 text-sm leading-6 text-text-muted">{SITE.hours}</p>
          </Card>
        </div>
        <div className="mt-10 flex justify-center">
          <Button href="#apply">Get Your Medical Marijuana Card</Button>
        </div>
      </Container>
    </section>
  );
}
