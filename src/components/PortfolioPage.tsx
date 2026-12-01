'use client';

import { AboutSection } from './portfolio/AboutSection';
import { ApproachSection } from './portfolio/ApproachSection';
import { ContactSection } from './portfolio/ContactSection';
import { ExperienceSection } from './portfolio/ExperienceSection';
import { PortfolioShell } from './portfolio/PortfolioShell';
import { MarqueeStrip } from './portfolio/MarqueeStrip';
import { ResultsSection } from './portfolio/ResultsSection';
import { SiteFooter } from './portfolio/SiteFooter';
import { SiteHero } from './portfolio/SiteHero';

export function PortfolioPage() {
  return (
    <PortfolioShell>
      <SiteHero />
      <MarqueeStrip />
      <AboutSection />
      <ResultsSection />
      <ApproachSection />
      <ExperienceSection />
      <ContactSection />
      <SiteFooter />
    </PortfolioShell>
  );
}
