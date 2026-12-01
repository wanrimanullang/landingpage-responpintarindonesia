import React from 'react';
import { HeroSection } from '../components/hero-section';
import { LogoStrip } from '../components/logo-strip';
import { FeaturesSection } from '../components/features-section';
import { UseCasesSection } from '../components/use-cases-section';
import { PricingSection } from '../components/pricing-section';

export default function HomePage() {
  return (
    <main className="rp-home-main min-h-screen relative overflow-x-clip font-sans">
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
