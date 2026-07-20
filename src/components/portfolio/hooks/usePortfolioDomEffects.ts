'use client';

import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';

export function usePortfolioDomEffects(
  dotRef: RefObject<HTMLDivElement | null>,
  ringRef: RefObject<HTMLDivElement | null>,
) {
  const mx = useRef(0);
  const my = useRef(0);
  const rx = useRef(0);
  const ry = useRef(0);
  const rafRef = useRef(0);

  useLayoutEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer:fine)').matches) {
      return;
    }

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let moved = false;
    const pointInRect = (x: number, y: number, r: DOMRect) =>
      x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;

    const syncDarkBandCursor = () => {
      const contact = document.getElementById('contact');
      const footer = document.getElementById('site-footer');
      const x = mx.current;
      const y = my.current;
      let inside = false;
      if (contact) inside ||= pointInRect(x, y, contact.getBoundingClientRect());
      if (footer) inside ||= pointInRect(x, y, footer.getBoundingClientRect());
      if (!contact && !footer) document.body.classList.remove('dark-band-cursor');
      else document.body.classList.toggle('dark-band-cursor', inside);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mx.current = e.clientX;
      my.current = e.clientY;
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      syncDarkBandCursor();
      if (!moved) {
        moved = true;
        rx.current = e.clientX;
        ry.current = e.clientY;
        ring.style.left = `${rx.current}px`;
        ring.style.top = `${ry.current}px`;
      }
    };

    const onScrollOrResize = () => syncDarkBandCursor();

    const animate = () => {
      rx.current += (mx.current - rx.current) * 0.12;
      ry.current += (my.current - ry.current) * 0.12;
      ring.style.left = `${rx.current}px`;
      ring.style.top = `${ry.current}px`;
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
      document.body.classList.remove('dark-band-cursor');
      cancelAnimationFrame(rafRef.current);
    };
  }, [dotRef, ringRef]);

  useEffect(() => {
    const hoverables = document.querySelectorAll('a, button, .tag, .project-row, .post-row');
    const onEnter = () => document.body.classList.add('cursor-hover');
    const onLeave = () => document.body.classList.remove('cursor-hover');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });
    return () => {
      hoverables.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mouseleave', onLeave);
      });
    };
  }, []);

  useEffect(() => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const siblings = [...(el.parentElement?.children ?? [])].filter((c) =>
            c.classList.contains('reveal'),
          );
          const idx = siblings.indexOf(el);
          setTimeout(() => el.classList.add('visible'), idx * 80);
          revealObs.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));
    return () => revealObs.disconnect();
  }, []);

  useEffect(() => {
    const overlay = document.getElementById('about-overlay');
    if (!overlay) return;
    const overlayObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            overlay.classList.add('revealed');
            overlayObs.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    overlayObs.observe(overlay);
    return () => overlayObs.disconnect();
  }, []);

  useEffect(() => {
    const rows = document.querySelectorAll<HTMLElement>('.project-row, .post-row');
    const cleanups: (() => void)[] = [];

    rows.forEach((row) => {
      const onMove = (e: MouseEvent) => {
        const rect = row.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        row.style.transform = `skewX(${x * -1.5}deg)`;
      };
      const onLeave = () => {
        row.style.transform = '';
      };
      row.addEventListener('mousemove', onMove);
      row.addEventListener('mouseleave', onLeave);
      cleanups.push(() => {
        row.removeEventListener('mousemove', onMove);
        row.removeEventListener('mouseleave', onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);
}
