import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Expand, X, ChevronLeft, ChevronRight, MapPin, ArrowRight, Images } from 'lucide-react';
import { GALLERY_ITEMS, GalleryCategory } from '../data/siteData';

type FilterCategory = 'All' | GalleryCategory;

const FILTERS: FilterCategory[] = [
  'All',
  'Wedding',
  'Flower Decoration',
  'Catering',
  'Mehandi',
  'Light Music & DJ',
  'Special Entry & Effects',
];

const INITIAL_BATCH = 16;

interface RealMomentsGalleryProps {
  onBookSetup: (setupTitle: string) => void;
}

export function RealMomentsGallery({ onBookSetup }: RealMomentsGalleryProps) {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [visibleLimit, setVisibleLimit] = useState<number>(INITIAL_BATCH);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  const visibleItems =
    filter === 'All' ? filteredItems.slice(0, visibleLimit) : filteredItems;

  const getCount = (cat: FilterCategory) =>
    cat === 'All'
      ? GALLERY_ITEMS.length
      : GALLERY_ITEMS.filter((item) => item.category === cat).length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filteredItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const currentLightbox = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="bg-canvas py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-block rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Real Moments Gallery ({GALLERY_ITEMS.length} Photos)
            </span>
            <h2 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-brand-deep sm:mt-3 sm:text-4xl">
              Crafted Across Davangere & Beyond
            </h2>
          </div>

          {/* Category Filter Tags with Counts — single swipeable row on mobile, wrapping cleanly on sm+ */}
          <div className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setFilter(cat);
                    setVisibleLimit(INITIAL_BATCH);
                    setLightboxIndex(null);
                  }}
                  className={`shrink-0 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all sm:py-2 ${
                    active
                      ? 'border-brand bg-brand text-white shadow-sm'
                      : 'border-brand/15 bg-white text-ink/80 hover:border-accent hover:bg-brand-tint hover:text-brand'
                  }`}
                >
                  {cat} ({getCount(cat)})
                </button>
              );
            })}
          </div>
        </div>

        {/* Uniform Responsive Grid */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.3, delay: Math.min((idx % 8) * 0.03, 0.2) }}
              onClick={() => setLightboxIndex(idx)}
              className="group relative aspect-[4/5] cursor-pointer overflow-hidden rounded-xl border border-brand/10 bg-brand-deep shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-editorial"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/90 via-brand-deep/20 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />

              <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-brand-deep/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <Expand className="h-3.5 w-3.5" />
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <span className="block text-[9px] font-bold uppercase tracking-[0.16em] text-accent-light">
                  {item.category}
                </span>
                <p className="mt-0.5 line-clamp-2 font-serif text-xs font-semibold leading-snug text-white sm:text-sm">
                  {item.title}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Load More / Show All 100 Photos Controls */}
        {filter === 'All' && visibleLimit < filteredItems.length && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                setVisibleLimit((prev) => Math.min(filteredItems.length, prev + 24))
              }
              className="inline-flex items-center gap-2 rounded-lg border border-accent/50 bg-brand px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-brand-dark"
            >
              <Images className="h-4 w-4 text-accent-light" />
              <span>
                Load More ({filteredItems.length - visibleLimit} Remaining)
              </span>
            </button>

            <button
              type="button"
              onClick={() => setVisibleLimit(filteredItems.length)}
              className="inline-flex items-center gap-2 rounded-lg border border-brand/20 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-brand transition-colors hover:border-accent hover:bg-brand-tint"
            >
              <span>View All {filteredItems.length} Photos</span>
            </button>
          </div>
        )}
      </div>

      {/* Full-Screen Interactive Lightbox */}
      {currentLightbox && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentLightbox.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-brand-deep/95 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Top Bar */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
                {currentLightbox.category} • {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <h3 className="font-serif text-lg font-semibold sm:text-xl">
                {currentLightbox.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="rounded-lg border border-white/20 p-2 text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            className="relative mx-auto my-3 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length)
              }
              aria-label="Previous photo"
              className="absolute left-1 z-10 rounded-lg border border-white/20 bg-brand-deep/75 p-2.5 text-white backdrop-blur-sm hover:border-accent hover:bg-brand sm:left-3"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <img
              src={currentLightbox.image}
              alt={currentLightbox.title}
              className="max-h-[68vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
              aria-label="Next photo"
              className="absolute right-1 z-10 rounded-lg border border-white/20 bg-brand-deep/75 p-2.5 text-white backdrop-blur-sm hover:border-accent hover:bg-brand sm:right-3"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Bottom Bar */}
          <div
            className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="inline-flex items-center gap-1.5 text-xs text-white/80">
              <MapPin className="h-3.5 w-3.5 text-accent-light" />
              {currentLightbox.location}
            </span>

            <button
              type="button"
              onClick={() => {
                const title = currentLightbox.title;
                setLightboxIndex(null);
                onBookSetup(title);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-accent-light/40 bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-deep hover:bg-accent-light"
            >
              <span>Book Similar Setup</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
