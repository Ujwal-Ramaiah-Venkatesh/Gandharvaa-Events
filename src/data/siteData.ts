import { ALL_GALLERY_ITEMS, GalleryCategory, GalleryItem } from './allGalleryPhotos';

export type { GalleryCategory, GalleryItem };

export const BRAND = {
  name: 'Gandharvaa Events',
  shortName: 'Gandharvaa',
  founder: 'Rakesh M',
  city: 'Davangere',
  region: 'Davangere & Central Karnataka',
  tagline: "Let's Make It Memorable",
  phoneDisplay: '+91 89519 85080',
  phoneHref: 'tel:+918951985080',
  whatsappNumber: '918951985080',
  instagramHandle: '@gandharvaa_events',
  instagramUrl: 'https://www.instagram.com/gandharvaa_events/',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=861/12+Shivukumar+Swamy+Badavane+1st+Stage+Near+St+Johns+School+Davangere+577005',
  addressLine1: '#861/12, Shivukumar Swamy Badavane,',
  addressLine2: "1st Stage, Near St. John's School, Davangere – 577005",
  hours: 'Mon – Sun: 9:30 AM – 8:30 PM',
  rating: '4.9 ★ Google & Local Rated',
  capacity: '100 – 2,500+ Guests',
  experience: 'Event & Wedding Planner',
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
    id: 'marriage-engagement',
    tag: 'Weddings & Engagements',
    title: 'Marriage & Engagement Functions',
    subtitle:
      'Complete muhurtham mandapas, flower decoration, photography, bridal make-up, and mehandi artistry.',
    image: '/images/wedding-17.webp',
    objectPosition: 'center 25%',
  },
  {
    id: 'birthdays-anniversaries',
    tag: 'Family Milestones',
    title: 'Birthday Parties & Anniversaries',
    subtitle:
      'Custom themed floral backdrops, melody programs, light music & DJ, and special surprise entries.',
    image: '/images/flower-16.webp',
    objectPosition: 'center center',
  },
  {
    id: 'catering-hospitality',
    tag: 'Culinary Excellence',
    title: 'Catering Services & Tent House',
    subtitle:
      'Traditional banana-leaf feasts, brass buffet counters, and complete tent house venue infrastructure.',
    image: '/images/catering-09.webp',
    objectPosition: 'center 25%',
  },
  {
    id: 'corporate-public',
    tag: 'Corporate & Public Events',
    title: 'Corporate, Public Events & DJ',
    subtitle:
      'Stage fabrication, light music/DJ sound systems, special cold-spark effects, and full coordination for any occasion.',
    image: '/images/dj-09.webp',
    objectPosition: 'center center',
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
    id: 'crimson-arch-mandap',
    title: 'Carved Pillar & Crimson Rose Stage',
    category: 'Flower Decoration',
    location: 'Davangere Convention Hall',
    summary:
      'Sculpted white carved pillars crowned with dense red-rose arches, cascading jasmine strings, and twin brass ceremonial lamps.',
    image: '/images/flower-18.webp',
    highlights: ['Fresh Crimson Roses', 'Carved Ivory Pillars', 'Brass Ceremonial Lamps'],
  },
  {
    id: 'chandelier-mandap',
    title: 'Antique Gold Pillar & Chandelier Pavilion',
    category: 'Marriage Function',
    location: 'Taralabalu Convention',
    summary:
      'Ornate metallic-gold carved pillars paired with a crystal chandelier, lush floral overhang, and royal carved wedding seating.',
    image: '/images/flower-16.webp',
    highlights: ['Crystal Chandelier', 'Gold Carved Pillars', 'Lush Foliage Canopy'],
  },
  {
    id: 'marigold-dome',
    title: 'Tent House & Marigold Dome Canopy',
    category: 'Tent House & Decor',
    location: 'Davangere Banquet',
    summary:
      'Weather-ready tent house pavilion dressed with tiered yellow marigold and white jasmine garlands over brass ceremonial bells.',
    image: '/images/flower-14.webp',
    highlights: ['Tent House Structure', 'Marigold & Mogra Dome', 'Warm Stage Uplighting'],
  },
  {
    id: 'cold-spark-entry',
    title: 'Cold-Spark Fountain & Cloud Walk Entry',
    category: 'Special Entry & Effects',
    location: 'Davangere Reception Lawn',
    summary:
      'Dramatic synchronized smokeless cold-pyro fountains framing a rolling low-fog aisle for an unforgettable grand couple entrance.',
    image: '/images/entry-05.webp',
    highlights: ['Smokeless Cold Sparks', 'Low-Fog Cloud Floor', 'Synchronized Music Cue'],
  },
  {
    id: 'ballroom-dj',
    title: "Melody's Program & Live DJ Arena",
    category: 'Light Music / DJ',
    location: 'Davangere Gala Hall',
    summary:
      'Full club-grade DJ console, melody program stage audio, intelligent beam lighting, and high-clarity sound for any occasion.',
    image: '/images/dj-08.webp',
    highlights: ['Concert Truss Lighting', "Melody's Program Audio", 'Floral Dance Floor'],
  },
];

