import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperiencesSection from './components/ExperiencesSection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import TestimonialsSection from './components/TestimonialsSection';
import VisitSection from './components/VisitSection';

export default function HomePage() {
  return (
    <>
      <Header />

      <main id="main-content" role="main">
        {/* 1. Hero */}
        <HeroSection />

        {/* 2. About / Brand Story */}
        <AboutSection />

        {/* 3. Signature Experiences */}
        <ExperiencesSection />

        {/* 4. Menu Highlights */}
        <MenuSection />

        {/* 5. Gallery */}
        <GallerySection />

        {/* 6. Testimonials */}
        <TestimonialsSection />

        {/* 7. Visit / Contact */}
        <VisitSection />
      </main>

      <Footer />
    </>
  );
}