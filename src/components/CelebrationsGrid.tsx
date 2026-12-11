import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CELEBRATION_CARDS } from '../data/siteData';

interface CelebrationsGridProps {
  onSelectCategory: (title: string) => void;
}

export function CelebrationsGrid({ onSelectCategory }: CelebrationsGridProps) {
  return (
    <section id="celebrations" className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Curated Occasions
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Celebrations Crafted Around Heritage
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Every gathering—from an intimate doorstep Griha Pravesha chappara to a 2,500-guest
            royal wedding—receives bespoke structural design and calm on-ground execution.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
          {CELEBRATION_CARDS.map((card, index) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              onClick={() => onSelectCategory(card.title)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-brand/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-editorial"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-deep">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: card.objectPosition ?? 'center' }}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/35 to-transparent" />

                <span className="absolute left-3.5 top-3.5 rounded-md border border-accent/40 bg-brand-deep/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-light backdrop-blur-sm">
                  {card.tag}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold leading-snug text-white">
                      {card.title}
                    </h3>
                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-brand-deep/70 text-accent-light transition-colors group-hover:bg-accent group-hover:text-brand-deep">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