export interface EventReelItem {
  id: string;
  title: string;
  category: GalleryCategory;
  duration: string;
  venue: string;
  poster: string;
  frames: string[];
  description: string;
}

export const EVENT_REELS: EventReelItem[] = [
  {
    id: 'reel-floral',
    title: 'Grand Lotus & Rose Stage Reveal',
    category: 'Flower Decoration',
    duration: '0:42 Showcase',
    venue: 'Davangere Convention',
    poster: '/images/flower-25.webp',
    frames: ['/images/flower-25.webp', '/images/flower-20.webp', '/images/flower-18.webp'],
    description:
      'Explore three statement floral reception transformations—crimson lotus petals, golden arches, and fresh rose-carved pillars.',
  },
  {
    id: 'reel-entry',
    title: 'Cold-Spark & Mirror Aisle Grand Entry',
    category: 'Special Entry & Effects',
    duration: '0:35 Showcase',
    venue: 'Outdoor Lawn Gala',
    poster: '/images/entry-05.webp',
    frames: ['/images/entry-05.webp', '/images/entry-11.webp', '/images/wedding-25.webp'],
    description:
      'Walk through synchronized cold pyro fountains, low-lying cloud effects, and fairy-lit reflective mirror aisles.',
  },
  {
    id: 'reel-dj',
    title: "Melody's Program, DJ & Lighting",
    category: 'Light Music & DJ',
    duration: '0:50 Showcase',
    venue: 'Davangere Ballroom',
    poster: '/images/dj-09.webp',
    frames: ['/images/dj-09.webp', '/images/dj-08.webp', '/images/wedding-21.webp'],
    description:
      'High-energy sangeet floors lit with intelligent beam arrays, crystal chandeliers, and curated live music sets.',
  },
  {
    id: 'reel-catering',
    title: 'Traditional Banana-Leaf & Brass Buffet',
    category: 'Catering',
    duration: '0:45 Showcase',
    venue: 'Davangere Dining Hall',
    poster: '/images/catering-09.webp',
    frames: ['/images/catering-09.webp', '/images/catering-05.webp', '/images/catering-01.webp'],
    description:
      'From heritage banana-leaf hospitality served with brass buckets to mirror-finished buffet counters.',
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
      'Connect with Rakesh M and our Davangere team to share your occasion date, venue, guest count, and required services.',
  },
  {
    step: '02',
    title: 'Concept & Transparent Quote',
    description:
      'Review tailored tent house, flower decoration, catering, photography, DJ/melody, and special-entry blueprints.',
  },
  {
    step: '03',
    title: 'Full Team Preparation',
    description:
      'Our florists, chefs, mehandi artists, make-up stylists, photographers, and AV crew prepare every detail ahead of schedule.',
  },
  {
    step: '04',
    title: 'Memorable Execution',
    description:
      'Dedicated on-ground coordination manages rituals, stage programs, dining hospitality, and grand entries effortlessly.',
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
    id: 'marriage-engagement',
    name: 'Marriage, Engagement & Photography Coverage',
    tag: 'Wedding & Photo/Video',
    duration: 'Full Day Production',
    description:
      'Complete Vedic muhurtham and engagement coordination paired with candid photography, cinematic videography, and bridal make-up artists.',
    deliverables: [
      'Antique gold & rose-carved wedding mandapa',
      'Candid photography & cinematic 4K videography team',
      'Professional bridal make-up & saree draping artists',
    ],
    image: '/images/wedding-22.webp',
  },
  {
    id: 'tent-flower-decor',
    name: 'Tent House & Bespoke Flower Decoration',
    tag: 'Tent House & Floristry',
    duration: 'Custom Venue Setup',
    description:
      'Full tent house structures, waterproof canopies, guest seating, lotus-petal backdrops, marigold domes, and outdoor mandapas.',
    deliverables: [
      'Complete tent house roofing, carpeting & seating',
      'Fresh rose, jasmine, orchid & marigold floristry',
      'Entrance arches, pathway vases & chandelier draping',
    ],
    image: '/images/flower-11.webp',
  },
  {
    id: 'catering-dining',
    name: 'Traditional & Buffet Catering Services',
    tag: 'Catering',
    duration: 'Breakfast, Lunch & Dinner',
    description:
      'Authentic Karnataka banana-leaf feasts served in traditional attire alongside gleaming brass chafing-dish buffets and live counters.',
    deliverables: [
      'Traditional banana-leaf sadya & brass vessel service',
      'Multi-cuisine gourmet buffet & live chaat counters',
      'Uniformed, gloved hospitality & dining stewards',
    ],
    image: '/images/catering-05.webp',
  },
  {
    id: 'mehandi-makeup',
    name: 'Bridal Mehandi & Make-up Styling',
    tag: 'Mehandi & Make-up',
    duration: '4 – 6 Hours',
    description:
      'Intricate bridal peacock henna artistry paired with HD/airbrush bridal make-up artists, velvet bolster seating, and warm lighting.',
    deliverables: [
      'Bridal & family organic dark-stain henna artists',
      'Certified bridal & reception make-up stylists',
      'Velvet cushion & marigold backdrop seating',
    ],
    image: '/images/mehandi-07.webp',
  },
  {
    id: 'melody-dj-entry',
    name: "Melody's Program, Light Music/DJ & Special Entry",
    tag: 'Entertainment & Effects',
    duration: 'Sangeet, Reception & Corporate',
    description:
      "Live Melody's Program singers, high-energy DJ setups, smokeless cold-spark fountains, low-lying cloud floors, and reflective mirror aisles.",
    deliverables: [
      "Live Melody's Program orchestra & concert DJ rig",
      'Cold-spark pyro fountains & dry-ice cloud entry',
      'Reflective mirror aisle & fairy-lit garden walkways',
    ],
    image: '/images/entry-11.webp',
  },
];

