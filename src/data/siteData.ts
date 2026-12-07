export const BRAND = {
  name: 'Gandharvaa Events',
  shortName: 'Gandharvaa',
  city: 'Davangere',
  region: 'Davangere & Central Karnataka',
  tagline: 'Bespoke Celebrations & Sacred Mandapas',
  phoneDisplay: '+91 89519 85080',
  phoneHref: 'tel:+918951985080',
  whatsappNumber: '918951985080',
  instagramHandle: '@gandharvaa_events',
  instagramUrl: 'https://www.instagram.com/gandharvaa_events/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gandharvaa+Events+Shivkumar+Swamy+Nagar+1st+Stage+Davangere+577005',
  addressLine1: 'Shivkumar Swamy Nagar 1st Stage,',
  addressLine2: 'Near Taralabalu Badavane, Davangere, Karnataka 577005',
  hours: 'Mon – Sun: 9:30 AM – 8:30 PM',
  rating: '4.9 ★ Google & Local Rated',
  capacity: '100 – 2,500+ Guests',
  experience: 'Full-Service Event Production',
};

export interface CelebrationCategory {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  objectPosition?: string;
}

export const CELEBRATION_CARDS: CelebrationCategory[] = [
  {
    id: 'weddings',
    tag: 'Royal Muhurtham',
    title: 'Weddings & Temple Mandapas',
    subtitle: 'Hand-carved wooden temple mandapas, pearl torans, and traditional South Indian floral artistry.',
    image: '/images/hero-mobile.jpg',
    objectPosition: 'center 38%',
  },
  {
    id: 'receptions',
    tag: 'Evening Gala',
    title: 'Floral Reception Stages',
    subtitle: 'Sculpted lotus & wisteria canopies, chandelier lighting, and custom couple monograms.',
    image: '/images/stage-wisteria-portrait.jpg',
    objectPosition: 'center center',
  },
  {
    id: 'home-ceremonies',
    tag: 'Sacred Home Rituals',
    title: 'Chappara, Naming & Griha Pravesha',
    subtitle: 'Hand-woven green coconut-leaf chappara pandals, brass kalasha tops, and marigold festoons.',
    image: '/images/chappara-day.jpg',
    objectPosition: 'center 58%',
  },
  {
    id: 'corporate-social',
    tag: 'Social & Corporate',
    title: 'Milestones, Sangeet & Gatherings',
    subtitle: 'Vibrant draped atriums, choreographed royal entries, hospitality, and full sound-light execution.',
    image: '/images/mandap-atrium-cinema.jpg',
    objectPosition: 'center 35%',
  },
];

export interface SpotlightSetup {
  id: string;
  title: string;
  category: string;
  location: string;
  summary: string;
  image: string;
  highlights: [string, string, string];
}

