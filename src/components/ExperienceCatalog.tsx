import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Clock, Check, ArrowRight, Sparkles } from 'lucide-react';

type CatalogFilter =
  | 'All'
  | 'Mandapa & Decor'
  | 'Dining & Hospitality'
  | 'Entries & Artists'
  | 'Corporate & MICE';

interface CatalogExperience {
  id: string;
  title: string;
  category: Exclude<CatalogFilter, 'All'>;
  capacity: string;
  leadTime: string;
  description: string;
  image: string;
  tags: [string, string];
}

const CATALOG_ITEMS: CatalogExperience[] = [
  {
    id: 'cat-1',
    title: 'Carved 8-Pillar Temple Mandapa',
    category: 'Mandapa & Decor',
    capacity: '250 – 2,500+ Guests',
    leadTime: '10 Days Notice',
    description:
      'Antique gold carved pillars with maroon velvet pearl torans, aisle runner, and coordinated guest seating.',
    image: '/images/hero-mobile.jpg',
    tags: ['Traditional Muhurtham', 'Fresh Garlands'],
  },
  {
    id: 'cat-2',
    title: 'Aalavattam & Brass Deepa Troupe',
    category: 'Entries & Artists',
    capacity: '150 – 2,000+ Guests',
    leadTime: '7 Days Notice',
    description:
      'Choreographed traditional welcome artists with crimson-gold royal fans, brass lamps, and ceremonial music.',
    image: '/images/entry-royal-dancers.jpg',
    tags: ['Vetted Artists', 'Grand Procession'],
  },
  {
    id: 'cat-3',
    title: 'Blush Rose & Slatted Gala Stage',
    category: 'Mandapa & Decor',
    capacity: '300 – 1,500 Guests',
    leadTime: '7 Days Notice',
    description:
      'Modern vertical wood slat backdrop framed with dense pink-ivory floral arches, gold stands, and warm chandeliers.',
    image: '/images/stage-blush-slats.jpg',
    tags: ['Reception Favorite', 'Monogram Ready'],
  },
  {
    id: 'cat-4',
    title: 'Traditional Banana-Leaf & Live Dining',
    category: 'Dining & Hospitality',
    capacity: '100 – 2,500+ Guests',
    leadTime: '7 Days Notice',
    description:
      'Authentic Karnataka festive feasts, live chaat and dessert counters, styled buffet canopies, and uniformed servers.',
    image: '/images/hero-desktop.jpg',
    tags: ['Hygienic Service', 'Multi-Cuisine'],
  },
  {
    id: 'cat-5',
    title: 'Coconut-Leaf Chappara & Illumination',
    category: 'Mandapa & Decor',
    capacity: '50 – 500 Guests',
    leadTime: '3 Days Notice',
    description:
      'Hand-woven green coconut-frond entrance pavilion topped with golden kalashas and fresh marigold-jasmine festoons.',
    image: '/images/chappara-day.jpg',
    tags: ['Home Ceremonies', 'Griha Pravesha'],
  },
  {
    id: 'cat-6',
    title: 'Corporate Summits, AV & Stage Production',
    category: 'Corporate & MICE',
    capacity: '100 – 2,000+ Guests',
    leadTime: '5 Days Notice',
    description:
      'Full hall draping, truss lighting, crystal clear PA sound, registration desks, and executive dining management.',
    image: '/images/mandap-atrium-cinema.jpg',
    tags: ['End-to-End AV', 'On-Site Crew'],
  },
];

const FILTER_TABS: CatalogFilter[] = [
  'All',
  'Mandapa & Decor',
  'Dining & Hospitality',
  'Entries & Artists',
  'Corporate & MICE',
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
    <section id="experiences" className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              Modular Experience Catalog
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

        {/* Category Filter Pills */}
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

        {/* Modular Cards Grid */}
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
