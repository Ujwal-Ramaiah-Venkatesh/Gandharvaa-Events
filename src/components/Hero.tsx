import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Users, MapPin } from 'lucide-react';
import { BRAND } from '../data/siteData';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section
      id="home"
      className="hero-viewport relative flex w-full flex-col justify-between overflow-hidden bg-brand-deep"
    >
      {/* Desktop/Tablet Rich Twilight Indigo Architectural Backdrop (no blurry full-bleed stretch) */}
      <div
        aria-hidden="true"
        className="hidden md:block md:absolute md:inset-0 bg-[radial-gradient(ellipse_at_top_right,#261E54_0%,#111E3D_48%,#0B1526_100%)]"
      />
      <div
        aria-hidden="true"
        className="hidden md:block md:absolute md:-left-24 md:top-16 md:h-96 md:w-96 md:rounded-full md:bg-accent/15 md:blur-3xl"
      />

      {/* Mobile Art-Directed Crisp Vertical Mandapa Background (native portrait aspect, high clarity) */}
      <img
        src="/images/hero-mobile.jpg"
        alt="Gandharvaa Events Royal Temple Mandapa in Davangere"
        className="absolute inset-0 h-full w-full object-cover object-center brightness-[1.06] contrast-[1.05] saturate-[1.06] md:hidden"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-brand-deep/25 via-transparent to-brand-deep/75 md:hidden"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-6 sm:px-6 md:py-10">
        <div className="grid w-full grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-10">
          {/* Left / Mobile Center Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mx-auto w-full max-w-xl rounded-2xl border border-accent/50 bg-brand-deep/50 px-5 py-6 text-center shadow-2xl backdrop-blur-sm md:col-span-6 md:mx-0 md:max-w-none md:border-0 md:bg-transparent md:px-0 md:py-0 md:text-left md:shadow-none md:backdrop-blur-none"
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-accent/45 bg-white/10 px-3 py-1 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-accent-light" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent-light">
                {BRAND.city} • Karnataka
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Sacred Mandapas.{' '}
              <span className="block italic font-medium text-accent-light sm:mt-1">
                Timeless Celebrations.
              </span>
            </h1>

            <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/95 sm:mt-4 sm:text-xs">
              Weddings • Temple Mandapas • Floral Stages • Catering • Chappara
            </p>

            <p className="mt-3 hidden max-w-lg text-sm leading-relaxed text-white/80 md:block md:text-base">
              Bespoke wedding architecture, traditional Karnataka rituals, corporate galas, and
              seamless hospitality crafted with precision in {BRAND.city}.
            </p>

            <div className="mt-6 flex w-full flex-col gap-3 sm:mt-7 sm:flex-row sm:justify-center md:justify-start">
              <a
                href="#packages"
                className="group inline-flex items-center justify-center gap-2 rounded-md border border-accent-light/60 bg-accent px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-brand-deep shadow-gold-glow transition-all hover:bg-accent-light sm:px-7"
              >
                <span>View Packages</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <button
                type="button"
                onClick={onOpenBooking}
                className="group inline-flex items-center justify-center gap-2 rounded-md border border-white/40 bg-white/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm transition-all hover:border-accent-light hover:bg-brand/85 sm:px-7"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4 text-accent-light transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>

          {/* Right Column (md+): Sharp, Unstretched 3-Frame Premium Portfolio Mosaic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="hidden md:col-span-6 md:grid md:grid-cols-12 md:gap-3.5"
          >
            {/* Tall Left Portrait Frame — Royal Temple Mandapa */}
            <div className="group relative col-span-7 overflow-hidden rounded-2xl border border-accent/45 bg-brand-deep shadow-2xl">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/hero-mobile.jpg"
                  alt="Eight-Pillar Carved Temple Mandapa in Davangere"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/40 to-transparent p-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light">
                  Sacred Muhurtham
                </span>
                <p className="font-serif text-lg font-semibold text-white">
                  Carved Temple Mandapa
                </p>
              </div>
            </div>

            {/* Right Stacked Pair — Blush Floral Stage & Royal Entry */}
            <div className="col-span-5 grid grid-rows-2 gap-3.5">
              <div className="group relative min-h-0 overflow-hidden rounded-2xl border border-accent/40 bg-brand-deep shadow-xl">
                <img
                  src="/images/stage-blush-slats.jpg"
                  alt="Blush Rose and Slatted Wood Reception Stage"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/30 to-transparent p-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    Evening Gala
                  </span>
                  <p className="font-serif text-sm font-semibold text-white">
                    Floral Reception Stages
                  </p>
                </div>
              </div>

              <div className="group relative min-h-0 overflow-hidden rounded-2xl border border-accent/40 bg-brand-deep shadow-xl">
                <img
                  src="/images/entry-royal-dancers.jpg"
                  alt="Aalavattam and Brass Deepa Couple Entry"
                  className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/30 to-transparent p-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-accent-light">
                    Grand Welcome
                  </span>
                  <p className="font-serif text-sm font-semibold text-white">
                    Aalavattam Royal Entry
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Desktop/Tablet Bottom Trust Bar — strictly hidden on mobile */}
      <div className="relative z-10 hidden border-t border-white/15 bg-brand-deep/80 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5 text-xs font-medium text-white/90">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 fill-accent text-accent" />
            <span>{BRAND.rating} (30+ Verified Reviews)</span>
          </div>
          <div className="h-3.5 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-accent-light" />
            <span>Capacity: {BRAND.capacity}</span>
          </div>
          <div className="h-3.5 w-px bg-white/20" />
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent-light" />
            <span>Shivkumar Swamy Nagar, {BRAND.city}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
