'use client';

import React, { useEffect, useRef } from 'react';

const tagPills = ['Since 2022', '3rd Floor Views', 'Open Till 2 AM', 'Kozhikode Bypass'];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      {/* Background radial */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(201,136,58,0.05) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-0 lg:gap-16 items-start">

          {/* Left — Pull Quote */}
          <div className="reveal-left lg:pr-12 mb-12 lg:mb-0">
            <div className="reveal-up mb-6">
              <span className="section-eyebrow">The DV8 Story</span>
            </div>

            <blockquote
              className="font-display italic text-foreground leading-tight mb-8 reveal-up delay-100"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', fontWeight: 300 }}
            >
              "A place where the night
              <span className="text-primary"> finds its voice,</span>
              <br />
              and the ordinary
              <span className="text-muted-foreground"> fades away."</span>
            </blockquote>

            {/* Tag pills */}
            <div className="flex flex-wrap gap-2 reveal-up delay-200">
              {tagPills?.map((tag) => (
                <span key={tag} className="tag-pill">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Amber Divider */}
          <div className="hidden lg:block">
            <div className="amber-divider mx-auto" style={{ minHeight: 320 }} aria-hidden="true" />
          </div>

          {/* Right — Brand Story */}
          <div className="lg:pl-4 space-y-6 reveal-right">
            <div id="about-heading">
              <p className="text-foreground leading-relaxed" style={{ fontSize: '1.0625rem' }}>
                DV8 is not just a cafe — it&apos;s an immersive escape from the everyday. Perched on the 3rd floor of Millennial Square along Kozhikode Bypass, we&apos;ve created a sanctuary where dim lights, plush couches, and the right music conspire to make every visit unforgettable.
              </p>
            </div>

            <p className="text-muted-foreground leading-relaxed">
              Since 2022, we&apos;ve been Kozhikode&apos;s go-to destination for those who refuse to settle for the mundane. Our mixologists craft mocktails with the same precision a sommelier applies to wine — fresh ingredients, bold combinations, and a presentation that&apos;s as striking as the flavour.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              The sheesha lounge wraps you in fragrant clouds while our kitchen fires up continental classics with a twist. From crispy Dynamite Shrimp to wood-fired pizzas, every dish is built for sharing stories and making memories.
            </p>

            <p className="text-muted-foreground leading-relaxed">
              We stay open till 2 AM because the best conversations happen after midnight. Whether it&apos;s a first date, a group hangout, or a solo night out — DV8 is where Kozhikode comes alive after dark.
            </p>

            {/* Decorative stat row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              {[
                { num: '2 AM', label: 'Closing Time' },
                { num: '50+', label: 'Menu Items' },
                { num: '3F', label: 'Above the City' },
              ]?.map((stat) => (
                <div key={stat?.label} className="text-center">
                  <p className="font-display text-2xl font-semibold text-primary">{stat?.num}</p>
                  <p className="text-xs text-muted-foreground tracking-wider uppercase mt-1">{stat?.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}