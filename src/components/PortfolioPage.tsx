'use client';

import { AboutSection } from './portfolio/AboutSection';
import { ContactSection } from './portfolio/ContactSection';
import { ExperienceSection } from './portfolio/ExperienceSection';
import { PortfolioShell } from './portfolio/PortfolioShell';
import { MarqueeStrip } from './portfolio/MarqueeStrip';
import { SiteFooter } from './portfolio/SiteFooter';
import { SiteHero } from './portfolio/SiteHero';
import { WorkSection } from './portfolio/WorkSection';

export function PortfolioPage() {
  return (
    <PortfolioShell>
      <SiteHero />
      <MarqueeStrip />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <ContactSection />
      <SiteFooter />
    </PortfolioShell>
  );
}
