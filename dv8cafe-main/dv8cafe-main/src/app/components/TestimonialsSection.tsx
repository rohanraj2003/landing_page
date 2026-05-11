'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';

const testimonials = [
  {
    quote:
      'Dim lights, good music, and a comfortable setup that instantly makes you feel relaxed. The drinks were fresh, colorful, and perfectly balanced.',
    name: 'Arjun Menon',
    role: 'Kozhikode',
    initials: 'AM',
  },
  {
    quote:
      "Kids in pyjamas and us just chilling with great food and attentive staff. Somehow a combination of a club and a family resto vibe.",
    name: 'Priya Nair',
    role: 'Calicut',
    initials: 'PN',
  },
  {
    quote:
      'The nachos with tangy salsa and gooey cheese are a crowd favourite. Been back three times already and the quality never drops.',
    name: 'Roshan K.',
    role: 'Kozhikode',
    initials: 'RK',
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setActive(index);
      setIsAnimating(false);
    }, 300);
  }, [isAnimating]);

  const next = useCallback(() => {
    goTo((active + 1) % testimonials.length);
  }, [active, goTo]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5500);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.15 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const t = testimonials[active];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, var(--background), #0f0c09, var(--background))' }}
      aria-labelledby="testimonials-heading"
      aria-roledescription="carousel"
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(201,136,58,0.04) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16 reveal-up">
          <span className="section-eyebrow block mb-4">Real Voices</span>
          <h2
            id="testimonials-heading"
            className="section-heading"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            What Our Guests Say
          </h2>
        </div>

        {/* Carousel */}
        <div
          className="relative reveal-up delay-100"
          role="region"
          aria-label="Testimonials carousel"
        >
          {/* Quote mark */}
          <div className="quote-mark absolute -top-6 -left-4 select-none pointer-events-none" aria-hidden="true">
            &ldquo;
          </div>

          <div
            className="transition-opacity duration-300"
            style={{ opacity: isAnimating ? 0 : 1 }}
          >
            {/* Quote text */}
            <blockquote
              className="font-display italic text-foreground leading-snug text-center mb-10 relative z-10"
              style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 300 }}
            >
              {t.quote}
            </blockquote>

            {/* Author */}
            <div className="flex flex-col items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-primary"
                style={{ border: '1px solid rgba(201,136,58,0.3)', background: 'rgba(201,136,58,0.08)' }}
                aria-hidden="true"
              >
                {t.initials}
              </div>
              <div className="text-center">
                <p className="font-sans font-bold text-foreground text-sm tracking-wide">{t.name}</p>
                <p className="text-xs text-muted-foreground tracking-widest uppercase">{t.role}</p>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div
            className="flex items-center justify-center gap-2 mt-10"
            role="tablist"
            aria-label="Testimonial navigation"
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`carousel-dot ${i === active ? 'active' : ''}`}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === active}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}