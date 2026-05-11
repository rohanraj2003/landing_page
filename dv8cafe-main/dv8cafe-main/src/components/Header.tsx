'use client';

import React, { useState, useEffect, useCallback } from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Link from 'next/link';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit', href: '#visit' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 60);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, menuOpen ? 400 : 0);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'navbar-scrolled py-3' : 'py-5 bg-transparent'
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group" aria-label="DV8 Cafe Home">
            <AppLogo size={32} />
            <span
              className="font-display text-2xl font-semibold tracking-[0.12em] text-foreground"
              style={{ letterSpacing: '0.18em' }}
            >
              DV8
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="nav-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#visit"
              onClick={(e) => handleNavClick(e, '#visit')}
              className="btn-amber text-xs"
              aria-label="Reserve a table at DV8 Cafe"
            >
              Reserve a Table
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-end gap-[5px] w-10 h-10 relative z-[110]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-[1.5px] bg-foreground transition-all duration-300 ${
                menuOpen ? 'w-6 rotate-45 translate-y-[6.5px]' : 'w-6'
              }`}
            />
            <span
              className={`block h-[1.5px] bg-foreground transition-all duration-300 ${
                menuOpen ? 'opacity-0 w-4' : 'w-4'
              }`}
            />
            <span
              className={`block h-[1.5px] bg-foreground transition-all duration-300 ${
                menuOpen ? 'w-6 -rotate-45 -translate-y-[6.5px]' : 'w-6'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}
        aria-hidden={!menuOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        {/* Amber glow */}
        <div
          className="absolute w-64 h-64 rounded-full pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(201,136,58,0.15) 0%, transparent 70%)',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            filter: 'blur(40px)',
          }}
        />

        <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-display text-4xl font-light italic text-foreground hover:text-primary transition-colors duration-300"
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            onClick={(e) => handleNavClick(e, '#visit')}
            className="btn-amber mt-4"
            aria-label="Reserve a table"
          >
            Reserve a Table
          </a>
        </nav>

        <p className="absolute bottom-8 text-muted-foreground text-xs tracking-widest uppercase">
          Open Till 2 AM · Kozhikode
        </p>
      </div>
    </>
  );
}