'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function VisitSection() {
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
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = sectionRef?.current?.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="visit"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      aria-labelledby="visit-heading"
    >
      {/* Radial glow */}
      <div
        className="absolute top-0 left-0 w-[500px] h-[500px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top left, rgba(201,136,58,0.05) 0%, transparent 65%)',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="mb-12 reveal-up">
          <span className="section-eyebrow block mb-4">Find Us</span>
          <h2
            id="visit-heading"
            className="section-heading"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Come Visit DV8
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left — Contact Details */}
          <div className="reveal-left">
            {/* Address */}
            <div className="contact-row">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{ border: '1px solid rgba(201,136,58,0.2)', background: 'rgba(201,136,58,0.06)' }}
                aria-hidden="true"
              >
                <Icon name="MapPinIcon" size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Address</p>
                <address className="not-italic text-foreground leading-relaxed text-sm">
                  3rd Floor, Millennial Square Building,<br />
                  Kozhikode Bypass, Thondayad,<br />
                  Kozhikode – 673016, Kerala
                </address>
              </div>
            </div>

            {/* Phone */}
            <div className="contact-row">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ border: '1px solid rgba(201,136,58,0.2)', background: 'rgba(201,136,58,0.06)' }}
                aria-hidden="true"
              >
                <Icon name="PhoneIcon" size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Phone</p>
                <a
                  href="tel:+919947801888"
                  className="text-foreground text-sm hover:text-primary transition-colors font-medium"
                  aria-label="Call DV8 Cafe"
                >
                  099478 01888
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="contact-row">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ border: '1px solid rgba(201,136,58,0.2)', background: 'rgba(201,136,58,0.06)' }}
                aria-hidden="true"
              >
                <Icon name="ClockIcon" size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Hours</p>
                <p className="text-foreground text-sm">
                  Monday – Sunday<br />
                  <span className="text-primary font-bold">2:00 PM – 2:00 AM</span>
                </p>
              </div>
            </div>

            {/* Instagram */}
            <div className="contact-row border-b-0">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                style={{ border: '1px solid rgba(201,136,58,0.2)', background: 'rgba(201,136,58,0.06)' }}
                aria-hidden="true"
              >
                <Icon name="CameraIcon" size={18} className="text-primary" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest uppercase text-primary mb-1">Instagram</p>
                <a
                  href="https://www.instagram.com/dv8.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground text-sm hover:text-primary transition-colors font-medium"
                  aria-label="DV8 Cafe on Instagram"
                >
                  @dv8.in
                </a>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="https://maps.google.com/?q=DV8+Cafe+Kozhikode"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-amber-solid"
                aria-label="Get directions to DV8 Cafe on Google Maps"
              >
                <Icon name="MapPinIcon" size={16} />
                Get Directions
              </a>
              <a
                href="tel:+919947801888"
                className="btn-amber"
                aria-label="Call DV8 Cafe to reserve a table"
              >
                <Icon name="PhoneIcon" size={16} />
                Call to Reserve
              </a>
            </div>
          </div>

          {/* Right — Google Maps */}
          <div className="reveal-right">
            <div
              className="relative overflow-hidden rounded-sm"
              style={{ border: '1px solid rgba(201,136,58,0.15)' }}
            >
              <iframe
                src="https://maps.google.com/maps?q=DV8+Cafe+Kozhikode+Bypass&output=embed&z=15"
                width="100%"
                height="420"
                style={{ border: 0, filter: 'grayscale(0.4) contrast(1.1) brightness(0.85)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DV8 Cafe location on Google Maps"
                aria-label="Map showing DV8 Cafe location at Millennial Square, Kozhikode Bypass"
              />
              {/* Amber corner accents */}
              <div
                className="absolute top-0 left-0 w-6 h-6 pointer-events-none"
                style={{
                  borderTop: '2px solid var(--primary)',
                  borderLeft: '2px solid var(--primary)',
                }}
                aria-hidden="true"
              />
              <div
                className="absolute bottom-0 right-0 w-6 h-6 pointer-events-none"
                style={{
                  borderBottom: '2px solid var(--primary)',
                  borderRight: '2px solid var(--primary)',
                }}
                aria-hidden="true"
              />
            </div>

            {/* Floating info card */}
            <div
              className="mt-4 p-4 rounded-sm flex items-center gap-4"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(201,136,58,0.1)',
              }}
            >
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ background: 'var(--primary)', boxShadow: '0 0 8px rgba(201,136,58,0.6)' }}
                aria-hidden="true"
              />
              <p className="text-xs text-muted-foreground">
                Located on the 3rd floor — take the elevator or stairs inside Millennial Square building, Kozhikode Bypass
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}