export const SIGNATURE_SETUPS: SpotlightSetup[] = [
  {
    id: 'temple-mandapa',
    title: 'Carved Heritage Temple Mandapa',
    category: 'Muhurtham Mandapa',
    location: 'Taralabalu Convention Hall',
    summary:
      'Eight-pillar antique gold-finished temple pavilion adorned with maroon velvet pearl torans, aisle runners, and coordinated guest seating.',
    image: '/images/hero-mobile.jpg',
    highlights: ['Antique Carved Pillars', 'Maroon & Pearl Toran', 'Coordinated Aisle Carpet'],
  },
  {
    id: 'wisteria-wave',
    title: 'Wisteria Waterfall & Rose Wave Stage',
    category: 'Engagement & Reception',
    location: 'Davangere City Hall',
    summary:
      'Sweeping white architectural wave panels studded with crimson and ivory blooms beneath an expansive cascading wisteria canopy.',
    image: '/images/stage-wisteria-portrait.jpg',
    highlights: ['Wisteria Floral Ceiling', 'Monogram Centerpiece', 'Gerbera Stage Border'],
  },
  {
    id: 'lotus-grandeur',
    title: 'Golden Lotus & Crystal Canopy Stage',
    category: 'Reception Showcase',
    location: 'Davangere Grand Convention',
    summary:
      'Layered gold-rimmed lotus arches framing a fresh rose floral dome, paired with crystal chandeliers and golden geometric side alcoves.',
    image: '/images/hero-desktop.jpg',
    highlights: ['Fresh Rose Floral Dome', 'Crystal Chandeliers', 'Custom Couple Seating'],
  },
  {
    id: 'royal-welcome',
    title: 'Aalavattam & Brass Deepa Entry',
    category: 'Bridal & Groom Procession',
    location: 'Davangere Banquet',
    summary:
      'Traditional costumed attendants with crimson-and-gold royal fans and brass oil lamps escorting the couple onto an illuminated stage.',
    image: '/images/entry-royal-dancers.jpg',
    highlights: ['Aalavattam Fan Bearers', 'Brass Deepa Artists', 'Synchronized Stage Lighting'],
  },
  {
    id: 'chappara-pandal',
    title: 'Traditional Coconut-Leaf Chappara',
    category: 'Home & Temple Entrance',
    location: 'Shivkumar Swamy Nagar',
    summary:
      'Artisanal woven coconut-frond entrance pavilion crowned with golden kalasha finials, Ganesha motif, and fresh marigold-jasmine strings.',
    image: '/images/chappara-night.jpg',
    highlights: ['Hand-Woven Pandal', 'Kalasha & Ganesha Crest', 'Marigold & Jasmine Toran'],
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Enquiry & Vision Call',
    description:
      'Share your event date, Davangere or Central Karnataka venue, guest count, and preferred style via WhatsApp or phone.',
  },
  {
    step: '02',
    title: 'Concept & Transparent Quote',
    description:
      'Walk through curated mandapa, stage, floral, and catering blueprints tailored to your budget with zero hidden surprises.',
  },
  {
    step: '03',
    title: 'Artisanal Production',
    description:
      'Our in-house carpentry, floral artists, lighting riggers, and hospitality partners craft every backdrop and detail ahead of schedule.',
  },
  {
    step: '04',
    title: 'Seamless Execution',
    description:
      'Dedicated on-ground coordinators manage rituals, couple entries, catering flow, and stage transitions so your family simply celebrates.',
  },
];

export interface CeremonyItem {
  id: string;
  name: string;
  tag: string;
  duration: string;
  description: string;
  deliverables: string[];
  image: string;
}

export const CEREMONY_ITEMS: CeremonyItem[] = [
  {
    id: 'muhurtham',
    name: 'Kalyana Muhurtham & Courtyard Mandapa',
    tag: 'Sacred Vows',
    duration: 'Full Morning Session',
    description:
      'Grand carved temple mandapas installed in banquet halls or circular courtyards with traditional Balaji crests, rich velvet drapes, and acoustic coordination.',
    deliverables: [
      'Carved pillar mandapa with fresh garlands',
      'Purohit & homa-kund platform arrangement',
      'Bridal/groom Aalavattam royal entry troupe',
    ],
    image: '/images/mandap-courtyard.jpg',
  },
  {
    id: 'reception',
    name: 'Evening Reception & Sangeet Gala',
    tag: 'Grand Stage',
    duration: '5 – 6 Hours',
    description:
      'Statement architectural backdrops—from slatted rose arches to emerald-and-gold monograms—engineered for photography and cinematic stage lighting.',
    deliverables: [
      'Custom monogram & floral stage elevation',
      'Warm wash, par-can & spotlight trussing',
      'VIP dining & buffet decor styling',
    ],
    image: '/images/stage-arch-emerald.jpg',
  },
  {
    id: 'royal-entry',
    name: 'Aalavattam & Brass Deepa Procession',
    tag: 'Ceremonial Entry',
    duration: 'Event Highlight',
    description:
      'Choreographed traditional Karnataka welcome troupes carrying crimson-and-gold Aalavattam fans and brass lamps as the couple walks to the stage.',
    deliverables: [
      'Traditional costumed lamp & fan bearers',
      'Synchronized floral shower & dhol cues',
      'Spotlit aisle progression for photography',
    ],
    image: '/images/entry-royal-dancers.jpg',
  },
  {
    id: 'home-chappara',
    name: 'Chappara, Naming & Griha Pravesha',
    tag: 'Home Ceremonies',
    duration: '1 – 2 Days',
    description:
      'Authentic Karnataka home welcome pandals woven from fresh coconut fronds, adorned with jasmine, chrysanthemum garlands, and evening fairy lights.',
    deliverables: [
      'Traditional woven chappara & pillars',
      'House facade illumination & toran',
      'Intimate home dining & seating setup',
    ],
    image: '/images/chappara-night.jpg',
  },
  {
    id: 'atrium-draping',
    name: 'Atrium Draping & Live Cinema Support',
    tag: 'Hall Transformation',
    duration: 'Multi-Event Setup',
    description:
      'Vibrant radial canopy draping across circular hall skylights paired with studio lighting rigs and coordinated camera angles.',
    deliverables: [
      'Radial skylight & ceiling fabric canopies',
      'Studio lighting & gimbal team clearance',
      'Seamless day-to-evening decor transitions',
    ],
    image: '/images/mandap-atrium-cinema.jpg',
  },
];

