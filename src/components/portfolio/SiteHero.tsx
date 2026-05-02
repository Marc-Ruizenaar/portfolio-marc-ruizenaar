'use client';

import { useCallback, useRef } from 'react';
import { ArrowIcon } from './ArrowIcon';

export function SiteHero() {
  const heroRef = useRef<HTMLElement>(null);

  const onHeroMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const hero = heroRef.current;
    if (!hero) return;
    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    hero.style.background = `radial-gradient(600px at ${x}px ${y}px, oklch(88% 0.04 262), var(--bg) 80%)`;
  }, []);

  const onHeroMouseLeave = useCallback(() => {
    const hero = heroRef.current;
    if (!hero) return;
    hero.style.background = '';
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={onHeroMouseMove}
      onMouseLeave={onHeroMouseLeave}
    >
      <div className="hero-noise" aria-hidden />
      <div className="hero-inner">
        <p className="hero-eyebrow" aria-hidden />
        <h1 className="hero-name">
          <span className="hero-name-line">Marc</span>
          <span className="hero-name-line">Ruizenaar</span>
        </h1>
        <p className="hero-tagline">
          Frontend developer. Former agency owner, passionate about innovation and technology.
        </p>
        <div className="hero-cta">
          <a href="#work" className="btn-primary">
            View Work
            <ArrowIcon />
          </a>
        </div>
      </div>
      <div className="hero-scroll-hint">
        <span>scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
