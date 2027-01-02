import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerLegalLinks, footerNav } from "@/data/navigation";
import { SITE, formatAddress } from "@/data/site";
import { Container } from "@/components/layout/Container";
import "./Footer.css";

const copyrightDomain = new URL(SITE.url).hostname;

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__grid">
          <div className="site-footer__brand min-w-0">
            <Link href="/" className="footer-brand" aria-label={SITE.name}>
              <span className="footer-brand__mark">
                <Image
                  src="/images/Icon.png"
                  alt=""
                  width={120}
                  height={120}
                  className="footer-brand__mark-image"
                />
              </span>
              <span className="footer-brand__text">
                <span className="footer-brand__name">Medical Marijuana Card</span>
                <span className="footer-brand__accent">Irvine</span>
              </span>
            </Link>
            <Image
              src="/images/footer-brand-lockup.png"
              alt=""
              width={490}
              height={266}
              className="site-footer__brand-image"
            />
          </div>

          <div className="site-footer__column min-w-0">
            <h2 className="site-footer__heading">Resources</h2>

            <ul className="site-footer__links" role="list">
              {footerNav.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="site-footer__link">
                      {Icon && (
                        <Icon
                          size={17}
                          strokeWidth={1.8}
                          className="site-footer__icon"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

      
          <div className="site-footer__column site-footer__legal min-w-0">
            <h2 className="site-footer__heading">Legal</h2>

            <ul className="site-footer__links" role="list">
              {footerLegalLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link href={item.href} className="site-footer__link">
                      {Icon && (
                        <Icon
                          size={17}
                          strokeWidth={1.8}
                          className="site-footer__icon"
                          aria-hidden="true"
                        />
                      )}
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>

          </div>

             <div className="site-footer__column min-w-0">
            <h2 className="site-footer__heading">Involvement</h2>
            <ul className="site-footer__contact" role="list">
              <li>
                <a href={`tel:${SITE.phone}`} className="site-footer__contact-row">
                  <Phone className="site-footer__contact-icon" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="site-footer__contact-row">
                  <Mail className="site-footer__contact-icon" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE.email}</span>
                </a>
              </li>
              <li>
                <span className="site-footer__contact-row">
                  <MapPin className="site-footer__contact-icon" strokeWidth={1.75} aria-hidden="true" />
                  <span>{formatAddress()}</span>
                </span>
              </li>
            </ul>
          </div>

        </div>

        <div className="site-footer__bar !mt-4">
          <p className="site-footer__copyright ">
             This website does not sell medicine nor controlled substances. It is a network of doctors
            and nurse practitioners, not a pharmacy / dispensary.
           <span className="!mt-3">All Rights Reserved {copyrightDomain} ©2027.</span> 
          </p>
        </div>
      </Container>
    </footer>
  );
}