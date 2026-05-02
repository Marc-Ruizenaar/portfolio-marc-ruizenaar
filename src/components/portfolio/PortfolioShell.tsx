'use client';

import { useRef, type ReactNode } from 'react';
import { usePortfolioDomEffects } from './hooks/usePortfolioDomEffects';
import { SiteNav } from './SiteNav';

export function PortfolioShell({ children }: { children: ReactNode }) {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  usePortfolioDomEffects(dotRef, ringRef);

  return (
    <>
      <div id="cursor-ring" ref={ringRef} />
      <div id="cursor-dot" ref={dotRef} />
      <SiteNav />
      {children}
    </>
  );
}
