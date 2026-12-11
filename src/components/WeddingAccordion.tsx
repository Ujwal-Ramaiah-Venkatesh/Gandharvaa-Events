import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle2, Clock, ArrowRight } from 'lucide-react';
import { CEREMONY_ITEMS } from '../data/siteData';

interface WeddingAccordionProps {
  onBookCeremony: (ceremonyName: string) => void;
}

export function WeddingAccordion({ onBookCeremony }: WeddingAccordionProps) {
  const [openId, setOpenId] = useState<string>(CEREMONY_ITEMS[0].id);
  const activeItem = CEREMONY_ITEMS.find((c) => c.id === openId) ?? CEREMONY_ITEMS[0];

  return (
    <section id="ceremonies" className="bg-canvas-warm py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 max-w-2xl">
          <span className="inline-block rounded-md border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
            Rituals & Ceremonies
          </span>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
            Every Sacred Moment, Thoughtfully Staged
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Explore how we style each ritual across multi-day South Indian weddings and family
            celebrations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Expandable Accordion List */}
          <div className="space-y-3 lg:col-span-7">
            {CEREMONY_ITEMS.map((item) => {
              const isOpen = item.id === openId;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    isOpen
                      ? 'border-accent bg-white shadow-editorial'
                      : 'border-brand/15 bg-white/75 hover:border-brand/30'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <div className="min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-accent">
                        {item.tag}
                      </span>
                      <h3 className="mt-0.5 font-serif text-lg font-semibold text-brand-deep sm:text-xl">
                        {item.name}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-brand/10 px-5 pb-5 pt-4">
                          {/* Inline mobile image for small screens */}
                          <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-lg bg-brand-deep lg:hidden">
                            <img
                              src={item.image}
                              alt={item.name}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <p className="text-sm leading-relaxed text-muted">{item.description}</p>

                          <ul className="mt-4 space-y-2">
                            {item.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2 text-xs font-medium text-ink">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand/10 pt-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                              <Clock className="h-3.5 w-3.5 text-accent" />
                              Typical Session: {item.duration}
                            </span>

                            <button
                              type="button"
                              onClick={() => onBookCeremony(item.name)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-brand/20 bg-brand-tint px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-white"
                            >
                              <span>Plan This Ceremony</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Paired Photography Panel */}
          <div className="sticky top-24 hidden lg:col-span-5 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0.5, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.5 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden rounded-2xl border border-brand/15 bg-brand-deep shadow-editorial"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={activeItem.image}
                    alt={activeItem.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <span className="inline-block rounded-md border border-accent/40 bg-brand-deep/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light backdrop-blur-sm">
                      {activeItem.tag}
                    </span>
                    <h4 className="mt-2 font-serif text-2xl font-semibold text-white">
                      {activeItem.name}
                    </h4>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
