import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Clock, Check, ArrowRight, Sparkles } from 'lucide-react';

type CatalogFilter =
  | 'All'
  | 'Wedding & Decor'
  | 'Catering'
  | 'Mehandi'
  | 'Music, DJ & Entries';

interface CatalogExperience {
  id: string;
  title: string;
  category: Exclude<CatalogFilter, 'All'>;
  capacity: string;
  leadTime: string;
  description: string;
  image: string;
}

const CATALOG_ITEMS: CatalogExperience[] = [
  {
    id: 'cat-1',
    title: 'Carved Pillar & Crimson Rose Stage',
    category: 'Wedding & Decor',
    capacity: '250 – 2,500+ Guests',
    leadTime: '10 Days Notice',
    description:
      'Sculpted ivory pillars crowned with dense crimson roses, cascading jasmine, and twin brass ceremonial lamps.',
    image: '/images/flower-18.webp',
  },
  {
    id: 'cat-2',
    title: 'Traditional Banana-Leaf & Brass Buffet',
    category: 'Catering',
    capacity: '150 – 2,500+ Guests',
    leadTime: '7 Days Notice',
    description:
      'Authentic Karnataka banana-leaf feasts alongside mirror-finish brass chafing-dish buffets and uniformed staff.',
    image: '/images/catering-09.webp',
  },
  {
    id: 'cat-3',
    title: 'Cold-Spark Fountain & Cloud Walk',
    category: 'Music, DJ & Entries',
    capacity: '150 – 2,000+ Guests',
    leadTime: '5 Days Notice',
    description:
      'Smokeless cold pyro fountains and low-lying dry-ice fog framing a grand musical couple entrance.',
    image: '/images/entry-05.webp',
  },
  {
    id: 'cat-4',
    title: 'Sangeet Concert DJ & Truss Lights',
    category: 'Music, DJ & Entries',
    capacity: '200 – 2,000+ Guests',
    leadTime: '5 Days Notice',
    description:
      'Club-grade DJ console, acoustic light music sets, line-array speakers, and intelligent moving-head lighting.',
    image: '/images/dj-09.webp',
  },
  {
    id: 'cat-5',
    title: 'Bridal Peacock Mehandi & Lounge',
    category: 'Mehandi',
    capacity: '50 – 400 Guests',
    leadTime: '4 Days Notice',
    description:
      'Intricate organic bridal and family henna artistry paired with velvet bolsters and warm candlelight.',
    image: '/images/mehandi-07.webp',
  },
  {
    id: 'cat-6',
    title: 'Antique Gold Pillar & Chandelier Mandapa',
    category: 'Wedding & Decor',
    capacity: '250 – 1,500 Guests',
    leadTime: '7 Days Notice',
    description:
      'Ornate antique gold carved pillars, crystal chandelier centerpiece, and royal couple seating.',
    image: '/images/flower-16.webp',
  },
];

const FILTER_TABS: CatalogFilter[] = [
  'All',
  'Wedding & Decor',
  'Catering',
  'Mehandi',
  'Music, DJ & Entries',
];

interface ExperienceCatalogProps {
  onEnquireExperience: (experienceTitle: string) => void;
}

export function ExperienceCatalog({ onEnquireExperience }: ExperienceCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<CatalogFilter>('All');
  const [shortlisted, setShortlisted] = useState<string[]>([]);

  const items =
    activeFilter === 'All'
      ? CATALOG_ITEMS
      : CATALOG_ITEMS.filter((item) => item.category === activeFilter);

  const toggleShortlist = (title: string) => {
    setShortlisted((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  return (
    <section id="experiences" className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Modular Service Builder
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Mix & Match Services For Your Celebration
            </h2>
          </div>

          {shortlisted.length > 0 && (
            <button
              type="button"
              onClick={() => onEnquireExperience(shortlisted.join(' + '))}
              className="inline-flex items-center gap-2 self-start rounded-lg border border-accent/60 bg-accent px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-deep shadow-gold-glow transition-all hover:bg-accent-light lg:self-auto"
            >
              <span>Quote {shortlisted.length} Selected</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {FILTER_TABS.map((tab) => {
            const active = tab === activeFilter;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-brand bg-brand text-white shadow-sm'
                    : 'border-brand/15 bg-white text-ink/80 hover:border-accent hover:bg-brand-tint hover:text-brand'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, idx) => {
            const isPicked = shortlisted.includes(item.title);
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-editorial ${
                  isPicked ? 'border-accent ring-2 ring-accent/35' : 'border-brand/15'
                }`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-deep">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-md border border-accent/45 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light backdrop-blur-sm">
                    {item.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-brand-deep">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{item.description}</p>

                    <div className="mt-3.5 flex flex-wrap gap-2 text-[11px] font-medium text-brand-deep">
                      <span className="inline-flex items-center gap-1 rounded-md bg-brand-tint px-2.5 py-1">
                        <Users className="h-3 w-3 text-accent" />
                        {item.capacity}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-md bg-canvas-warm px-2.5 py-1">
                        <Clock className="h-3 w-3 text-accent" />
                        {item.leadTime}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-brand/10 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleShortlist(item.title)}
                      className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                        isPicked
                          ? 'border-accent bg-accent/20 text-brand-deep'
                          : 'border-brand/20 bg-canvas text-brand hover:border-accent hover:bg-brand-tint'
                      }`}
                    >
                      <Check className={`h-3.5 w-3.5 ${isPicked ? 'text-brand' : 'text-accent'}`} />
                      <span>{isPicked ? 'Added' : 'Add to Quote'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onEnquireExperience(item.title)}
                      className="inline-flex items-center justify-center gap-1 rounded-lg bg-brand px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="h-3.5 w-3.5 text-accent-light" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