export type PackageCategory = 'Weddings' | 'Receptions' | 'Home & Corporate';

export interface PackageTier {
  id: string;
  tier: string;
  badge?: string;
  priceGuide: string;
  guestRange: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export const PACKAGES_BY_CATEGORY: Record<PackageCategory, PackageTier[]> = {
  Weddings: [
    {
      id: 'wed-essential',
      tier: 'Essential Muhurtham',
      priceGuide: 'Custom Quote • Intimate',
      guestRange: '150 – 350 Guests',
      summary: 'Crisp traditional mandapa, home chappara entrance, and ceremony coordination.',
      features: [
        'Traditional 4-pillar carved mandapa setup',
        'Fresh marigold & jasmine entrance toran',
        'Stage carpet, couple seating & backdrop drape',
        'Dedicated on-site coordinator on wedding day',
      ],
    },
    {
      id: 'wed-signature',
      tier: 'Signature Kalyana',
      badge: 'Recommended',
      priceGuide: 'Most Popular • Davangere',
      guestRange: '400 – 1,000 Guests',
      summary: 'Complete Chappara, Muhurtham Mandapa, Royal Entry, and Reception stage styling.',
      highlighted: true,
      features: [
        '8-pillar Grand Temple Mandapa with pearl torans',
        'Woven coconut-leaf home Chappara & marigold garlands',
        'Aalavattam & brass deepa ceremonial entry troupe',
        'Custom floral reception stage with monogram',
        'Full ambient hall lighting & aisle runner',
      ],
    },
    {
      id: 'wed-royal',
      tier: 'Royal All-Inclusive',
      priceGuide: 'Turnkey Luxury Production',
      guestRange: '1,000 – 2,500+ Guests',
      summary: 'End-to-end 3-day wedding management, luxury floral domes, catering hospitality & AV.',
      features: [
        'Home Chappara + Multi-Event Venue Production',
        'Wisteria & Lotus Dome bespoke reception stage',
        'Hospitality & curated South/North Indian catering coordination',
        'Cinema-grade lighting truss & sound engineering',
        'Dedicated hospitality & guest movement team',
      ],
    },
  ],
  Receptions: [
    {
      id: 'rec-essential',
      tier: 'Classic Arch Stage',
      priceGuide: 'Custom Quote • Evening',
      guestRange: '200 – 450 Guests',
      summary: 'Refined emerald-and-ivory arch backdrop, warm lighting, and royal couple seating.',
      features: [
        '24-ft arched drape & floral crown backdrop',
        'Carved royal couple sofa & floral urns',
        'Warm stage par-lights & carpet border',
        'Welcome standee & pathway floral stands',
      ],
    },
    {
      id: 'rec-signature',
      tier: 'Blush Slats & Wisteria',
      badge: 'Recommended',
      priceGuide: 'Most Requested • Gala',
      guestRange: '500 – 1,200 Guests',
      summary: 'Architectural slatted panels or sweeping wisteria ceiling with glowing monogram.',
      highlighted: true,
      features: [
        '36-ft layered architectural backdrop + wisteria ceiling',
        'Custom gold initials monogram & chandelier accents',
        'Fresh rose & gerbera front stage floral runner',
        'Aalavattam or cold-spark couple grand entry',
        'VIP family lounge & buffet table styling',
      ],
    },
    {
      id: 'rec-royal',
      tier: 'Imperial Lotus Gala',
      priceGuide: 'Bespoke Grandeur',
      guestRange: '1,200 – 2,500+ Guests',
      summary: 'Signature golden lotus canopy with full concert lighting, live counters & hospitality.',
      features: [
        '48-ft Golden Lotus & Fresh Rose Dome stage',
        'Full convention hall ceiling drapes & chandelier grid',
        'Curated banquet catering & live chaat/dessert counters',
        'Live music / DJ audio & multi-camera coordination',
        'End-to-end guest reception & valet marshals',
      ],
    },
  ],
  'Home & Corporate': [
    {
      id: 'hc-essential',
      tier: 'Home Ritual & Chappara',
      priceGuide: 'Griha Pravesha • Naming',
      guestRange: '50 – 200 Guests',
      summary: 'Authentic coconut-frond chappara entrance, floral door torans, and home illumination.',
      features: [
        'Hand-woven coconut-leaf chappara with kalasha tops',
        'Fresh marigold, mango-leaf & jasmine garlands',
        'Warm serial facade lighting & pooja backdrop',
        'Compact home catering & banana-leaf dining setup',
      ],
    },
    {
      id: 'hc-signature',
      tier: 'Corporate & Milestone Gala',
      badge: 'Recommended',
      priceGuide: 'Summits • Anniversaries',
      guestRange: '150 – 600 Guests',
      summary: 'Turnkey corporate launches, annual meets, and milestone birthday productions.',
      highlighted: true,
      features: [
        'Branded architectural stage, LED/backdrop & podium',
        'Conference seating, acoustic sound & wireless mics',
        'Executive buffet & high-tea catering coordination',
        'Registration desk, signage & stage flow crew',
      ],
    },
    {
      id: 'hc-royal',
      tier: 'Grand Convention & Expo',
      priceGuide: 'Full Venue Management',
      guestRange: '600 – 2,000+ Guests',
      summary: 'Complete convention hall transformation for large social summits and celebrations.',
      features: [
        'Multi-zone decor, atrium drapes & VIP lounges',
        'Full-scale multi-cuisine banquet & hospitality service',
        'Line-array sound, truss lighting & projection',
        'End-to-end schedule & vendor command desk',
      ],
    },
  ],
};

export interface ServiceDetail {
  id: string;
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
}

export const SERVICES_LIST: ServiceDetail[] = [
  {
    id: 'wedding-production',
    tag: '01 • Mandapa & Stage',
    title: 'Bespoke Wedding & Reception Decor',
    description:
      'From heritage wooden temple mandapas to contemporary blush-slatted and wisteria-draped stages, every structure is custom-built for your venue proportions.',
    highlights: ['Carved Temple Mandapas', 'Fresh Floral Canopies', 'Custom Couple Monograms'],
    image: '/images/stage-blush-slats.jpg',
  },
  {
    id: 'catering-hospitality',
    tag: '02 • Culinary & Dining',
    title: 'Curated Catering & Banquet Hospitality',
    description:
      'Seamless coordination of authentic Karnataka traditional banana-leaf feasts, live gourmet counters, and hygienic buffet service for intimate to 2,500+ guest gatherings.',
    highlights: ['Traditional Banana-Leaf Sadya', 'Multi-Cuisine Live Counters', 'Uniformed Service Staff'],
    image: '/images/hero-desktop.jpg',
  },
  {
    id: 'chappara-rituals',
    tag: '03 • Sacred Traditions',
    title: 'Chappara Pandals & Ceremonial Entries',
    description:
      'Authentic coconut-leaf chappara entrances, golden kalasha tops, and choreographed Aalavattam & brass deepa couple processions rooted in local heritage.',
    highlights: ['Coconut-Leaf Chappara', 'Marigold & Jasmine Torans', 'Aalavattam Royal Entry'],
    image: '/images/chappara-day.jpg',
  },
  {
    id: 'corporate-av',
    tag: '04 • Full Execution',
    title: 'Lighting, Sound, Corporate & Guest Flow',
    description:
      'Complete technical execution including warm architectural par-lights, crystal chandeliers, clear PA audio, corporate stage branding, and schedule management.',
    highlights: ['Architectural Stage Lighting', 'Corporate & Social Summits', 'End-to-End Vendor Control'],
    image: '/images/mandap-atrium-cinema.jpg',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Mandapas' | 'Reception Stages' | 'Rituals & Entries' | 'Home & Chappara';
  location: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Eight-Pillar Carved Temple Mandapa',
    category: 'Mandapas',
    location: 'Taralabalu Hall, Davangere',
    image: '/images/hero-mobile.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g2',
    title: 'Blush Rose & Vertical Slat Backdrop',
    category: 'Reception Stages',
    location: 'Davangere Banquet',
    image: '/images/stage-blush-slats.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g3',
    title: 'Aalavattam & Brass Deepa Couple Entry',
    category: 'Rituals & Entries',
    location: 'Davangere',
    image: '/images/entry-royal-dancers.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g4',
    title: 'Atrium Rainbow Drapes & Live Production',
    category: 'Mandapas',
    location: 'Davangere',
    image: '/images/mandap-atrium-cinema.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g5',
    title: 'Wisteria Cascade & Gerbera Wave Stage',
    category: 'Reception Stages',
    location: 'Davangere',
    image: '/images/stage-wisteria-portrait.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g6',
    title: 'Circular Courtyard Temple Mandapa',
    category: 'Mandapas',
    location: 'Central Karnataka',
    image: '/images/mandap-courtyard.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g7',
    title: 'Evening Coconut-Leaf Chappara Entrance',
    category: 'Home & Chappara',
    location: 'Shivkumar Swamy Nagar',
    image: '/images/chappara-night.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g8',
    title: 'Golden Lotus & Rose Dome Stage',
    category: 'Reception Stages',
    location: 'Davangere Convention',
    image: '/images/hero-desktop.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g9',
    title: 'Daytime Marigold Chappara & Kalasha',
    category: 'Home & Chappara',
    location: 'Davangere Residence',
    image: '/images/chappara-day.jpg',
    aspect: 'portrait',
  },
  {
    id: 'g10',
    title: 'Emerald & Gold Arch Reception Stage',
    category: 'Reception Stages',
    location: 'Davangere',
    image: '/images/stage-arch-emerald.jpg',
    aspect: 'landscape',
  },
  {
    id: 'g11',
    title: 'Couple & Family Wave Stage Moment',
    category: 'Rituals & Entries',
    location: 'Davangere',
    image: '/images/couple-stage-portrait.jpg',
    aspect: 'portrait',
  },
];

export interface TestimonialItem {
  id: string;
  author: string;
  event: string;
  rating: number;
  quote: string;
  location: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    author: 'Raghavendra & Sneha Kulkarni',
    event: 'Two-Day Wedding & Reception',
    rating: 5,
    quote:
      'Gandharvaa Events transformed our Taralabalu hall mandapa and evening reception stage beyond anything we imagined. Every marigold string and stage light was ready hours before muhurtham.',
    location: 'Davangere',
  },
  {
    id: 't2',
    author: 'Manjunath Patil Family',
    event: 'Home Chappara & Griha Pravesha',
    rating: 5,
    quote:
      'From the woven coconut-leaf chappara at our doorstep to the banana-leaf dining hospitality for 300 relatives, the team handled everything calmly and respectfully.',
    location: 'Shivkumar Swamy Nagar, Davangere',
  },
  {
    id: 't3',
    author: 'Dr. Kavitha & Pradeep Gowda',
    event: 'Engagement & Aalavattam Entry',
    rating: 5,
    quote:
      'Our guests still talk about the blush floral stage and the royal Aalavattam lamp entry. Transparent pricing and genuinely attentive coordination from day one.',
    location: 'Davangere',
  },
];
