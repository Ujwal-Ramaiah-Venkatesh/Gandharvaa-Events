import { FormEvent, useEffect, useState } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { BRAND } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export interface BookingPrefill {
  context?: string;
  eventType?: string;
  guestCount?: string;
  timeline?: string;
}

interface BookingModalProps {
  open: boolean;
  prefill?: BookingPrefill;
  onClose: () => void;
}

const MODAL_EVENT_TYPES = [
  'Marriage Function',
  'Engagement Function',
  'Birthday Parties & Anniversaries',
  'Corporate Events & Public Events',
  'Tent House / Catering / DJ / Any Occasion',
];

const GUEST_CHIPS = ['Up to 150', '150 – 450', '450 – 1,000', '1,000 – 2,500+'];
const TIMELINE_CHIPS = ['Within 2 Weeks', 'Within 1 Month', '1 – 3 Months+'];

export function BookingModal({ open, prefill, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(MODAL_EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('150 – 450');
  const [timeline, setTimeline] = useState('Within 1 Month');

  useEffect(() => {
    if (!open) return;
    if (prefill?.eventType && MODAL_EVENT_TYPES.includes(prefill.eventType)) {
      setEventType(prefill.eventType);
    }
    if (prefill?.guestCount) {
      const normalized = prefill.guestCount.replace(' Guests', '');
      setGuestCount(normalized);
    }
    if (prefill?.timeline) {
      setTimeline(prefill.timeline);
    }
  }, [open, prefill]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl({
      name: name.trim(),
      phone: phone.trim(),
      eventType,
      eventDate: eventDate || 'Flexible',
      guestCount: `${guestCount} Guests`,
      timeline,
      setupTitle: prefill?.context || undefined,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book Event Consultation"
      className="fixed inset-0 z-50 flex items-center justify-center bg-brand-deep/80 p-3 backdrop-blur-sm sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-accent/45 bg-canvas shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 bg-brand-deep px-5 py-4 text-white sm:px-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
              <Sparkles className="h-3 w-3" />
              {BRAND.name} • {BRAND.city}
            </span>
            <h3 className="mt-1 font-serif text-xl font-semibold">
              Tailored Event Quotation
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg border border-white/15 p-1.5 text-white/80 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6">
          {prefill?.context && (
            <div className="rounded-lg border border-accent/40 bg-brand-tint px-3.5 py-2.5 text-xs font-medium text-brand-deep">
              <span className="font-bold uppercase tracking-wider text-brand">Selected: </span>
              {prefill.context}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
              >
                Name *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1 w-full rounded-lg border border-brand/20 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
              />
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="modal-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1 w-full rounded-lg border border-brand/20 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-type"
                className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
              >
                Event Category *
              </label>
              <select
                id="modal-type"
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                className="mt-1 w-full rounded-lg border border-brand/20 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
              >
                {MODAL_EVENT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="modal-date"
                className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
              >
                Event Date
              </label>
              <input
                id="modal-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-1 w-full min-w-0 rounded-lg border border-brand/20 bg-white px-3 py-2.5 text-sm text-ink outline-none focus:border-accent"
              />
            </div>
          </div>

          {/* Attendee Scale Selector */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-brand-deep">
              Number of Attendees
            </span>
            <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {GUEST_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setGuestCount(chip)}
                  className={`rounded-lg border px-2 py-2 text-[11px] font-semibold transition-colors ${
                    guestCount === chip
                      ? 'border-brand bg-brand text-white'
                      : 'border-brand/20 bg-white text-ink hover:border-accent'
                  }`}
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Planning Timeline Selector */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-brand-deep">
              Planning Timeline
            </span>
            <div className="mt-1.5 grid grid-cols-3 gap-2">
              {TIMELINE_CHIPS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTimeline(t)}
                  className={`rounded-lg border px-2 py-2 text-[11px] font-semibold transition-colors ${
                    timeline === t
                      ? 'border-brand bg-brand text-white'
                      : 'border-brand/20 bg-white text-ink hover:border-accent'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-accent/40 bg-brand px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-brand-dark"
          >
            <Send className="h-4 w-4 text-accent-light" />
            <span>Get Quote on WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
}
