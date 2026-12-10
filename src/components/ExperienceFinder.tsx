import { useState } from 'react';
import { CalendarClock, Users, Sparkles, ArrowRight } from 'lucide-react';

interface ExperienceFinderProps {
  onLaunchQuote: (prefill: {
    eventType: string;
    guestCount: string;
    timeline: string;
  }) => void;
}

const OCCASIONS = [
  'Marriage Function',
  'Engagement Function',
  'Birthday Parties & Anniversaries',
  'Corporate & Public Events',
  'Tent House / Catering / DJ / Any Occasion',
];

const SCALES = ['Up to 150 Guests', '150 – 450 Guests', '450 – 1,000 Guests', '1,000 – 2,500+ Guests'];

const TIMELINES = ['Within 2 Weeks', 'Within 1 Month', '1 – 3 Months+'];

export function ExperienceFinder({ onLaunchQuote }: ExperienceFinderProps) {
  const [eventType, setEventType] = useState(OCCASIONS[0]);
  const [guestCount, setGuestCount] = useState(SCALES[1]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);

  return (
    <section aria-label="Quick Event Quote Builder" className="relative z-20 bg-canvas pt-6 sm:pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="rounded-2xl border border-brand/15 bg-white p-4 shadow-editorial sm:p-6">
          <div className="grid grid-cols-1 items-end gap-3.5 md:grid-cols-12 lg:gap-4">
            {/* Occasion */}
            <div className="md:col-span-4">
              <label
                htmlFor="finder-occasion"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand"
              >
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span>Select Celebration</span>
              </label>
              <select
                id="finder-occasion"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-white sm:text-sm"
              >
                {OCCASIONS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            {/* Guest Scale */}
            <div className="md:col-span-3">
              <label
                htmlFor="finder-guests"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand"
              >
                <Users className="h-3.5 w-3.5 text-accent" />
                <span>Guest Scale</span>
              </label>
              <select
                id="finder-guests"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-white sm:text-sm"
              >
                {SCALES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {/* Timeline */}
            <div className="md:col-span-2">
              <label
                htmlFor="finder-timeline"
                className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand"
              >
                <CalendarClock className="h-3.5 w-3.5 text-accent" />
                <span>Timeline</span>
              </label>
              <select
                id="finder-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3 py-2.5 text-xs font-semibold text-ink outline-none transition-colors focus:border-accent focus:bg-white sm:text-sm"
              >
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Instant Tailored Quote Button */}
            <div className="md:col-span-3">
              <button
                type="button"
                onClick={() => onLaunchQuote({ eventType, guestCount, timeline })}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/50 bg-brand px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-brand-dark sm:py-3"
              >
                <span>Get Instant Quote</span>
                <ArrowRight className="h-4 w-4 text-accent-light transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
