'use client';

import Link from 'next/link';
import { useCallback, useEffect, useId, useState } from 'react';

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 769px)');
    const onChange = () => {
      if (mq.matches) closeMenu();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [closeMenu]);

  useEffect(() => {
    if (!menuOpen) return;
    const mq = window.matchMedia('(max-width: 768px)');
    if (!mq.matches) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [menuOpen]);

  return (
    <>
      {menuOpen ? (
        <div
          className="nav-backdrop"
          aria-hidden
          onClick={closeMenu}
        />
      ) : null}
      <nav id="nav" className={menuOpen ? 'nav-open' : undefined}>
        <Link href="/" className="nav-logo">
          MR
        </Link>

        <ul id={menuId} className="nav-links">
          <li>
            <a href="/#about" onClick={closeMenu}>
              About
            </a>
          </li>
          <li>
            <a href="/#results" onClick={closeMenu}>
              Accounts
            </a>
          </li>
          <li>
            <a href="/#approach" onClick={closeMenu}>
              Approach
            </a>
          </li>
          <li>
            <a href="/#experience" onClick={closeMenu}>
              Experience
            </a>
          </li>
          <li>
            <Link href="/blog" onClick={closeMenu}>
              Blog
            </Link>
          </li>
          <li>
            <a href="/#contact" onClick={closeMenu}>
              Contact
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="nav-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className="nav-menu-toggle-inner" aria-hidden>
            <span />
            <span />
            <span />
          </span>
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>
      </nav>
    </>
  );
}
