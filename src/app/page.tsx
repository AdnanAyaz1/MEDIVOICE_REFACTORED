import {
  Navbar,
  HeroSection,
  StatsSection,
  LiveCounter,
  VoiceDemoSection,
  InteractivePhone,
  FeaturesSection,
  LabSection,
  HowItWorksSection,
  ImplementationSection,
  SecuritySection,
  TestimonialsSection,
  PricingSection,
  PracticeQuiz,
  TechSpecsSection,
  FAQSection,
  CTASection,
  Footer,
  InteractiveChat,
} from '@/components/landing';

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden w-full max-w-full">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <LiveCounter />
      <VoiceDemoSection />
      <InteractivePhone />
      <FeaturesSection />
      <LabSection />
      <HowItWorksSection />
      <ImplementationSection />
      <SecuritySection />
      <TestimonialsSection />
      <PricingSection />
      <PracticeQuiz />
      <TechSpecsSection />
      <FAQSection />
      <CTASection />
      <Footer />
      <InteractiveChat />
    </main>
  );
}
