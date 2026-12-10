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
    id: 'wedding-flower-lookbook',
    title: 'Weddings & Flower Decoration Lookbook',
    category: 'Wedding & Floristry',
    pagesCount: 3,
    fileSize: 'PDF • Printable',
    pdfUrl: '/brochures/gandharvaa-wedding-flower-lookbook.pdf',
    fileName: 'Gandharvaa-Events-Weddings-Flower-Decor.pdf',
    coverImage: '/images/flower-18.webp',
    description:
      'Carved rose arches, antique gold chandelier mandapas, marigold canopies, lotus reception stages, and Vedic muhurtham setups.',
    pages: [
      {
        heading: 'Luxury Flower Decoration & Mandapas',
        subheading: 'Fresh Roses, Jasmine, Orchids & Antique Gold Pillars',
        bullets: [
          'Carved ivory pillars crowned with fresh crimson-rose arches',
          'Antique gold carved mandapas with crystal chandeliers',
          'Tiered yellow marigold & mogra canopies with brass bells',
          'Outdoor saffron-draped octagonal garden pavilions',
        ],
        note: 'Custom-proportioned for convention halls and open lawns across Davangere.',
      },
      {
        heading: 'Wedding Planning & Bridal Mehandi',
        subheading: 'End-to-End Muhurtham Flow & Festive Lounges',
        bullets: [
          'Complete Vedic muhurtham stage & purohit platform styling',
          'Crimson & golden lotus-petal reception stage backdrops',
          'Bridal & family mehandi artists with styled velvet lounges',
          'Dedicated wedding-day floor coordinators from dawn to night',
        ],
        note: 'All floral palettes and couple monograms are tailored to your attire.',
      },
      {
        heading: 'Consultations & Booking — Davangere',
        subheading: "Gandharvaa Events • Rakesh M • Let's Make It Memorable",
        bullets: [
          "Address: #861/12, Shivukumar Swamy Badavane, 1st Stage, Near St. John's School, Davangere 577005",
          'Occasions: Corporate, Marriage, Engagement, Birthday, Anniversaries & Public Events',
          'Phone & WhatsApp: +91 89519 85080',
          'Instagram Portfolio: @gandharvaa_events',
        ],
        note: 'Reserve 4–8 weeks ahead for peak auspicious muhurtham dates.',
      },
    ],
  },
  {
    id: 'catering-menu-guide',
    title: 'Catering & Traditional Banana-Leaf Guide',
    category: 'Catering Services',
    pagesCount: 3,
    fileSize: 'PDF • Printable',
    pdfUrl: '/brochures/gandharvaa-catering-guide.pdf',
    fileName: 'Gandharvaa-Events-Catering-Guide.pdf',
    coverImage: '/images/catering-09.webp',
    description:
      'Authentic Karnataka banana-leaf wedding sadya, gleaming brass chafing-dish buffets, live counters, and uniformed dining stewards.',
    pages: [
      {
        heading: 'Traditional Karnataka Banana-Leaf Sadya',
        subheading: 'Authentic Recipes Served With Warm Hospitality',
        bullets: [
          'Freshly laid banana leaves with festive sweets, kosambari & palya',
          'Traditional brass bucket & ladle service in festive attire',
          'Hygienic mineral water & organized seating batch flow',
          'Custom regional menus tailored to family traditions',
        ],
        note: 'Scalable from 150-guest home rituals to 2,500+ convention feasts.',
      },
      {
        heading: 'Mirror-Finish Brass Buffets & Live Counters',
        subheading: 'Reception & Sangeet Multi-Cuisine Dining',
        bullets: [
          'Gold-and-brass chafing dishes on illuminated mirror counters',
          'North Indian, South Indian, chaat & artisan dessert stations',
          'Uniformed, gloved chefs and dining-floor hospitality captains',
          'Dedicated VIP family dining zone and prompt clearance',
        ],
        note: 'Ask for custom tasting & menu planning during your studio visit.',
      },
      {
        heading: 'Schedule a Menu Tasting',
        subheading: 'Gandharvaa Events • Davangere',
        bullets: [
          'Hours: Mon – Sun, 9:30 AM – 8:30 PM',
          'Direct Phone & WhatsApp: +91 89519 85080',
          'Serving Davangere, Harihar, Chitradurga & Central Karnataka',
          'Rated 4.9★ across 30+ verified local client reviews',
        ],
        note: 'Tap Download PDF to save or share with your family.',
      },
    ],
  },
  {
    id: 'dj-special-entry-guide',
    title: 'Light Music, DJ & Special Entry Effects',
    category: 'Music & Special Effects',
    pagesCount: 3,
    fileSize: 'PDF • Printable',
    pdfUrl: '/brochures/gandharvaa-dj-special-entry-guide.pdf',
    fileName: 'Gandharvaa-Events-DJ-Special-Entry-Guide.pdf',
    coverImage: '/images/entry-05.webp',
    description:
      'Sangeet DJ consoles, concert truss lighting, acoustic light music ensembles, smokeless cold-spark fountains, low fog, and mirror aisles.',
    pages: [
      {
        heading: 'Special Couple Entry & Atmospheric Effects',
        subheading: 'Cinema-Grade Grand Entrances Without Smoke or Odor',
        bullets: [
          'Synchronized smokeless cold-spark pyro fountains',
          'Rolling dry-ice low-lying cloud carpet along the aisle',
          'Reflective mirror walkways framed by fresh floral borders',
          'Fairy-lit garden canopies & warm spotlit couple reveals',
        ],
        note: 'Supervised by trained effects technicians safe for indoor halls.',
      },
      {
        heading: 'Light Music, Live Bands & Sangeet DJ',
        subheading: 'High-Clarity Audio & Concert Beam Lighting',
        bullets: [
          'Club-grade DJ decks with curated Kannada, Hindi & global sets',
          'Acoustic light music & instrumental welcomes for muhurtham',
          'Line-array PA speakers and intelligent moving-head truss lights',
          'Seamless stage mic & anchor coordination',
        ],
        note: 'Tailored sound pressure for both intimate indoor ballrooms and open lawns.',
      },
      {
        heading: 'Book Your Production Date',
        subheading: 'Gandharvaa Events • Davangere',
        bullets: [
          "Address: #861/12, Shivukumar Swamy Badavane, 1st Stage, Near St. John's School, Davangere 577005",
          'Phone & WhatsApp: +91 89519 85080 (Rakesh M)',
          'Instagram: @gandharvaa_events',
          "Complete Services: Tent House, Decor, Catering, DJ, Photo/Video, Mehandi, Make-up & Melody's",
        ],
        note: 'Download this guide or chat on WhatsApp for live availability.',
      },
    ],
  },
];
