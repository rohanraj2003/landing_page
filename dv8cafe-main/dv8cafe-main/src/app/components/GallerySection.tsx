'use client';

import React, { useEffect, useRef } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const galleryImages = [
{
  src: "https://images.unsplash.com/photo-1694025379514-cce1e383a4aa",
  alt: 'Dimly lit lounge interior with amber pendant lights, plush velvet seating, warm atmospheric glow',
  span: 'tall'
},
{
  src: "https://images.unsplash.com/photo-1617822205524-879cbead41c7",
  alt: 'Handcrafted cocktail mocktail with fresh garnish on dark bar counter, amber backlit bottles',
  span: 'normal'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_151b1a0cc-1773154027164.png",
  alt: 'Cozy cafe lounge corner with exposed brick wall, dim warm lighting, intimate atmosphere',
  span: 'normal'
},
{
  src: "https://images.unsplash.com/photo-1660778461838-b922b32e12a7",
  alt: 'Sheesha hookah session with smoke clouds in dark atmospheric lounge setting',
  span: 'tall'
},
{
  src: "https://images.unsplash.com/photo-1699471574950-0b44bcbc5ca7",
  alt: 'Late night bar ambience with dark moody lighting, deep shadows, warm amber bar glow',
  span: 'normal'
},
{
  src: "https://img.rocket.new/generatedImages/rocket_gen_img_127d9da2c-1775202961472.png",
  alt: 'Continental food platter on dark slate plate, restaurant fine dining presentation',
  span: 'normal'
}];


export default function GallerySection() {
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
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = sectionRef?.current?.querySelectorAll('.reveal-up');
    elements?.forEach((el) => observer?.observe(el));

    return () => observer?.disconnect();
  }, []);

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-28 px-6 relative overflow-hidden"
      aria-labelledby="gallery-heading">
      
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 reveal-up">
          <div>
            <span className="section-eyebrow block mb-4">Visual Stories</span>
            <h2
              id="gallery-heading"
              className="section-heading"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              
              The DV8 Atmosphere
            </h2>
          </div>
          <a
            href="https://www.instagram.com/dv8.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-medium"
            aria-label="Follow DV8 on Instagram">
            
            <Icon name="CameraIcon" size={18} className="text-primary" />
            @dv8.in on Instagram
          </a>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid reveal-up delay-100">
          {galleryImages?.map((img, i) =>
          <div key={i} className="masonry-item gallery-item">
              <a
              href="https://www.instagram.com/dv8.in/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View on Instagram: ${img?.alt}`}>
              
                <AppImage
                src={img?.src}
                alt={img?.alt}
                width={400}
                height={img?.span === 'tall' ? 560 : 320}
                className="w-full object-cover rounded-sm"
                loading="lazy" />
              
                <div className="gallery-overlay rounded-sm" aria-hidden="true">
                  <div className="flex flex-col items-center gap-2">
                    <Icon name="CameraIcon" size={28} className="text-white" />
                    <span className="text-white text-xs font-bold tracking-widest uppercase">
                      @dv8.in
                    </span>
                  </div>
                </div>
              </a>
            </div>
          )}
        </div>
      </div>
    </section>);

}