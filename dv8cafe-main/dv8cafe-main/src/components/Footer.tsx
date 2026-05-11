import React from 'react';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';


export default function Footer() {
  return (
    <footer
      className="border-t border-primary/20 bg-background pt-16 pb-8 px-6 relative overflow-hidden"
      role="contentinfo"
    >
      {/* Amber top border glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px pointer-events-none"
        style={{ background: 'linear-gradient(to right, transparent, var(--primary), transparent)' }}
      />
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <AppLogo size={36} />
              <span className="font-display text-2xl font-semibold tracking-[0.18em] text-foreground">
                DV8
              </span>
            </div>
            <p className="font-display text-lg italic text-muted-foreground leading-snug max-w-[200px]">
              Deviate from the ordinary.
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-[220px]">
              3rd Floor, Millennial Square, Kozhikode Bypass, Kerala
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="section-eyebrow mb-5">Quick Links</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'About DV8', href: '#about' },
                { label: 'Experiences', href: '#experiences' },
                { label: 'Menu', href: '#menu' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Visit Us', href: '#visit' },
              ]?.map((link) => (
                <li key={link?.label}>
                  <a
                    href={link?.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 font-medium"
                  >
                    {link?.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours + Social */}
          <div>
            <h3 className="section-eyebrow mb-5">Opening Hours</h3>
            <div className="flex flex-col gap-2 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Monday – Sunday</span>
                <span className="text-foreground font-medium">2:00 PM – 2:00 AM</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Kitchen closes</span>
                <span className="text-foreground font-medium">1:30 AM</span>
              </div>
            </div>

            <h3 className="section-eyebrow mb-4">Social</h3>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/dv8.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors duration-300"
                aria-label="DV8 Cafe on Instagram"
              >
                <Icon name="CameraIcon" size={18} className="text-primary" />
                @dv8.in
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © 2025 DV8 Cafe, Kozhikode. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors font-medium">
              Privacy
            </a>
            <a href="#" className="text-xs text-muted-foreground hover:text-foreground transition-colors font-medium">
              Terms
            </a>
            <a
              href="https://www.instagram.com/dv8.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Icon name="CameraIcon" size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}