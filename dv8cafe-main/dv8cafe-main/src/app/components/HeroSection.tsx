'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (!sectionRef.current) return;
      const scrollY = window.scrollY;
      const imgEl = sectionRef.current.querySelector('.hero-parallax') as HTMLElement;
      if (imgEl) {
        imgEl.style.transform = `scale(1.1) translateY(${scrollY * 0.3}px)`;
      }
    };
    window.addEventListener('scroll', handleParallax, { passive: true });
    return () => window.removeEventListener('scroll', handleParallax);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex flex-col justify-end overflow-hidden"
      aria-label="Hero section">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="https://img.rocket.new/generatedImages/rocket_gen_img_136ce9bb2-1772055015527.png"
          alt="Atmospheric dark lounge interior with dim amber lighting and plush seating, deep shadows, warm candlelight glow"
          fill
          priority
          className="object-cover hero-parallax"
          sizes="100vw" />
        
        {/* Deep overlay gradient */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background: 'linear-gradient(to top, rgba(13,11,9,0.97) 0%, rgba(13,11,9,0.75) 40%, rgba(13,11,9,0.45) 70%, rgba(13,11,9,0.3) 100%)'
          }} />
        
        {/* Side vignette */}
        <div
          className="absolute inset-0 z-[1]"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 40%, rgba(13,11,9,0.6) 100%)'
          }} />
        
        {/* Grain noise */}
        <div className="grain-overlay z-[2]" aria-hidden="true" />
      </div>

      {/* Amber glow orbs */}
      <div
        className="amber-orb pulse-glow z-[1]"
        style={{ width: 500, height: 500, top: '15%', left: '-8%' }}
        aria-hidden="true" />
      
      <div
        className="amber-orb pulse-glow-slow z-[1]"
        style={{ width: 380, height: 380, bottom: '20%', right: '-5%' }}
        aria-hidden="true" />
      
      <div
        className="amber-orb z-[1]"
        style={{
          width: 200,
          height: 200,
          top: '40%',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 0.4,
          filter: 'blur(80px)'
        }}
        aria-hidden="true" />
      

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-40 w-full">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8 reveal-up is-visible">
          <span className="section-eyebrow">Kozhikode, Kerala</span>
          <span className="w-12 h-px bg-primary/40" />
          <span className="section-eyebrow opacity-60">Est. 2022</span>
        </div>

        {/* Main headline */}
        <h1 className="font-display text-foreground mb-6 reveal-up is-visible delay-100">
          <span
            className="block font-light italic leading-none"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', letterSpacing: '-0.02em' }}>
            
            Deviate from
          </span>
          <span
            className="block font-semibold leading-none"
            style={{ fontSize: 'clamp(3.5rem, 10vw, 9rem)', letterSpacing: '-0.02em', color: 'var(--primary)' }}>
            
            the ordinary.
          </span>
        </h1>

        {/* Subline */}
        <p
          className="font-sans text-muted-foreground leading-relaxed mb-10 max-w-lg reveal-up is-visible delay-200"
          style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.1rem)' }}>
          
          Handcrafted mocktails. Bold bites. Unforgettable nights —{' '}
          <span className="text-primary font-bold">open till 2 AM.</span>
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-4 reveal-up is-visible delay-300">
          <a href="#menu" className="btn-amber-solid" aria-label="Explore DV8 menu">
            Explore Menu
          </a>
          <a href="#about" className="btn-amber" aria-label="Read our story">
            Our Story
          </a>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 opacity-40 reveal-up is-visible delay-500">
          <span className="text-xs tracking-widest uppercase text-foreground rotate-90 origin-center">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-primary/60 to-transparent" />
        </div>
      </div>

      {/* Bottom amber line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px z-10"
        style={{ background: 'linear-gradient(to right, transparent, rgba(201,136,58,0.3), transparent)' }}
        aria-hidden="true" />
      
    </section>);

}