import { FormEvent, useState } from 'react';
import {
  Star,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Send,
  ExternalLink,
  MessageCircle,
} from 'lucide-react';
import { BRAND, TESTIMONIALS } from '../data/siteData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const EVENT_TYPES = [
  'Marriage Function',
  'Engagement Function',
  'Birthday Parties & Anniversaries',
  'Corporate Events & Public Events',
  'Tent House / Catering / DJ / Any Occasion',
];

export function TestimonialsBookingSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [eventType, setEventType] = useState(EVENT_TYPES[0]);
  const [eventDate, setEventDate] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl({
      name: name.trim(),
      phone: phone.trim(),
      eventType,
      eventDate: eventDate || 'Flexible / To be decided',
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="reviews" className="bg-canvas py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Client Reviews */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Trusted by Families
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              4.9 ★ Rated Across Davangere
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Over 30 local reviews celebrating punctual setups, respectful teams, and memorable
            mandapas.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-brand/15 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-accent">
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-ink">“{review.quote}”</p>
              </div>

              <div className="mt-5 border-t border-brand/10 pt-4">
                <p className="font-serif text-base font-semibold text-brand-deep">
                  {review.author}
                </p>
                <p className="text-xs font-medium text-muted">
                  {review.event} • {review.location}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Contact Info + 4-Field Instant Consultation Form */}
        <div
          id="contact"
          className="mt-10 scroll-mt-16 grid grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-editorial sm:mt-14 lg:grid-cols-12 md:scroll-mt-[76px]"
        >
          {/* Left: Verified Address, Hours, Instagram & Map */}
          <div className="flex flex-col justify-between bg-brand-deep p-6 text-white sm:p-8 lg:col-span-5">
            <div>
              <span className="inline-block rounded-md border border-accent/40 bg-white/5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-accent-light">
                Visit & Connect
              </span>
              <h3 className="mt-3 font-serif text-2xl font-semibold sm:text-3xl">
                Plan With {BRAND.name}
              </h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-light">
                {BRAND.founder} • {BRAND.experience}
              </p>
              <p className="mt-2 text-sm text-white/80">
                Meet our planners in {BRAND.city} or send your occasion dates on WhatsApp for an
                immediate response.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent-light" />
                  <div>
                    <p className="font-semibold text-white">{BRAND.addressLine1}</p>
                    <p className="text-white/75">{BRAND.addressLine2}</p>
                    <a
                      href={BRAND.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-accent-light hover:underline"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-accent-light" />
                  <a
                    href={BRAND.phoneHref}
                    className="font-semibold text-white transition-colors hover:text-accent-light"
                  >
                    {BRAND.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-accent-light" />
                  <span className="text-white/85">{BRAND.hours}</span>
                </div>

                <div className="flex items-center gap-3">
                  <Instagram className="h-5 w-5 shrink-0 text-accent-light" />
                  <a
                    href={BRAND.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent-light hover:underline"
                  >
                    {BRAND.instagramHandle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-white/15 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
                Direct WhatsApp Concierge
              </p>
              <p className="mt-1 text-xs text-white/75">
                Prefer a quick voice or photo inquiry? Start a WhatsApp chat directly with our
                Davangere coordinators.
              </p>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand-deep transition-colors hover:bg-accent-light"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right: 4-Field Consultation Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 lg:col-span-7">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Instant WhatsApp Enquiry
            </span>
            <h3 className="mt-2 font-serif text-2xl font-semibold text-brand-deep sm:text-3xl">
              Book a Complimentary Consultation
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Fill in 4 quick details—your pre-formatted inquiry opens directly in WhatsApp.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="consult-name"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
                >
                  Your Name *
                </label>
                <input
                  id="consult-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Karthik & Ananya"
                  className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-phone"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="consult-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent focus:bg-white"
                />
              </div>

              <div>
                <label
                  htmlFor="consult-type"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
                >
                  Event Type *
                </label>
                <select
                  id="consult-type"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-brand/20 bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent focus:bg-white"
                >
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="consult-date"
                  className="block text-xs font-bold uppercase tracking-wider text-brand-deep"
                >
                  Tentative Event Date
                </label>
                <input
                  id="consult-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="mt-1.5 w-full min-w-0 rounded-lg border border-brand/20 bg-canvas px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent focus:bg-white"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-muted">
                No spam • Direct conversation with our Davangere team.
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-accent/40 bg-brand px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:bg-brand-dark"
              >
                <Send className="h-4 w-4 text-accent-light" />
                <span>Send on WhatsApp</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
