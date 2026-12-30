'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import logo from '@/assets/images/logo.webp';
import { nav } from '@/lib/site';

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap">
        <div className="header-bar">
          <Link href="/" className="logo" aria-label="Ariraj Consultancy, home">
            <Image src={logo} alt="" priority sizes="220px" />
          </Link>
          <nav className="nav" aria-label="Main">
            {nav.map((n) => <Link key={n.label} href={n.href}>{n.label}</Link>)}
          </nav>
          <div className="header-actions">
            <Link className="btn btn-orange btn-small" href="/#enquire">Enquire now</Link>
            <button type="button" className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
              <svg viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                <path d={open ? 'M5 5l12 12M17 5L5 17' : 'M3 7h16M3 15h16'} />
              </svg>
            </button>
          </div>
        </div>
        {open && (
          <nav id="mobile-menu" className="mobile-nav" aria-label="Mobile">
            {nav.map((n) => <Link key={n.label} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>)}
          </nav>
        )}
      </div>
    </header>
  );
}
