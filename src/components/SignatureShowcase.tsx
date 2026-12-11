import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Check, ArrowRight, Images } from 'lucide-react';
import { SIGNATURE_SETUPS, SpotlightSetup } from '../data/siteData';
import { scrollToSection } from '../utils/scroll';

interface SignatureShowcaseProps {
  onBookSetup: (setupTitle: string) => void;
}

export function SignatureShowcase({ onBookSetup }: SignatureShowcaseProps) {
  const [selected, setSelected] = useState<SpotlightSetup>(SIGNATURE_SETUPS[0]);
  const spotlightCardRef = useRef<HTMLDivElement>(null);

  const handleSelectSetup = (setup: SpotlightSetup) => {
    setSelected(setup);
    const el = spotlightCardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const headerOffset = window.innerWidth >= 768 ? 92 : 76;
    if (rect.top < headerOffset || rect.top > window.innerHeight * 0.65) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="showcase" className="bg-canvas-warm py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Signature Spotlight
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              5 Real Setups From Our Portfolio
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Select any installation below to inspect its architecture, highlights, and book the exact
            look for your venue.
          </p>
        </div>

        {/* Main Spotlight Card */}
        <div
          ref={spotlightCardRef}
          className="scroll-mt-20 overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-editorial md:scroll-mt-24"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={{ opacity: 0.45 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.45 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Photo */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-brand-deep lg:col-span-7 lg:aspect-auto lg:h-[440px]">
                <img
                  src={selected.image}
                  alt={selected.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-brand-deep/20" />
                <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-brand-deep/85 px-2.5 py-1 text-[11px] font-semibold text-accent-light backdrop-blur-sm">
                    <MapPin className="h-3 w-3" />
                    {selected.location}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-md bg-brand-tint px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-brand">
                    {selected.category}
                  </span>

                  <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-brand-deep sm:text-3xl">
                    {selected.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted">{selected.summary}</p>

                  {/* 3 Highlight Chips */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {selected.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="inline-flex items-center gap-1.5 rounded-md border border-accent/35 bg-canvas px-2.5 py-1.5 text-xs font-medium text-brand-deep"
                      >
                        <Check className="h-3.5 w-3.5 text-accent" />
                        {chip}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => onBookSetup(selected.title)}
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-accent/40 bg-brand px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-brand-dark"
                  >
                    <span>Book This Exact Setup</span>
                    <ArrowRight className="h-4 w-4 text-accent-light transition-transform group-hover:translate-x-0.5" />
                  </button>

                  <a
                    href="#gallery"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('gallery');
                    }}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand/20 bg-canvas px-4 py-3 text-xs font-semibold uppercase tracking-wider text-brand transition-colors hover:border-accent hover:bg-brand-tint"
                  >
                    <Images className="h-4 w-4 text-accent" />
                    <span>Full Gallery</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 5 Clickable Thumbnail Selector Cards */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {SIGNATURE_SETUPS.map((setup, idx) => {
            const active = setup.id === selected.id;
            return (
              <button
                key={setup.id}
                type="button"
                onClick={() => handleSelectSetup(setup)}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all ${
                  active
                    ? 'border-accent bg-brand-deep text-white shadow-md ring-2 ring-accent/40'
                    : 'border-brand/15 bg-white text-ink hover:border-accent/60 hover:shadow-sm'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-deep">
                  <img
                    src={setup.image}
                    alt={setup.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-2 top-2 rounded-md px-2 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-accent text-brand-deep'
                        : 'bg-brand-deep/75 text-accent-light backdrop-blur-sm'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-3">
                  <p
                    className={`text-[10px] font-semibold uppercase tracking-wider ${
                      active ? 'text-accent-light' : 'text-brand'
                    }`}
                  >
                    {setup.category}
                  </p>
                  <p className="mt-1 line-clamp-2 font-serif text-sm font-semibold leading-snug">
                    {setup.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
