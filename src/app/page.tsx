import { HeroSection } from "@/components/home/HeroSection";
import { TrustIndicators } from "@/components/home/TrustIndicators";
import { ProcessSection } from "@/components/home/ProcessSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { ConditionsSection } from "@/components/home/ConditionsSection";
import { DoctorsConsultSection } from "@/components/home/DoctorsConsultSection";
import { AboutMmjIrvineSection } from "@/components/home/AboutMmjIrvineSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { IrvineLawsSection } from "@/components/home/IrvineLawsSection";
import {FAQSection} from "@/components/home/FAQSection";
import {ContactSection} from "@/components/home/ContactSection";

export default function HomePage() {
  return (
    <div className="home-page">
      <HeroSection />
      <TrustIndicators />
      <ProcessSection />
      <BenefitsSection />
      <ConditionsSection />
      <DoctorsConsultSection />
      <AboutMmjIrvineSection />
      <WhyChooseUsSection />
      <PricingSection />
      <IrvineLawsSection />
      <FAQSection/>
    </div>
  );
}
