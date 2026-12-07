import { motion } from 'framer-motion';
import { Award, Users, ShieldCheck, Compass } from 'lucide-react';
import { BRAND, PROCESS_STEPS } from '../data/siteData';

const PILLARS = [
  {
    icon: Award,
    value: '4.9 / 5',
    label: 'Client Rating',
    detail: '30+ verified Davangere reviews',
  },
  {
    icon: Users,
    value: '100 – 2,500+',
    label: 'Guest Capacity',
    detail: 'Intimate homes to grand halls',
  },
  {
    icon: ShieldCheck,
    value: 'Single-Point',
    label: 'Turnkey Control',
    detail: 'Decor, catering & AV unified',
  },
  {
    icon: Compass,
    value: 'Central KA',
    label: 'Regional Reach',
    detail: 'Davangere, Harihar & nearby',
  },
];

export function AboutProcessSection() {
  return (
    <section id="process" className="bg-brand-deep py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Experience Strip */}
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-md border border-accent/40 bg-white/5 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-accent-light">
              The Gandharvaa Standard
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Rooted in Davangere.{' '}
              <span className="italic font-medium text-accent-light">Built for Calm Celebrations.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/80">
              Based near Taralabalu Badavane in {BRAND.city}, {BRAND.name} pairs traditional
              Karnataka craftsmanship—woven chappara pandals and carved temple mandapas—with modern
              floral stage architecture and attentive hospitality.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-7 lg:grid-cols-4">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl border border-white/15 bg-white/[0.04] p-4 backdrop-blur-sm"
                >
                  <Icon className="h-5 w-5 text-accent-light" />
                  <p className="mt-3 font-serif text-xl font-semibold text-white">{item.value}</p>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-accent-light">
                    {item.label}
                  </p>
                  <p className="mt-1 text-[11px] leading-snug text-white/70">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4-Step Planning Timeline */}
        <div className="mt-12">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent-light">
                Stress-Free Workflow
              </p>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-white sm:text-3xl">
                Four Steps From Vision to Muhurtham
              </h3>
            </div>
            <p className="text-xs text-white/70">
              Clear timelines • Dedicated on-ground supervision
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="relative rounded-xl border border-accent/25 bg-brand/50 p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-accent text-xs font-bold text-brand-deep">
                  {item.step}
                </span>
                <h4 className="mt-4 font-serif text-lg font-semibold text-white">{item.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-white/75">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
