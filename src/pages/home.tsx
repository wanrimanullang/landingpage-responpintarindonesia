import React from 'react';
import { HeroSection } from '../components/hero-section';
import { LogoStrip } from '../components/logo-strip';
import { FeaturesSection } from '../components/features-section';
import { UseCasesSection } from '../components/use-cases-section';
import { PricingSection } from '../components/pricing-section';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#07090A] text-white relative overflow-x-clip font-sans selection:bg-[#3EE0A1]/20 selection:text-[#3EE0A1]">
      <div className="relative z-10 w-full">
        <HeroSection />
        <LogoStrip />
        <FeaturesSection />
        <UseCasesSection />
        <PricingSection />
      </div>
    </main>
  );
}
