import { useState } from 'react';
import { Check, Sparkles, ArrowRight, Users } from 'lucide-react';
import { PACKAGES_BY_CATEGORY, PackageCategory } from '../data/siteData';

const CATEGORIES: PackageCategory[] = [
  'Marriage & Engagement',
  'Catering & Tent House',
  'Birthday, Corporate & DJ',
];

interface PackagesSectionProps {
  onSelectPackage: (packageLabel: string) => void;
}

export function PackagesSection({ onSelectPackage }: PackagesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PackageCategory>('Marriage & Engagement');
  const tiers = PACKAGES_BY_CATEGORY[activeCategory];

  return (
    <section id="packages" className="bg-canvas py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-md bg-brand-tint px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-brand">
              Curated Tiers
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-brand-deep sm:text-4xl">
              Packages Built Around Your Scale
            </h2>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Event Package Categories"
            className="flex flex-wrap gap-2 rounded-xl border border-brand/15 bg-white p-1.5 shadow-sm"
          >
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all sm:px-4 ${
                    active
                      ? 'bg-brand text-white shadow-sm'
                      : 'text-ink/75 hover:bg-brand-tint hover:text-brand'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {tiers.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <div
                key={tier.id}
                className={`relative flex flex-col justify-between rounded-2xl border p-6 transition-all sm:p-7 ${
                  isHighlighted
                    ? 'border-accent bg-brand-deep text-white shadow-editorial lg:-translate-y-1'
                    : 'border-brand/15 bg-white text-ink shadow-sm hover:border-accent/50'
                }`}
              >
                {tier.badge && (
                  <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-md bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-deep shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    {tier.badge}
                  </span>
                )}

                <div>
                  <p
                    className={`text-[11px] font-bold uppercase tracking-[0.18em] ${
                      isHighlighted ? 'text-accent-light' : 'text-brand'
                    }`}
                  >
                    {tier.priceGuide}
                  </p>
                  <h3
                    className={`mt-2 font-serif text-2xl font-semibold ${
                      isHighlighted ? 'text-white' : 'text-brand-deep'
                    }`}
                  >
                    {tier.tier}
                  </h3>

                  <div
                    className={`mt-3 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                      isHighlighted
                        ? 'border border-white/15 bg-white/10 text-accent-light'
                        : 'bg-brand-tint text-brand'
                    }`}
                  >
                    <Users className="h-3.5 w-3.5" />
                    <span>{tier.guestRange}</span>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      isHighlighted ? 'text-white/80' : 'text-muted'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <div
                    className={`my-5 h-px w-full ${
                      isHighlighted ? 'bg-white/15' : 'bg-brand/10'
                    }`}
                  />

                  <ul className="space-y-2.5">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs leading-relaxed">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isHighlighted ? 'text-accent-light' : 'text-accent'
                          }`}
                        />
                        <span className={isHighlighted ? 'text-white/90' : 'text-ink'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(`${activeCategory} — ${tier.tier}`)}
                  className={`group mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3 text-xs font-bold uppercase tracking-wider transition-all ${
                    isHighlighted
                      ? 'border border-accent-light/40 bg-accent text-brand-deep hover:bg-accent-light'
                      : 'border border-accent/40 bg-brand text-white hover:bg-brand-dark'
                  }`}
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
