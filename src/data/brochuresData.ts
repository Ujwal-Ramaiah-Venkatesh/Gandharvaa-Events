export interface BrochurePage {
  heading: string;
  subheading: string;
  bullets: string[];
  note: string;
}

export interface BrochureItem {
  id: string;
  title: string;
  category: string;
  pagesCount: number;
  fileSize: string;
  pdfUrl: string;
  fileName: string;
  coverImage: string;
  description: string;
  pages: BrochurePage[];
}

export const BROCHURES: BrochureItem[] = [
  {
    id: 'mandapa-lookbook',
    title: 'Wedding & Temple Mandapa Lookbook',
    category: 'Mandapas & Rituals',
    pagesCount: 3,
    fileSize: 'PDF • Printable',
    pdfUrl: '/brochures/gandharvaa-wedding-mandapa-lookbook.pdf',
    fileName: 'Gandharvaa-Events-Wedding-Mandapa-Lookbook.pdf',
    coverImage: '/images/hero-mobile.jpg',
    description:
      'Carved wooden temple mandapas, courtyard setups, Haldi marigold frames, and traditional Aalavattam couple entry protocols.',
    pages: [
      {
        heading: 'Sacred Temple Mandapa Architecture',
        subheading: 'Hand-Carved Pillars, Velvet Torans & Muhurtham Styling',
        bullets: [
          '8-Pillar & 4-Pillar antique gold carved temple mandapas',
          'Maroon velvet & pearl scalloped toran valances',
          'Fresh jasmine, rose & chrysanthemum floral overhangs',
          'Coordinated mandapa aisle runner & guest chair sashes',
        ],
        note: 'Custom-proportioned for convention halls and open courtyards across Davangere.',
      },
      {
        heading: 'Haldi, Chappara & Ceremonial Entries',
        subheading: 'Authentic Karnataka Rituals & Royal Welcome Troupes',
        bullets: [
          'Traditional coconut-frond woven Chappara with golden kalashas',
          'Outdoor marigold triangle frames & twin brass Haldi urlis',
          'Aalavattam fan bearers & brass deepa ceremonial entry',
          'Griha Pravesha, Naming & Engagement home illumination',
        ],
        note: 'Every ritual setup includes dedicated morning setup crew before muhurtham.',
      },
      {
        heading: 'Consultations & Booking Timeline',
        subheading: 'Gandharvaa Events • Davangere',
        bullets: [
          'Location: Shivkumar Swamy Nagar 1st Stage, Davangere 577005',
          'Guest Capacity: 100 to 2,500+ Guests',
          'Direct Phone & WhatsApp: +91 89519 85080',
          'Instagram Portfolio: @gandharvaa_events',
        ],
        note: 'Book 4–8 weeks ahead for peak auspicious muhurtham dates.',
      },
    ],
  },
  {
    id: 'reception-stages',
    title: 'Reception Stages & Floral Canopies',
    category: 'Stage & Lighting',
    pagesCount: 3,
    fileSize: 'PDF • Printable',
    pdfUrl: '/brochures/gandharvaa-reception-stages-catalog.pdf',
    fileName: 'Gandharvaa-Events-Reception-Stages-Catalog.pdf',
    coverImage: '/images/stage-blush-slats.jpg',
    description:
      'Golden Lotus floral domes, cascading wisteria ceilings, blush slatted backdrops, crystal chandeliers, and stage lighting.',
    pages: [
      {
        heading: 'Signature Reception Stage Concepts',
        subheading: 'Statement Backdrops Tailored to Hall Widths (24 ft – 48 ft)',
        bullets: [
          'Golden Lotus & Fresh Rose Dome Grand Stage',
          'Blush Rose & Vertical Architectural Wood Slat Stage',
          'Wisteria Waterfall & Sculpted Wave Floral Stage',
          'Emerald, Ivory & Marigold Arch Monogram Stage',
        ],
        note: 'Includes custom couple initials monogram, royal carved sofa & floral stage runners.',
      },
      {
        heading: 'Lighting, Chandeliers & Atrium Draping',
        subheading: 'Camera-Ready Illumination & Hall Transformation',
        bullets: [
          'Warm LED par-cans, stage washes & couple spotlights',
          'Hanging crystal chandeliers & warm fairy-light ceilings',
          'Multi-color radial atrium canopy draping',
          'Synchronized sound, DJ trussing & photography space',
        ],
        note: 'Engineered for crisp, natural skin tones in wedding photography and cinema.',
      },
      {
        heading: 'Package Tiers & Customization',
        subheading: 'Essential • Signature • Royal All-Inclusive',
        bullets: [
          'Classic Ivory Stage (200 – 450 Guests)',
          'Blush Slats & Wisteria Gala (500 – 1,200 Guests)',
          'Imperial Lotus All-Inclusive (1,200 – 2,500+ Guests)',
          'Call / WhatsApp +91 89519 85080 for venue site visit',
        ],
        note: 'All stage designs can be customized in floral palette and seating layout.',
      },
    ],
  },
  {
    id: 'catering-corporate',
    title: 'Catering, Hospitality & Corporate Guide',
    category: 'Dining & Events',
    pagesCount: 3,
    fileSize: 'PDF • Printable',
    pdfUrl: '/brochures/gandharvaa-catering-hospitality-guide.pdf',
    fileName: 'Gandharvaa-Events-Catering-Hospitality-Guide.pdf',
    coverImage: '/images/hero-desktop.jpg',
    description:
      'Traditional Karnataka banana-leaf dining, multi-cuisine buffet styling, corporate conference production, and guest hospitality.',
    pages: [
      {
        heading: 'Traditional & Multi-Cuisine Dining Coordination',
        subheading: 'Hygienic Service & Refined Buffet Presentation',
        bullets: [
          'Authentic Karnataka traditional banana-leaf wedding sadya',
          'Curated North Indian, South Indian & live chaat counters',
          'Styled buffet canopies, floral table centerpieces & VIP dining',
          'Uniformed hospitality captains & crowd-flow supervision',
        ],
        note: 'Scalable from 100-guest family rituals to 2,500+ convention feasts.',
      },
      {
        heading: 'Corporate Functions & Social Milestones',
        subheading: 'Conferences, Product Launches, Birthdays & Anniversaries',
        bullets: [
          'Corporate stage branding, podiums & acoustic sound systems',
          'Executive high-tea, gala dinner & seating layout management',
          'Milestone birthdays, naming ceremonies & engagement galas',
          'Single-point event director from setup to pack-down',
        ],
        note: 'Serving Davangere, Harihar, Chitradurga, Shivamogga & Central Karnataka.',
      },
      {
        heading: 'Schedule a Consultation',
        subheading: 'Gandharvaa Events • Near Taralabalu Badavane',
        bullets: [
          'Address: Shivkumar Swamy Nagar 1st Stage, Davangere 577005',
          'Hours: Mon – Sun, 9:30 AM – 8:30 PM',
          'Phone / WhatsApp: +91 89519 85080',
          'Rated 4.9★ across 30+ verified local client reviews',
        ],
        note: 'Tap Download PDF to save or share with your family.',
      },
    ],
  },
];
