'use client';

import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ToolsSection from '@/components/sections/ToolsSection';
import DevelopmentSection from '@/components/sections/DevelopmentSection';
import DJSection from '@/components/sections/DJSection';
import ProductionSection from '@/components/sections/ProductionSection';
import CreativeSkillsSection from '@/components/sections/CreativeSkillsSection';
import ContactSection from '@/components/sections/ContactSection';
import AnimatedSection from '@/components/portfolio/AnimatedSection';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />

      <main className="flex-grow">
        <HeroSection />

        <AnimatedSection>
          <ToolsSection />
        </AnimatedSection>

        <AnimatedSection delay={1}>
          <DevelopmentSection />
        </AnimatedSection>

        <AnimatedSection delay={2}>
          <DJSection />
        </AnimatedSection>

        <AnimatedSection delay={3}>
          <ProductionSection />
        </AnimatedSection>

        <AnimatedSection delay={4}>
          <CreativeSkillsSection />
        </AnimatedSection>

        <AnimatedSection delay={5}>
          <ContactSection />
        </AnimatedSection>
      </main>

      <Footer />
    </div>
  );
}
