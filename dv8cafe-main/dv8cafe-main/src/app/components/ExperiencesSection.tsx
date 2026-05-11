'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

const experiences = [
  {
    icon: 'BeakerIcon' as const,
    title: 'Mocktail Bar',
    tagline: 'Craft without compromise',
    description:
      'Our bar team handcrafts each mocktail from scratch — fresh muddled herbs, house-made syrups, and exotic fruit blends. Zero alcohol, full theatre. Watch the ritual, taste the result.',
    detail: '30+ signature recipes',
    color: 'rgba(201,136,58,0.12)',
  },
  {
    icon: 'CloudIcon' as const,
    title: 'Premium Sheesha',
    tagline: 'The art of the session',
    description:
      'Curated flavour profiles from double-apple classics to exotic fusions. Premium coals, heat management at the table, and a lounge designed for long, unhurried sessions.',
    detail: 'Flavours rotated weekly',
    color: 'rgba(201,136,58,0.08)',
  },
  {
    icon: 'FireIcon' as const,
    title: 'Bold Bites',
    tagline: 'Continental with character',
    description:
      'From wood-fired pizzas and creamy pastas to sizzling platters and shareable starters — our kitchen stays open late so your appetite never goes unanswered.',
    detail: 'Kitchen open till 1:30 AM',
    color: 'rgba(201,136,58,0.06)',
  },
];

export default function ExperiencesSection() {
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
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experiences"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      aria-labelledby="experiences-heading"
    >
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(201,136,58,0.04) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16 reveal-up">
          <span className="section-eyebrow block mb-4">What We Offer</span>
          <h2
            id="experiences-heading"
            className="section-heading"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Signature Experiences
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp, i) => (
            <article
              key={exp.title}
              className={`glass-card rounded-sm p-8 relative overflow-hidden reveal-up delay-${(i + 1) * 100}`}
              aria-label={exp.title}
            >
              {/* Scan line */}
              <div className="scan-line-amber" aria-hidden="true" />

              {/* Glow bg */}
              <div
                className="absolute inset-0 rounded-sm pointer-events-none"
                style={{ background: exp.color }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center mb-6 relative z-10"
                style={{ border: '1px solid rgba(201,136,58,0.25)', background: 'rgba(201,136,58,0.08)' }}
              >
                <Icon name={exp.icon} size={22} className="text-primary" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                <p className="section-eyebrow text-[0.6rem] mb-2">{exp.tagline}</p>
                <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                  {exp.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {exp.description}
                </p>
                <div
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-primary"
                >
                  <span
                    className="w-5 h-px"
                    style={{ background: 'var(--primary)' }}
                    aria-hidden="true"
                  />
                  {exp.detail}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}