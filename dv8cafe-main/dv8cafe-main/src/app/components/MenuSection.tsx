'use client';

import React, { useEffect, useRef } from 'react';

const menuItems = [
  {
    name: 'Caesar Salad',
    description: 'Crisp romaine, house-made Caesar dressing, shaved Parmesan, croutons',
    price: '₹320',
    category: 'Salads',
  },
  {
    name: 'Cajun Chicken Salad',
    description: 'Spiced grilled chicken, mixed greens, corn, black bean, chipotle dressing',
    price: '₹380',
    category: 'Salads',
  },
  {
    name: 'Beef Steak Salad',
    description: 'Sliced pan-seared beef, arugula, cherry tomatoes, balsamic reduction',
    price: '₹680',
    category: 'Salads',
  },
  {
    name: 'Margherita Pizza',
    description: 'San Marzano tomato, fresh mozzarella, basil, extra virgin olive oil',
    price: '₹420',
    category: 'Pizza',
  },
  {
    name: 'Alfredo Pasta Pizza',
    description: 'Creamy Alfredo base, mushrooms, spinach, roasted garlic, Parmesan',
    price: '₹480',
    category: 'Pizza',
  },
  {
    name: 'Seafood Pizza',
    description: 'Prawns, calamari, clams, herb oil, mozzarella, smoked chilli flakes',
    price: '₹680',
    category: 'Pizza',
  },
  {
    name: 'Nachos with Tangy Salsa',
    description: 'Crispy corn chips, house-made salsa, jalapeños, sour cream, gooey cheese',
    price: '₹280',
    category: 'Starters',
  },
  {
    name: 'Dynamite Shrimp',
    description: 'Crispy shrimp, spicy mayo, spring onion, sesame, lime',
    price: '₹520',
    category: 'Starters',
  },
  {
    name: 'Chicken Sausage Platter',
    description: 'Grilled sausages, mustard dip, pickled onions, toasted brioche',
    price: '₹440',
    category: 'Starters',
  },
];

export default function MenuSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = sectionRef?.current?.querySelectorAll('.reveal-up');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, var(--background), #100d0a, var(--background))' }}
      aria-labelledby="menu-heading"
    >
      {/* Decorative glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center bottom, rgba(201,136,58,0.05) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 reveal-up">
          <div>
            <span className="section-eyebrow block mb-4">Culinary Highlights</span>
            <h2
              id="menu-heading"
              className="section-heading"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              What We&apos;re Known For
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="tag-pill">₹200 – ₹1200</span>
            <a
              href="https://www.zomato.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-amber text-xs"
              aria-label="View full menu on Zomato"
            >
              View Full Menu →
            </a>
          </div>
        </div>

        {/* Desktop Grid */}
        <div
          className="hidden md:grid grid-cols-3 gap-4"
          role="list"
          aria-label="Menu highlights"
        >
          {/* BENTO AUDIT: 9 cards in 3×3 grid */}
          {/* Row 1: Caesar Salad, Cajun Chicken Salad, Beef Steak Salad */}
          {/* Row 2: Margherita Pizza, Alfredo Pasta Pizza, Seafood Pizza */}
          {/* Row 3: Nachos, Dynamite Shrimp, Chicken Sausage Platter */}
          {menuItems?.map((item, i) => (
            <div
              key={item?.name}
              className={`menu-card p-6 reveal-up delay-${Math.min((i % 3 + 1) * 100, 300)}`}
              role="listitem"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-[0.6rem] font-bold tracking-widest uppercase text-primary/70">
                  {item?.category}
                </span>
                <span className="font-display text-lg font-semibold text-primary">
                  {item?.price}
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {item?.name}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile Horizontal Scroll Strip */}
        <div className="md:hidden -mx-6 px-6 overflow-x-auto pb-4" ref={scrollRef}>
          <div className="flex gap-4" style={{ width: 'max-content' }} role="list" aria-label="Menu highlights">
            {menuItems?.map((item) => (
              <div
                key={item?.name}
                className="menu-card p-5 reveal-up"
                style={{ width: '260px', flexShrink: 0 }}
                role="listitem"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[0.6rem] font-bold tracking-widest uppercase text-primary/70">
                    {item?.category}
                  </span>
                  <span className="font-display text-lg font-semibold text-primary">
                    {item?.price}
                  </span>
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {item?.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item?.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile CTA */}
        <div className="md:hidden flex justify-center mt-8 reveal-up">
          <a
            href="https://www.zomato.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amber"
            aria-label="View full menu on Zomato"
          >
            View Full Menu on Zomato →
          </a>
        </div>
      </div>
    </section>
  );
}