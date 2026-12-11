import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, X, ChevronLeft, ChevronRight, ArrowRight, Film, MapPin } from 'lucide-react';
import { EVENT_REELS, EventReelItem } from '../data/siteData';

interface EventReelsSectionProps {
  onBookProduction: (title: string) => void;
}

export function EventReelsSection({ onBookProduction }: EventReelsSectionProps) {
  const [activeReel, setActiveReel] = useState<EventReelItem | null>(null);
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!activeReel || !playing) return;
    const timer = window.setInterval(() => {
      setFrameIdx((idx) => (idx + 1) % activeReel.frames.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [activeReel, playing]);

  useEffect(() => {
    if (!activeReel) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReel(null);
      if (e.key === 'ArrowRight') {
        setFrameIdx((i) => (i + 1) % activeReel.frames.length);
      }
      if (e.key === 'ArrowLeft') {
        setFrameIdx((i) => (i - 1 + activeReel.frames.length) % activeReel.frames.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReel]);

  const openReel = (reel: EventReelItem) => {
    setActiveReel(reel);
    setFrameIdx(0);
    setPlaying(true);
  };

  return (
    <section id="reels" className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              <Film className="h-3.5 w-3.5 text-accent" />
              Event Reels & Highlight Showcases
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Step Inside Our Live Productions
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Tap any highlight reel to preview curated floral reveals, cold-spark entries, sangeet DJ
            lighting, and traditional dining transformations.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
          {EVENT_REELS.map((reel, idx) => (
            <motion.article
              key={reel.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              onClick={() => openReel(reel)}
              className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-brand/15 bg-brand-deep shadow-sm transition-all hover:-translate-y-1 hover:border-accent/60 hover:shadow-editorial"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={reel.poster}
                  alt={reel.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/30 to-brand-deep/20" />

                <div className="absolute left-3.5 right-3.5 top-3.5 flex items-center justify-between gap-2">
                  <span className="rounded-md border border-accent/45 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-light backdrop-blur-sm">
                    {reel.category}
                  </span>
                  <span className="rounded-md bg-black/50 px-2 py-1 text-[10px] font-semibold text-white/90 backdrop-blur-sm">
                    {reel.frames.length} Scenes
                  </span>
                </div>

                {/* Centered Play Reel Button */}
                <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-accent-light/60 bg-brand-deep/75 text-accent-light shadow-lg backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-brand-deep">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-serif text-lg font-semibold leading-snug text-white">
                    {reel.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-white/80">{reel.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Full-Screen Interactive Motion Reel Player Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-brand-deep/95 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setActiveReel(null)}
        >
          {/* Header */}
          <div
            className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
                {activeReel.category} • Scene {frameIdx + 1} of {activeReel.frames.length}
              </span>
              <h3 className="truncate font-serif text-lg font-semibold sm:text-2xl">
                {activeReel.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveReel(null)}
              aria-label="Close reel preview"
              className="rounded-lg border border-white/20 p-2 text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Animated Motion Stage */}
          <div
            className="relative mx-auto my-3 flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/40"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Progress bars */}
            <div className="absolute inset-x-4 top-3 z-20 flex gap-1.5">
              {activeReel.frames.map((f, idx) => (
                <button
                  key={f}
                  type="button"
                  aria-label={`Scene ${idx + 1}`}
                  onClick={() => setFrameIdx(idx)}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                >
                  <div
                    className={`h-full bg-accent transition-all duration-300 ${
                      idx <= frameIdx ? 'w-full' : 'w-0'
                    }`}
                  />
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.img
                key={activeReel.frames[frameIdx]}
                src={activeReel.frames[frameIdx]}
                alt={`${activeReel.title} Scene ${frameIdx + 1}`}
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.6 }}
                className="max-h-[65vh] w-full object-contain"
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() =>
                setFrameIdx((i) => (i - 1 + activeReel.frames.length) % activeReel.frames.length)
              }
              aria-label="Previous scene"
              className="absolute left-2 z-20 rounded-lg border border-white/20 bg-brand-deep/75 p-2 text-white backdrop-blur-sm hover:border-accent"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setFrameIdx((i) => (i + 1) % activeReel.frames.length)}
              aria-label="Next scene"
              className="absolute right-2 z-20 rounded-lg border border-white/20 bg-brand-deep/75 p-2 text-white backdrop-blur-sm hover:border-accent"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Footer Controls */}
          <div
            className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white hover:border-accent"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{playing ? 'Pause Reel' : 'Play Reel'}</span>
              </button>
              <span className="hidden items-center gap-1.5 text-xs text-white/80 sm:inline-flex">
                <MapPin className="h-3.5 w-3.5 text-accent-light" />
                {activeReel.venue}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                const title = activeReel.title;
                setActiveReel(null);
                onBookProduction(title);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-accent-light/40 bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-deep hover:bg-accent-light"
            >
              <span>Book Similar Production</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
