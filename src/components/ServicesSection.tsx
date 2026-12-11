import { motion } from 'framer-motion';
import { Check, ArrowRight } from 'lucide-react';
import { SERVICES_LIST } from '../data/siteData';

interface ServicesSectionProps {
  onEnquireService: (serviceTitle: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-canvas-warm py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md border border-brand/15 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Full-Spectrum Capabilities
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Decor, Catering & Turnkey Production
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            One cohesive team managing stage architecture, traditional dining hospitality, chappara
            craftsmanship, lighting, and corporate summits across Davangere.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-brand/15 bg-white shadow-sm transition-all hover:border-accent/60 hover:shadow-editorial"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-brand-deep">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-md border border-accent/40 bg-brand-deep/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-accent-light backdrop-blur-sm">
                  {service.tag}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-brand-deep">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1 rounded-md border border-brand/10 bg-canvas px-2.5 py-1 text-xs font-medium text-brand-deep"
                      >
                        <Check className="h-3 w-3 text-accent" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-brand/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onEnquireService(service.title)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand transition-colors hover:text-accent"
                  >
                    <span>Discuss This Service</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
