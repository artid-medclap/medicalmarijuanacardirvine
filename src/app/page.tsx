import { HeroSection } from "@/components/home/HeroSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { DoctorsSection } from "@/components/home/DoctorsSection";
import { ConditionsSection } from "@/components/home/ConditionsSection";
import { PricingSection } from "@/components/home/PricingSection";
import { FAQSection } from "@/components/home/FAQSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProcessSection />
      <WhyChooseUs />
      <DoctorsSection />
      <ConditionsSection />
      <PricingSection />
      <FAQSection />
    </>
  );
}