export type PackageCategory = 'Marriage & Engagement' | 'Catering & Tent House' | 'Birthday, Corporate & DJ';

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
  'Marriage & Engagement': [
    {
      id: 'wed-essential',
      tier: 'Essential Mandapa',
      priceGuide: 'Custom Quote • Intimate',
      guestRange: '150 – 350 Guests',
      summary: 'Crisp floral mandapa, traditional entrance arch, and muhurtham coordination.',
      features: [
        'Traditional carved floral mandapa setup',
        'Fresh marigold & jasmine entrance garlands',
        'Couple sofa, stage carpet & warm lighting',
        'Dedicated on-site coordinator',
      ],
    },
    {
      id: 'wed-signature',
      tier: 'Signature Celebration',
      badge: 'Recommended',
      priceGuide: 'Most Popular • Davangere',
      guestRange: '400 – 1,000 Guests',
      summary: 'Flower Decor, Mehandi, Bridal Make-up, Photography & Cold-Spark Special Entry.',
      highlighted: true,
      features: [
        'Antique gold & chandelier wedding mandapa',
        'Bridal Mehandi lounge & bridal make-up styling',
        'Photography & videography coverage',
        'Cold-spark fountain & low-fog couple entry',
        'Custom lotus or crimson-rose reception stage',
      ],
    },
    {
      id: 'wed-royal',
      tier: 'Royal All-Inclusive',
      priceGuide: 'Turnkey All-9-Services',
      guestRange: '1,000 – 2,500+ Guests',
      summary: "Complete 2–3 day production: Tent House, Decor, Catering, DJ, Melody's, Photo & Make-up.",
      features: [
        'Full Tent House & multi-event flower decoration',
        'Banana-leaf sadya & brass buffet catering',
        "Melody's program + Sangeet DJ concert truss",
        'Photography, videography, mehandi & make-up team',
        'Cold-spark, cloud floor & mirror aisle entry',
      ],
    },
  ],
  'Catering & Tent House': [
    {
      id: 'cat-essential',
      tier: 'Traditional Banana-Leaf Feast',
      priceGuide: 'Muhurtham & Home Dining',
      guestRange: '150 – 400 Guests',
      summary: 'Authentic South Indian festive menu served cleanly on fresh banana leaves.',
      features: [
        'Multi-course Karnataka traditional sadya',
        'Uniformed servers with brass serving buckets',
        'Hygienic mineral water & dining table setup',
        'Smooth batch-by-batch guest flow',
      ],
    },
    {
      id: 'cat-signature',
      tier: 'Tent House + Brass Buffet',
      badge: 'Recommended',
      priceGuide: 'Complete Dining & Venue',
      guestRange: '400 – 1,200 Guests',
      summary: 'Complete tent house dining hall setup with banana-leaf lunch & evening buffet.',
      highlighted: true,
      features: [
        'Shaded tent house structure, tables & chair covers',
        'Morning traditional banana-leaf wedding lunch',
        'Evening mirror-finish brass buffet counters',
        '2–3 live chaat, dosa or dessert counters',
      ],
    },
    {
      id: 'cat-royal',
      tier: 'Grand Convention Banquet',
      priceGuide: 'Multi-Cuisine Experience',
      guestRange: '1,200 – 2,500+ Guests',
      summary: 'Full-scale multi-cuisine dining islands, tent house marquee & VIP dining lounge.',
      features: [
        'South Indian, North Indian & continental spreads',
        'Live mocktail, chaat & artisan sweet stations',
        'Full tent house marquee, fans, lights & flooring',
        'Dedicated VIP plated dining & stewards crew',
      ],
    },
  ],
  'Birthday, Corporate & DJ': [
    {
      id: 'ent-essential',
      tier: 'Birthday & Anniversary Gala',
      priceGuide: 'Custom Theme Setup',
      guestRange: '80 – 350 Guests',
      summary: 'Floral backdrop, cake table styling, photography & cold-spark entry moment.',
      features: [
        'Custom floral/balloon backdrop & stage carpet',
        'Smokeless cold-spark fountains for cake cutting',
        'Photography & highlight reel coverage',
        'Buffet or high-tea catering coordination',
      ],
    },
    {
      id: 'ent-signature',
      tier: "Melody's Program & DJ Night",
      badge: 'Recommended',
      priceGuide: 'Most Requested • Sangeet & Events',
      guestRange: '300 – 1,200 Guests',
      summary: "Live Melody's orchestra or pro DJ console with truss lighting & mirror aisle.",
      highlighted: true,
      features: [
        "Live Melody's Program or Pro DJ sound rig",
        'Intelligent truss beam & chandelier lighting',
        'Reflective mirror aisle & cold-spark entry',
        'Custom Kannada, Hindi & English playlists',
      ],
    },
    {
      id: 'ent-royal',
      tier: 'Corporate & Public Event Stage',
      priceGuide: 'Grand Public Production',
      guestRange: '800 – 2,500+ Guests',
      summary: 'Full tent house infrastructure, concert stage, PA audio, photography & catering.',
      features: [
        'Grand stage, tent house canopies & VIP seating',
        "Live Melody's band + concert line-array DJ rig",
        'Multi-camera photography & videography crew',
        'End-to-end crowd flow & buffet management',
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
    id: 'srv-tent',
    tag: '01 • Tent House',
    title: 'Tent House & Event Infrastructure',
    description:
      'Complete weather-proof pandals, German-hanger & traditional tent house structures, stage platforms, carpets, lighting, and guest seating for any occasion.',
    highlights: ['Waterproof Canopies', 'Stage & Pandal Flooring', 'VIP Seating & Covers'],
    image: '/images/service-tent-house.webp',
  },
  {
    id: 'srv-flower',
    tag: '02 • Flower Decoration',
    title: 'Flower Decoration & Mandapas',
    description:
      'Carved rose arches, lotus-petal reception backdrops, antique gold chandelier mandapas, and traditional marigold canopies.',
    highlights: ['Rose & Jasmine Arches', 'Lotus Reception Stages', 'Outdoor Mandapas'],
    image: '/images/flower-18.webp',
  },
  {
    id: 'srv-entry',
    tag: '03 • Special Entry & Effects',
    title: 'Special Entry & Effects',
    description:
      'Show-stopping smokeless cold-spark pyro fountains, rolling dry-ice cloud carpets, and fairy-lit reflective mirror aisles.',
    highlights: ['Smokeless Cold Sparks', 'Low-Fog Cloud Floor', 'Reflective Mirror Aisle'],
    image: '/images/service-special-entry.webp',
  },
  {
    id: 'srv-catering',
    tag: '04 • Catering Services',
    title: 'Catering Services',
    description:
      'Authentic Karnataka banana-leaf feasts served with warmth alongside mirror-finish brass buffet counters and live food stations.',
    highlights: ['Banana-Leaf Sadya', 'Brass Chafing Buffets', 'Uniformed Dining Crew'],
    image: '/images/catering-09.webp',
  },
  {
    id: 'srv-dj',
    tag: '05 • Light Music / DJ',
    title: 'Light Music & Sangeet DJ',
    description:
      'Concert-quality line-array audio, intelligent moving-head lighting trusses, acoustic live musicians, and high-energy DJs.',
    highlights: ['Ballroom & Lawn DJ Rigs', 'Acoustic Light Music', 'Concert Truss Lighting'],
    image: '/images/dj-08.webp',
  },
  {
    id: 'srv-photo',
    tag: '06 • Photography & Videography',
    title: 'Photography & Videography',
    description:
      'Candid wedding storytelling, traditional portrait coverage, pre-wedding shoots, and cinematic 4K highlight films.',
    highlights: ['Candid Photography', '4K Wedding Films', 'Pre-Wedding & Event Shoots'],
    image: '/images/service-photography.webp',
  },
  {
    id: 'srv-mehandi',
    tag: '07 • Mehandi',
    title: 'Bridal Mehandi & Festive Styling',
    description:
      'Experienced bridal and bridesmaid henna artists paired with velvet cushion seating, candlelight, and marigold accents.',
    highlights: ['Bridal Peacock Designs', 'Organic Dark-Stain Henna', 'Styled Mehandi Lounge'],
    image: '/images/mehandi-10.webp',
  },
  {
    id: 'srv-makeup',
    tag: '08 • Make-up Artist',
    title: 'Bridal Make-up Artist',
    description:
      'Certified HD & airbrush bridal make-up stylists, hair artistry, and traditional South Indian saree & jewel draping.',
    highlights: ['HD & Airbrush Make-up', 'Hair & Floral Styling', 'Traditional Saree Draping'],
    image: '/images/service-makeup.webp',
  },
  {
    id: 'srv-melody',
    tag: "09 • Melody's Program",
    title: "Melody's Program & Live Stage",
    description:
      "Soulful Kannada, Hindi & classical live orchestra performances, vocalists, and cultural stage programs for receptions, anniversaries, and public events.",
    highlights: ['Live Vocalists & Orchestra', 'Kannada & Bollywood Hits', 'Concert Stage Audio'],
    image: '/images/dj-04.webp',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = ALL_GALLERY_ITEMS;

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
    event: 'Marriage Function, Flower Decor & Cold-Spark Entry',
    rating: 5,
    quote:
      'Rakesh and the Gandharvaa Events team transformed our Taralabalu hall with fresh crimson-rose pillars, crystal chandeliers, and a magical cloud-walk entry. Everything was ready before muhurtham.',
    location: 'Davangere',
  },
  {
    id: 't2',
    author: 'Manjunath Patil Family',
    event: 'Tent House, Catering & Muhurtham Photography',
    rating: 5,
    quote:
      'From the tent house seating and mandapa decor to the warm banana-leaf sadya served to 600+ guests, the catering and coordination team handled every detail calmly and respectfully.',
    location: 'Shivukumar Swamy Badavane, Davangere',
  },
  {
    id: 't3',
    author: 'Dr. Kavitha & Pradeep Gowda',
    event: "Mehandi, Make-up, Melody's Program & DJ",
    rating: 5,
    quote:
      "Our guests loved the live Melody's program and DJ lighting, and the bridal make-up, mehandi, and photography turned out breathtaking.",
    location: 'Davangere',
  },
];
