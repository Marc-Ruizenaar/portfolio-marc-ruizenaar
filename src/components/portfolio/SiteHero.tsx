'use client';

import { useCallback, useRef } from 'react';
import { PROOF } from '@/data/profile';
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
        <p className="hero-eyebrow">Technical Customer Success</p>
        <h1 className="hero-name">
          <span className="hero-name-line">Marc</span>
          <span className="hero-name-line">Ruizenaar</span>
        </h1>
        <p className="hero-tagline">
          I stay with the account after the contract is signed. Onboarding, adoption,
          renewals, and the product conversations in between.
        </p>
        <div className="hero-cta">
          <a href="#results" className="btn-primary">
            See the accounts
            <ArrowIcon />
          </a>
          <a href="#contact" className="btn-secondary">
            Get in touch
          </a>
        </div>
        <ul className="hero-proof">
          {PROOF.map((item) => (
            <li key={item.label}>
              <span className="hero-proof-value">{item.value}</span>
              <span className="hero-proof-label">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
