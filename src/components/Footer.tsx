import { MapPin, Phone, Instagram, ArrowUp } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { scrollToSection } from '../utils/scroll';

interface FooterProps {
  onNavigateHome: () => void;
}

export function Footer({ onNavigateHome }: FooterProps) {
  return (
    <footer className="border-t border-accent/25 bg-brand-deep pb-24 pt-14 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-10 md:grid-cols-12">
          {/* Brand Column with Transparent Gold Logo */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <img
                src="/images/logo-emblem.webp"
                alt={BRAND.name}
                loading="lazy"
                decoding="async"
                className="h-16 w-16 shrink-0 rounded-full object-cover shadow-md"
              />
              <div>
                <h3 className="font-serif text-xl font-semibold text-white">{BRAND.name}</h3>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent-light">
                  {BRAND.tagline} • {BRAND.city}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/75">
              Led by {BRAND.founder} — Tent House, Flower Decoration, Special Entry &amp; Effects,
              Catering, Light Music/DJ, Photography &amp; Videography, Mehandi, Make-up &amp;
              Melody&apos;s Program.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-light">
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={onNavigateHome}
                  className="hover:text-accent-light"
                >
                  Home
                </button>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('services');
                  }}
                  className="hover:text-accent-light"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#packages"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('packages');
                  }}
                  className="hover:text-accent-light"
                >
                  Packages
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('gallery');
                  }}
                  className="hover:text-accent-light"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a
                  href="#brochures"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection('brochures');
                  }}
                  className="hover:text-accent-light"
                >
                  Brochures
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-accent-light">
              Studio & Enquiries
            </h4>
            <ul className="mt-4 space-y-3 text-xs leading-relaxed text-white/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <span>
                  {BRAND.addressLine1} {BRAND.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-accent-light" />
                <a href={BRAND.phoneHref} className="font-semibold text-white hover:text-accent-light">
                  {BRAND.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-accent-light" />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent-light"
                >
                  {BRAND.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-white/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name}, {BRAND.city}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={onNavigateHome}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/85 transition-colors hover:border-accent hover:text-accent-light"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
