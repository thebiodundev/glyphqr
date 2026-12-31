import {
  FeaturesSection,
  FinalCtaSection,
  HeroSection,
  HowItWorksSection,
  OpenSourceSection,
  TrustStrip,
} from '@/components/landing';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustStrip />
      <FeaturesSection />
      <HowItWorksSection />
      <OpenSourceSection />
      <FinalCtaSection />
    </>
  );
}
