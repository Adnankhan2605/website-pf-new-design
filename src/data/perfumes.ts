import { Product, ScentNoteTag } from '../types';

export const ALL_23_SCENT_NOTES: {
  name: ScentNoteTag;
  subtitle: string;
  accent: string;
  bg: string;
}[] = [
  { name: 'Amber', subtitle: 'Warm Golden Resin', accent: '#B45309', bg: '#FDF8F2' },
  { name: 'Animalic', subtitle: 'Sensual Skin Accords', accent: '#57534E', bg: '#F7F5F2' },
  { name: 'Aquatic', subtitle: 'Crisp Marine Breeze', accent: '#0369A1', bg: '#F2F8FB' },
  { name: 'Aromatic', subtitle: 'Herbal Lavender & Sage', accent: '#15803D', bg: '#F3F8F4' },
  { name: 'Citrus', subtitle: 'Zesty Bergamot & Grapefruit', accent: '#CA8A04', bg: '#FDFBF2' },
  { name: 'Earthy', subtitle: 'Vetiver & Wet Soil', accent: '#4D7C0F', bg: '#F5F7F2' },
  { name: 'Floral', subtitle: 'Rose, Neroli & Jasmine', accent: '#BE185D', bg: '#FCF3F7' },
  { name: 'Fresh', subtitle: 'Clean Dewy Air', accent: '#0284C7', bg: '#F2F9FC' },
  { name: 'Fruity', subtitle: 'Ripe Berries & Orchard', accent: '#C2410C', bg: '#FCF6F2' },
  { name: 'Gourmand', subtitle: 'Roasted Coffee & Caramel', accent: '#78350F', bg: '#F9F5F2' },
  { name: 'Green', subtitle: 'Crushed Leaves & Fig', accent: '#166534', bg: '#F2F7F4' },
  { name: 'Incense', subtitle: 'Sacred Temple Smoke', accent: '#44403C', bg: '#F6F5F3' },
  { name: 'Leather', subtitle: 'Suede & Saddle Hide', accent: '#5C3A21', bg: '#F8F4F1' },
  { name: 'Musky', subtitle: 'Velvet White Musk', accent: '#6B7280', bg: '#F7F7F8' },
  { name: 'Mysterious', subtitle: 'Nocturnal Alchemy', accent: '#312E81', bg: '#F4F4FA' },
  { name: 'Oriental', subtitle: 'Exotic Spiced Resins', accent: '#991B1B', bg: '#FCF3F3' },
  { name: 'Oud', subtitle: 'Aged Agarwood Heart', accent: '#292524', bg: '#F5F4F3' },
  { name: 'Patchouli', subtitle: 'Dark Indonesian Leaf', accent: '#3F6212', bg: '#F4F7F1' },
  { name: 'Smoky', subtitle: 'Charred Woods & Tar', accent: '#1C1917', bg: '#F4F4F4' },
  { name: 'Spicy', subtitle: 'Cardamom, Pepper & Clove', accent: '#9A3412', bg: '#FBF4F1' },
  { name: 'Tobacco', subtitle: 'Cured Havana Leaf', accent: '#713F12', bg: '#F9F6F1' },
  { name: 'Vanilla', subtitle: 'Madagascar Bourbon Pod', accent: '#A16207', bg: '#FCF9F2' },
  { name: 'Woody', subtitle: 'Sandalwood & Cedar', accent: '#654321', bg: '#F8F5F1' }
];

export const INITIAL_PERFUMES: Product[] = [
  {
    id: 'em5-opulent-patchouli',
    name: 'Opulent Patchouli | Eau De Parfum',
    frenchSubtitle: 'Earthy Indonesian Patchouli & Warm Amber',
    inspiredBy: 'House of EM5 Signature Eau De Parfum',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Woody',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'Winter, Monsoon',
    notesLine: 'Patchouli Earthy Woody Amber',
    noteTags: ['Patchouli', 'Earthy', 'Woody', 'Amber', 'Oriental'],
    description:
      'A rich, grounding symphony of dark Indonesian patchouli leaves aged with warm golden amber, labdanum resin, and creamy sandalwood.',
    inspiration:
      'Monsoon evenings in an heirloom spice library—velvety, resinous, and magnetic.',
    perfumerNotes:
      'Triple-distilled patchouli fraction removes harsh camphor edges, leaving a smooth chocolate-woody trail.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Spiced Bergamot', 'Cinnamon Bark', 'Coriander'],
      heart: ['Dark Indonesian Patchouli', 'Cedarwood', 'Vetiver'],
      base: ['Golden Amber', 'Benzoin Siam', 'White Musk']
    },
    rating: 4.9,
    reviewsCount: 412,
    inStock: true,
    stockCount: 58,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#3E2723',
      bottleTint: 'rgba(62, 39, 35, 0.3)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: [
      {
        id: 'rev-op1',
        author: 'Rohan Malhotra',
        location: 'New Delhi',
        rating: 5,
        date: 'November 18, 2026',
        title: 'Rich, earthy, and lasts 10+ hours',
        comment: 'The patchouli and amber drydown is pure luxury during monsoon and winter evenings.',
        verified: true
      }
    ]
  },
  {
    id: 'em5-tygar-edp',
    name: 'Tygar | Eau De Parfum',
    frenchSubtitle: 'Sparkling Grapefruit & Ambroxan Woods',
    inspiredBy: 'Inspired by Bvlgari Le Gemme Tygar',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Citrus',
    gender: 'Men',
    longevity: '8-12 Hours',
    projection: 'Nuclear',
    season: 'Summer',
    notesLine: 'Citrus Amber Musky Spicy',
    noteTags: ['Citrus', 'Amber', 'Musky', 'Spicy', 'Fresh', 'Woody'],
    description:
      'An explosive burst of ruby grapefruit and fresh ginger layered over a deep, radiant core of high-grade ambroxan, cedar, and clean musk.',
    inspiration:
      'Golden cat’s-eye gemstone glowing under the midday sun—razor-sharp freshness with beast-mode projection.',
    perfumerNotes:
      'Overdosed natural grapefruit peel oil locked with 18% ambroxan for unmatched summer performance.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Ruby Grapefruit', 'Fresh Ginger', 'Bergamot'],
      heart: ['Ambroxan', 'Nutmeg', 'Aromatic Woods'],
      base: ['Clean Musk', 'Vetiver', 'Virginia Cedar']
    },
    rating: 4.9,
    reviewsCount: 928,
    inStock: true,
    stockCount: 84,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#D97706',
      bottleTint: 'rgba(217, 119, 6, 0.25)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'amber'
    },
    reviews: [
      {
        id: 'rev-ty1',
        author: 'Kabir Deshmukh',
        location: 'Mumbai',
        rating: 5,
        date: 'November 14, 2026',
        title: 'Ultimate summer compliment beast',
        comment: 'That juicy grapefruit + ambroxan trail projects across the room even in Mumbai humidity.',
        verified: true
      }
    ]
  },
  {
    id: 'em5-coffee-elixir',
    name: 'Coffee Elixir | Eau De Parfum',
    frenchSubtitle: 'Roasted Arabica Bean, Cardamom & Vanilla',
    inspiredBy: 'House of EM5 Elixir Series',
    format: 'Elixir Series',
    concentration: 'Eau De Parfum',
    scentFamily: 'Gourmand',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Strong',
    season: 'Winter, Monsoon',
    notesLine: 'Gourmand Vanilla Spicy Amber',
    noteTags: ['Gourmand', 'Vanilla', 'Spicy', 'Amber', 'Oriental'],
    description:
      'Dark roasted Arabica coffee beans freshly ground with green cardamom pods, melted caramel, and Madagascar bourbon vanilla.',
    inspiration:
      'First pour of artisanal espresso in a candlelit café on a rainy evening.',
    perfumerNotes:
      'CO2-extracted coffee absolute paired with warm tonka bean for an authentic, non-synthetic roast.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 499,
      '15 ml': 299
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Roasted Arabica Coffee', 'Green Cardamom'],
      heart: ['Salted Caramel', 'Dark Cacao', 'Cinnamon'],
      base: ['Madagascar Vanilla', 'Amberwood', 'Tonka Bean']
    },
    rating: 4.8,
    reviewsCount: 514,
    inStock: true,
    stockCount: 46,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#2E1A0F',
      bottleTint: 'rgba(46, 26, 15, 0.45)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-halfeti-leather-solid',
    name: 'Halfeti Leather | Solid Perfume',
    frenchSubtitle: 'Alcohol-Free Pocket Balm · Black Rose, Oud & Leather',
    inspiredBy: 'Inspired by Penhaligon’s Halfeti Leather',
    format: 'Solid Perfume',
    concentration: 'Solid Perfume',
    scentFamily: 'Oriental',
    gender: 'Unisex',
    longevity: '6-8 Hours',
    projection: 'Moderate',
    season: 'All-Weather',
    notesLine: 'Leather Oud Spicy Floral Woody',
    noteTags: ['Leather', 'Oud', 'Spicy', 'Floral', 'Woody', 'Smoky'],
    description:
      'Alcohol-free beeswax, organic shea butter, and cold-pressed jojoba balm infused with dark Turkish rose, cardamom, saffron, saddle leather, and smoky oud.',
    inspiration:
      'Zero-spill pocket luxury crafted for travel bags, flights, and layering underneath liquid sprays.',
    perfumerNotes:
      'Apply on wrists and neck before spraying your EDP to boost fragrance longevity by 4+ hours.',
    mrp: 699,
    availableVolumes: ['12 g'],
    volumePrices: {
      '12 g': 349
    },
    defaultVolume: '12 g',
    actionType: 'add',
    notes: {
      top: ['Cardamom', 'Saffron', 'Bergamot'],
      heart: ['Black Turkish Rose', 'Cinnamon', 'Nutmeg'],
      base: ['Saddle Leather', 'Smoked Oud', 'Beeswax & Jojoba']
    },
    rating: 4.8,
    reviewsCount: 389,
    inStock: true,
    stockCount: 92,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#1F1B18',
      bottleTint: 'rgba(31, 27, 24, 0.4)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-vanilla-noir',
    name: 'Vanilla Noir | Eau De Parfum',
    frenchSubtitle: 'Dark Bourbon Vanilla, Smoked Woods & Tonka',
    inspiredBy: 'House of EM5 Private Blends',
    format: 'Private Blends',
    concentration: 'Eau De Parfum',
    scentFamily: 'Oriental',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Strong',
    season: 'Winter, Monsoon',
    notesLine: 'Vanilla Aromatic Woody Powdery',
    noteTags: ['Vanilla', 'Aromatic', 'Woody', 'Amber', 'Gourmand', 'Smoky'],
    description:
      'An intoxicating nocturnal vanilla wrapped in charred cedarwood, black pepper, cashmere musk, and roasted tonka bean.',
    inspiration:
      'Smoky vanilla bean pods curing beside an open hearth.',
    perfumerNotes:
      'Balances dark resinous incense with creamy Madagascar vanilla so it remains sophisticated and unisex.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    priceRangeLabel: 'Rs. 249 - 449',
    actionType: 'select-options',
    notes: {
      top: ['Pink Pepper', 'Anise', 'Bergamot'],
      heart: ['Madagascar Vanilla', 'Cashmere Wood', 'Incense'],
      base: ['Roasted Tonka', 'Dark Amber', 'Velvet Musk']
    },
    rating: 4.9,
    reviewsCount: 621,
    inStock: true,
    stockCount: 64,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#4A2511',
      bottleTint: 'rgba(74, 37, 17, 0.35)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-sundarban-50ml',
    name: 'Sundarban 50ml Perfume Spray',
    frenchSubtitle: 'Wild Mangrove Woods, Green Vetiver & Petrichor',
    inspiredBy: 'House of EM5 India Heritage Series',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Woody',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Green Earthy Woody Fresh',
    noteTags: ['Green', 'Earthy', 'Woody', 'Fresh', 'Aquatic', 'Aromatic'],
    description:
      'Lush emerald foliage, rain-soaked vetiver roots, wild honeyed florals, and ancient driftwood inspired by the mystic Sundarban delta.',
    inspiration:
      'Mist rising through dense coastal mangrove forests at dawn.',
    perfumerNotes:
      'Haitian and Ruh Khus vetiver blended with crisp cypress and oakmoss.',
    mrp: 1499,
    availableVolumes: ['50 ml'],
    volumePrices: {
      '50 ml': 449
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Crushed Green Leaves', 'Bergamot', 'Rain Accord'],
      heart: ['Ruh Khus Vetiver', 'Cypress', 'Wild Honey Blossom'],
      base: ['Mangrove Driftwood', 'Oakmoss', 'Earthy Patchouli']
    },
    rating: 4.8,
    reviewsCount: 318,
    inStock: true,
    stockCount: 51,
    isBestseller: false,
    isFeatured: true,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#1B4332',
      bottleTint: 'rgba(27, 67, 50, 0.3)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-g-oud',
    name: 'G Oud | Eau De Parfum',
    frenchSubtitle: 'Royal Agarwood, Saffron & Damask Rose',
    inspiredBy: 'Inspired by Gucci Oud Intense',
    format: 'Private Blends',
    concentration: 'Eau De Parfum',
    scentFamily: 'Oriental',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Nuclear',
    season: 'Winter, Monsoon',
    notesLine: 'Woody Oud Spicy Aromatic',
    noteTags: ['Woody', 'Oud', 'Spicy', 'Aromatic', 'Oriental', 'Amber'],
    description:
      'Opulent, velvety agarwood intertwined with crimson saffron threads, raspberry liqueur, Bulgarian rose, and golden amber.',
    inspiration:
      'Regal evening attire—commanding, warm, and endlessly sophisticated.',
    perfumerNotes:
      'Macerated with aged oud oil and patchouli for a zero-skank, ultra-luxurious trail.',
    mrp: 1699,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 499,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    priceRangeLabel: 'Rs. 249 - 499',
    actionType: 'select-options',
    notes: {
      top: ['Raspberry', 'Saffron', 'Pear'],
      heart: ['Bulgarian Rose', 'Orange Blossom'],
      base: ['Royal Agarwood (Oud)', 'Amber', 'Patchouli', 'Musk']
    },
    rating: 4.9,
    reviewsCount: 540,
    inStock: true,
    stockCount: 39,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#291E1C',
      bottleTint: 'rgba(41, 30, 28, 0.42)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-woody-oud',
    name: 'Woody Oud | Eau De Parfum',
    frenchSubtitle: 'Rare Oud Wood, Cardamom & Mysore Sandalwood',
    inspiredBy: 'Inspired by Tom Ford Oud Wood',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Woody',
    gender: 'Men',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Woody Oud Spicy Warm',
    noteTags: ['Woody', 'Oud', 'Spicy', 'Amber', 'Aromatic'],
    description:
      'Clean, tailored agarwood blended with exotic rosewood, green cardamom, Sichuan pepper, smoky vetiver, and creamy sandalwood.',
    inspiration:
      'Bespoke charcoal suiting—boardroom elegance meets evening allure.',
    perfumerNotes:
      'Our #1 versatile oud for men who want woody sophistication without overpowering heaviness.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Green Cardamom', 'Brazilian Rosewood', 'Chinese Pepper'],
      heart: ['Smoky Oud Wood', 'Mysore Sandalwood', 'Vetiver'],
      base: ['Tonka Bean', 'Vanilla', 'Golden Amber']
    },
    rating: 4.9,
    reviewsCount: 1120,
    inStock: true,
    stockCount: 72,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#4A3B32',
      bottleTint: 'rgba(74, 59, 50, 0.35)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-imagination-edp',
    name: 'Imagination | Eau De Parfum',
    frenchSubtitle: 'Ceylon Black Tea, Calabrian Citron & Ambrox',
    inspiredBy: 'Inspired by Louis Vuitton Imagination',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Fresh',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'Summer',
    notesLine: 'Citrus Fresh Aromatic Spicy',
    noteTags: ['Citrus', 'Fresh', 'Aromatic', 'Spicy', 'Amber', 'Green'],
    description:
      'Luminous Calabrian citron and Sicilian orange fused with Nigerian ginger, Tunisia neroli, smoky Ceylon black tea, and crisp ambroxan.',
    inspiration:
      'White linen shirts billowing over a Mediterranean terrace at sunrise.',
    perfumerNotes:
      'The black tea and cinnamon heart gives this citrus fragrance unexpected 10-hour depth.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Calabrian Citron', 'Sicilian Orange', 'Bergamot'],
      heart: ['Tunisian Neroli', 'Nigerian Ginger', 'Ceylon Cinnamon'],
      base: ['Chinese Black Tea', 'Ambroxan', 'Guaiac Wood']
    },
    rating: 4.9,
    reviewsCount: 745,
    inStock: true,
    stockCount: 63,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#7DD3FC',
      bottleTint: 'rgba(125, 211, 252, 0.2)',
      accentColor: '#C59B4E',
      capStyle: 'silver',
      themeMode: 'light'
    },
    reviews: []
  },
  {
    id: 'em5-neroli-edp',
    name: 'Neroli | Eau De Parfum',
    frenchSubtitle: 'Mediterranean Orange Blossom & Crisp Petitgrain',
    inspiredBy: 'Inspired by Tom Ford Neroli Portofino',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Floral',
    gender: 'Unisex',
    longevity: '6-8 Hours',
    projection: 'Moderate',
    season: 'Summer',
    notesLine: 'Citrus Floral Fresh Aromatic',
    noteTags: ['Citrus', 'Floral', 'Fresh', 'Aromatic', 'Green', 'Musky'],
    description:
      'Sun-drenched Tunisian neroli blossoms, Italian blood mandarin, lemon verbena, lavender, and crisp white amber.',
    inspiration:
      'Turquoise coastal waters and blooming citrus groves along the Italian Riviera.',
    perfumerNotes:
      'Pure steam-distilled orange blossom water character anchored by white musk.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Bergamot', 'Mandarin Orange', 'Lemon', 'Petitgrain'],
      heart: ['Tunisian Neroli', 'Orange Blossom', 'Jasmine'],
      base: ['White Amber', 'Angelica', 'Ambrette Musk']
    },
    rating: 4.7,
    reviewsCount: 312,
    inStock: true,
    stockCount: 48,
    isBestseller: false,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#14B8A6',
      bottleTint: 'rgba(20, 184, 166, 0.2)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'light'
    },
    reviews: []
  },
  {
    id: 'em5-ocean-breeze',
    name: 'Ocean Breeze | Eau De Parfum',
    frenchSubtitle: 'Salted Sea Spray, Driftwood & Mineral Sage',
    inspiredBy: 'House of EM5 Aquatic Collection',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Aquatic',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Moderate',
    season: 'Summer',
    notesLine: 'Aquatic Fresh CitrusMusky',
    noteTags: ['Aquatic', 'Fresh', 'Citrus', 'Musky', 'Aromatic', 'Woody'],
    description:
      'Crisp Atlantic sea salt, crushed sage leaves, grapefruit zest, and sun-bleached driftwood.',
    inspiration:
      'Barefoot walks along windswept cliffs with cool ocean spray in the air.',
    perfumerNotes:
      'Mineral calone and ambrette seed create a breezy, skin-hugging marine aura.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Sea Salt', 'Grapefruit', 'Marine Accord'],
      heart: ['Clary Sage', 'Ambrette Seed', 'Seaweed'],
      base: ['Sun-Bleached Driftwood', 'Mineral Musk', 'Cedar']
    },
    rating: 4.8,
    reviewsCount: 405,
    inStock: true,
    stockCount: 55,
    isBestseller: false,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#0284C7',
      bottleTint: 'rgba(2, 132, 199, 0.2)',
      accentColor: '#C59B4E',
      capStyle: 'silver',
      themeMode: 'light'
    },
    reviews: []
  },
  {
    id: 'em5-fireplace',
    name: 'Fireplace | Eau De Parfum',
    frenchSubtitle: 'Roasted Chestnut, Clove Smoke & Guaiac Wood',
    inspiredBy: 'Inspired by Maison Margiela By the Fireplace',
    format: 'Private Blends',
    concentration: 'Eau De Parfum',
    scentFamily: 'Smoky',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Strong',
    season: 'Winter, Monsoon',
    notesLine: 'Smoky Woody Vanilla Spicy',
    noteTags: ['Smoky', 'Woody', 'Vanilla', 'Spicy', 'Gourmand', 'Amber'],
    description:
      'Crackling guaiac wood embers, roasted chestnuts, warm clove oil, and sweet Peru balsam vanilla.',
    inspiration:
      'Cozy winter cabin warmth as snow falls outside and logs crackle in the hearth.',
    perfumerNotes:
      'Smoky cade oil softened with lush vanilla so it smells like toasted marshmallow and noble woods.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Clove Bud', 'Pink Pepper', 'Orange Flower'],
      heart: ['Roasted Chestnut', 'Guaiac Wood', 'Juniper'],
      base: ['Madagascar Vanilla', 'Peru Balsam', 'Cashmeran']
    },
    rating: 4.9,
    reviewsCount: 589,
    inStock: true,
    stockCount: 42,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#9A3412',
      bottleTint: 'rgba(154, 52, 18, 0.3)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'amber'
    },
    reviews: []
  },
  {
    id: 'em5-pause-edp',
    name: 'Pause | Eau De Parfum',
    frenchSubtitle: 'Mysterious Incense, Myrrh & Smoked Oregano',
    inspiredBy: 'Inspired by Amouage Interlude Man',
    format: 'Private Blends',
    concentration: 'Eau De Parfum',
    scentFamily: 'Oriental',
    gender: 'Men',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Nuclear',
    season: 'Winter, Monsoon',
    notesLine: 'Incense Smoky Amber Spicy Oud',
    noteTags: ['Incense', 'Smoky', 'Amber', 'Spicy', 'Oud', 'Mysterious', 'Leather'],
    description:
      'Known as the Blue Beast—an extraordinary collision of pimento berry, oregano, sacred frankincense, opoponax myrrh, leather, and agarwood smoke.',
    inspiration:
      'A moment of calm reflection amidst creative chaos.',
    perfumerNotes:
      'One of our highest-concentrated formulations; 2 sprays easily last 16+ hours on fabric.',
    mrp: 1699,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 499,
      '15 ml': 299
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Bergamot', 'Oregano', 'Pimento Berry'],
      heart: ['Frankincense', 'Opoponax', 'Amber', 'Cistus'],
      base: ['Smoked Leather', 'Agarwood (Oud)', 'Patchouli', 'Sandalwood']
    },
    rating: 4.9,
    reviewsCount: 482,
    inStock: true,
    stockCount: 33,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#1E3A8A',
      bottleTint: 'rgba(30, 58, 138, 0.35)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-ispahan-edp',
    name: 'Ispahan | Eau De Parfum',
    frenchSubtitle: 'Damask Rose, Labdanum & Laotian Oud',
    inspiredBy: 'Inspired by Dior Oud Ispahan',
    format: 'Private Blends',
    concentration: 'Eau De Parfum',
    scentFamily: 'Oriental',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Strong',
    season: 'Winter, Monsoon',
    notesLine: 'Floral Oud Amber Oriental Woody',
    noteTags: ['Floral', 'Oud', 'Amber', 'Oriental', 'Woody', 'Animalic'],
    description:
      'Velvety Damask rose petals drenched in golden labdanum resin, saffron spice, and smoky Laotian oud.',
    inspiration:
      'Palatial Persian gardens at twilight.',
    perfumerNotes:
      'Rich floral-oud harmony prized for weddings and festive celebrations.',
    mrp: 1499,
    availableVolumes: ['50 ml'],
    volumePrices: {
      '50 ml': 449
    },
    defaultVolume: '50 ml',
    actionType: 'sold-out',
    notes: {
      top: ['Labdanum', 'Rose Water'],
      heart: ['Damask Rose', 'Saffron', 'Patchouli'],
      base: ['Laotian Oud', 'Sandalwood', 'Cedar']
    },
    rating: 4.8,
    reviewsCount: 367,
    inStock: false,
    stockCount: 0,
    isBestseller: false,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#881337',
      bottleTint: 'rgba(136, 19, 55, 0.32)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-million-edp',
    name: 'Million | Eau De Parfum',
    frenchSubtitle: 'Blood Mandarin, Cinnamon Bark & Golden Leather',
    inspiredBy: 'Inspired by Paco Rabanne 1 Million',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Spicy',
    gender: 'Men',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Spicy Amber Leather Citrus Woody',
    noteTags: ['Spicy', 'Amber', 'Leather', 'Citrus', 'Woody', 'Fruity'],
    description:
      'Sparkling blood mandarin and cool peppermint collide with warm Ceylon cinnamon, rose absolute, blonde leather, and amberketal.',
    inspiration:
      'Unapologetic charisma and nightlife magnetism.',
    perfumerNotes:
      'A crowd-pleasing party staple with magnetic sweet-spicy projection.',
    mrp: 1499,
    availableVolumes: ['50 ml', '15 ml'],
    volumePrices: {
      '50 ml': 449,
      '15 ml': 249
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Blood Mandarin', 'Grapefruit', 'Peppermint'],
      heart: ['Cinnamon Bark', 'Spiced Rose'],
      base: ['Blonde Leather', 'Amber', 'White Woods', 'Patchouli']
    },
    rating: 4.8,
    reviewsCount: 890,
    inStock: true,
    stockCount: 77,
    isBestseller: true,
    isFeatured: true,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#CA8A04',
      bottleTint: 'rgba(202, 138, 4, 0.25)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'amber'
    },
    reviews: []
  },
  // Additional collections items so every collection & link has dedicated products
  {
    id: 'em5-aghori-extrait',
    name: 'Aghori | Extrait De Parfum',
    frenchSubtitle: 'Original Signature · Dark Smoky Oud & Myrrh',
    inspiredBy: 'House of EM5 Original Creation',
    format: 'Private Blends',
    concentration: 'Extrait de Parfum',
    scentFamily: 'Smoky',
    gender: 'Men',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Nuclear',
    season: 'Winter, Monsoon',
    notesLine: 'Smoky Oud Incense Leather Tobacco',
    noteTags: ['Smoky', 'Oud', 'Incense', 'Leather', 'Tobacco', 'Mysterious', 'Animalic'],
    description:
      'Our iconic beast-mode creation compounded at 30%+ oil concentration. Earthy smoked agarwood collides with dark cannabis accord, myrrh resin, worn leather, and warm amber.',
    inspiration:
      'Crafted as a fearless tribute to mystic ascetics and twilight rituals.',
    perfumerNotes:
      'Macerated for 90 days for nuclear projection and 14+ hour longevity.',
    mrp: 1999,
    availableVolumes: ['50 ml', '100 ml'],
    volumePrices: {
      '50 ml': 899,
      '100 ml': 1499
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['Smoked Oud', 'Black Pepper', 'Herbal Cannabis Accord'],
      heart: ['Myrrh Resin', 'Aged Tobacco Leaf', 'Night Jasmine'],
      base: ['Saddle Leather', 'Indonesian Patchouli', 'Warm Amber']
    },
    rating: 4.9,
    reviewsCount: 1420,
    inStock: true,
    stockCount: 62,
    isBestseller: true,
    isFeatured: false,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#1C1917',
      bottleTint: 'rgba(28, 25, 23, 0.48)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-barbershop-edp',
    name: 'Barbershop | Eau De Parfum',
    frenchSubtitle: 'Classic Fougère · Lavender, Oakmoss & Shaving Soap',
    inspiredBy: 'House of EM5 Aghori Barbershop Series',
    format: 'Perfume Spray',
    concentration: 'Eau De Parfum',
    scentFamily: 'Aromatic',
    gender: 'Men',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Aromatic Fresh Green Woody Leather',
    noteTags: ['Aromatic', 'Fresh', 'Green', 'Woody', 'Leather', 'Tobacco'],
    description:
      'Crisp French lavender, bergamot zest, and classic talcum soapiness over warm oakmoss and supple leather.',
    inspiration:
      'Old-world luxury barber salon—hot towels, sandalwood soap, and sharp tailoring.',
    perfumerNotes:
      'Timeless gentleman signature for daily office wear.',
    mrp: 1699,
    availableVolumes: ['50 ml'],
    volumePrices: {
      '50 ml': 799
    },
    defaultVolume: '50 ml',
    actionType: 'add',
    notes: {
      top: ['French Lavender', 'Calabrian Bergamot', 'Fresh Mint'],
      heart: ['Geranium Leaf', 'Clove Spice', 'Clean Talc Accord'],
      base: ['Oakmoss', 'Aged Tobacco', 'Worn Leather']
    },
    rating: 4.8,
    reviewsCount: 615,
    inStock: true,
    stockCount: 48,
    isBestseller: true,
    isFeatured: false,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#4B5563',
      bottleTint: 'rgba(75, 85, 99, 0.28)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'light'
    },
    reviews: []
  },
  {
    id: 'em5-tobacco-rollon',
    name: 'Tobacco Vanille | Perfume Roll-On',
    frenchSubtitle: 'Alcohol-Free Concentrated Oil Roll-On',
    inspiredBy: 'House of EM5 Perfume Roll-Ons',
    format: 'Perfume Roll-Ons',
    concentration: 'Perfume Roll-On',
    scentFamily: 'Spicy',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Strong',
    season: 'Winter, Monsoon',
    notesLine: 'Tobacco Vanilla Spicy Gourmand',
    noteTags: ['Tobacco', 'Vanilla', 'Spicy', 'Gourmand', 'Amber'],
    description:
      'Pure concentrated perfume oil roll-on blending cured Havana tobacco leaves with warm clove, cacao bean, and velvety Madagascar vanilla.',
    inspiration:
      'Pocket-sized pulse-point luxury with zero alcohol evaporation.',
    perfumerNotes:
      'Smooth stainless-steel rollerball glides effortlessly onto wrists and collarbones.',
    mrp: 799,
    availableVolumes: ['15 ml'],
    volumePrices: {
      '15 ml': 399
    },
    defaultVolume: '15 ml',
    actionType: 'add',
    notes: {
      top: ['Cured Tobacco Leaf', 'Ceylon Cinnamon', 'Ginger'],
      heart: ['Tonka Bean', 'Dark Cacao', 'Tobacco Blossom'],
      base: ['Madagascar Vanilla', 'Dried Fruits', 'Warm Woods']
    },
    rating: 4.9,
    reviewsCount: 320,
    inStock: true,
    stockCount: 54,
    isBestseller: false,
    isFeatured: false,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#78350F',
      bottleTint: 'rgba(120, 53, 15, 0.35)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'amber'
    },
    reviews: []
  },
  {
    id: 'em5-flora-mist',
    name: 'Velvet Peony & Pear | Hair & Body Mist',
    frenchSubtitle: 'Vitamin-Enriched Hydrating Fragrance Mist',
    inspiredBy: 'House of EM5 Hair & Body Mist',
    format: 'Hair & Body Mist',
    concentration: 'Hair & Body Mist',
    scentFamily: 'Floral',
    gender: 'Women',
    longevity: '6-8 Hours',
    projection: 'Moderate',
    season: 'Summer',
    notesLine: 'Floral Fruity Fresh Musky',
    noteTags: ['Floral', 'Fruity', 'Fresh', 'Musky', 'Green'],
    description:
      'Feather-light hydrating hair and body mist infused with dewy pink peony, white gardenia, sparkling pear blossom, and cashmere musk.',
    inspiration:
      'Post-shower botanical radiance safe for hair strands and sun-kissed skin.',
    perfumerNotes:
      'Enriched with plant glycerin so it never dries out hair.',
    mrp: 999,
    availableVolumes: ['100 ml'],
    volumePrices: {
      '100 ml': 399
    },
    defaultVolume: '100 ml',
    actionType: 'add',
    notes: {
      top: ['Crisp Pear Blossom', 'Italian Mandarin', 'Red Berries'],
      heart: ['White Gardenia', 'Pink Peony', 'Frangipani'],
      base: ['Brown Sugar Accord', 'White Musk']
    },
    rating: 4.8,
    reviewsCount: 284,
    inStock: true,
    stockCount: 65,
    isBestseller: false,
    isFeatured: false,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#DB2777',
      bottleTint: 'rgba(219, 39, 119, 0.2)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'light'
    },
    reviews: []
  },
  {
    id: 'em5-oud-amber-candle',
    name: 'Royal Oud & Saffron | Scented Soy Candle',
    frenchSubtitle: 'Hand-Poured Artisanal Soy Wax Candle · Dual Wick',
    inspiredBy: 'House of EM5 Home Sanctuary Candles',
    format: 'Candles',
    concentration: 'Scented Candle',
    scentFamily: 'Oriental',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Oud Amber Incense Warm Woody',
    noteTags: ['Oud', 'Amber', 'Incense', 'Woody', 'Smoky'],
    description:
      '100% natural soy wax candle infused with House of EM5 fine fragrance oils—filling living spaces with warm saffron, damask rose, and smoky agarwood for 45+ hours of burn time.',
    inspiration:
      'Transform your living room or study into an opulent five-star sanctuary.',
    perfumerNotes:
      'Braided lead-free cotton wicks ensure an even, soot-free melt pool.',
    mrp: 1299,
    availableVolumes: ['100 ml'],
    volumePrices: {
      '100 ml': 599
    },
    defaultVolume: '100 ml',
    actionType: 'add',
    notes: {
      top: ['Kashmiri Saffron', 'Cinnamon'],
      heart: ['Damask Rose', 'Olibanum Incense'],
      base: ['Smoked Agarwood', 'Golden Amber', 'Sandalwood']
    },
    rating: 4.9,
    reviewsCount: 195,
    inStock: true,
    stockCount: 40,
    isBestseller: false,
    isFeatured: false,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#92400E',
      bottleTint: 'rgba(146, 64, 14, 0.35)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'amber'
    },
    reviews: []
  },
  {
    id: 'em5-sandalwood-beard-balm',
    name: 'Cedar & Mysore Sandal | Conditioning Beard Balm',
    frenchSubtitle: 'Argan, Shea & Jojoba Grooming Balm',
    inspiredBy: 'House of EM5 Men’s Grooming',
    format: 'Beard Balm',
    concentration: 'Beard Balm',
    scentFamily: 'Woody',
    gender: 'Men',
    longevity: '6-8 Hours',
    projection: 'Moderate',
    season: 'All-Weather',
    notesLine: 'Woody Aromatic Spicy Earthy',
    noteTags: ['Woody', 'Aromatic', 'Spicy', 'Earthy'],
    description:
      'Nourishing beard conditioning balm crafted with organic beeswax, argan oil, and shea butter scented with warm Mysore sandalwood, Atlas cedar, and black pepper.',
    inspiration:
      'Tames rogue flyaways, softens coarse beard hair, and leaves a refined woody scent all day.',
    perfumerNotes:
      'Non-greasy matte finish with natural hold.',
    mrp: 699,
    availableVolumes: ['12 g'],
    volumePrices: {
      '12 g': 349
    },
    defaultVolume: '12 g',
    actionType: 'add',
    notes: {
      top: ['Black Pepper', 'Bergamot'],
      heart: ['Atlas Cedarwood', 'Cardamom'],
      base: ['Mysore Sandalwood', 'Beeswax & Argan Oil']
    },
    rating: 4.8,
    reviewsCount: 210,
    inStock: true,
    stockCount: 52,
    isBestseller: false,
    isFeatured: false,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#3E2723',
      bottleTint: 'rgba(62, 39, 35, 0.35)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-discovery-coffret',
    name: 'Signature Discovery Set (4 × 15ml)',
    frenchSubtitle: 'Curated Gift Coffret of 4 Travel Sprays',
    inspiredBy: 'Includes Tygar, Woody Oud, Vanilla Noir & Opulent Patchouli',
    format: 'Discovery Set',
    concentration: 'Discovery Set',
    scentFamily: 'Woody',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Woody Citrus Vanilla Oud Amber',
    noteTags: ['Woody', 'Citrus', 'Vanilla', 'Oud', 'Amber', 'Patchouli'],
    description:
      'Experience four iconic House of EM5 Eau De Parfums in 15ml travel atomizers housed in a matte-black collector coffret.',
    inspiration:
      'Over 700 total sprays—built for fragrance discovery and luxury gifting.',
    perfumerNotes:
      'Each 15ml travel spray carries our full 30%+ concentration.',
    mrp: 1999,
    availableVolumes: ['Set of 4'],
    volumePrices: {
      'Set of 4': 999
    },
    defaultVolume: 'Set of 4',
    actionType: 'add',
    notes: {
      top: ['Ruby Grapefruit', 'Calabrian Bergamot', 'Saffron'],
      heart: ['Smoky Oud Wood', 'Indonesian Patchouli', 'Ambroxan'],
      base: ['Madagascar Vanilla', 'Golden Amber', 'Sandalwood']
    },
    rating: 4.9,
    reviewsCount: 720,
    inStock: true,
    stockCount: 44,
    isBestseller: true,
    isFeatured: false,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#1C1917',
      bottleTint: 'rgba(28, 25, 23, 0.4)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'dark'
    },
    reviews: []
  },
  {
    id: 'em5-car-perfume-oud',
    name: 'DriveTherapy Oud Wood | Car Perfume',
    frenchSubtitle: 'Hanging Beechwood Diffuser · 45 Days Diffusion',
    inspiredBy: 'House of EM5 Car Perfume Collection',
    format: 'Car Perfume',
    concentration: 'Car Perfume',
    scentFamily: 'Woody',
    gender: 'Unisex',
    longevity: '12+ Hours (Beast Mode)',
    projection: 'Moderate',
    season: 'All-Weather',
    notesLine: 'Woody Oud Spicy Aromatic',
    noteTags: ['Woody', 'Oud', 'Spicy', 'Aromatic', 'Amber'],
    description:
      'Elevate every commute into a serene luxury cabin retreat. Concentrated oud wood, green cardamom, and sandalwood diffused naturally through a sustainably harvested beechwood cap.',
    inspiration:
      'Zero headache, zero synthetic gas—pure botanical cabin aromatherapy.',
    perfumerNotes:
      'Invert for 3 seconds once a week to saturate the wooden diffuser cap.',
    mrp: 699,
    availableVolumes: ['15 ml'],
    volumePrices: {
      '15 ml': 399
    },
    defaultVolume: '15 ml',
    actionType: 'add',
    notes: {
      top: ['Green Cardamom', 'Rosewood'],
      heart: ['Agarwood (Oud)', 'Vetiver'],
      base: ['Warm Sandalwood', 'Tonka Bean', 'Amber']
    },
    rating: 4.8,
    reviewsCount: 310,
    inStock: true,
    stockCount: 60,
    isBestseller: false,
    isFeatured: false,
    isNewArrival: false,
    visualStyle: {
      liquidColor: '#78502B',
      bottleTint: 'rgba(120, 80, 43, 0.25)',
      accentColor: '#C59B4E',
      capStyle: 'brushed-gold',
      themeMode: 'amber'
    },
    reviews: []
  },
  {
    id: 'em5-custom-sample-pack',
    name: 'Order Samples | Custom 5 × 2ml Vial Kit',
    frenchSubtitle: 'Test 5 Fragrances On Skin Before Buying Full Bottles',
    inspiredBy: 'House of EM5 Sample Program',
    format: 'Order Samples',
    concentration: 'Sample Vial',
    scentFamily: 'Fresh',
    gender: 'Unisex',
    longevity: '8-12 Hours',
    projection: 'Strong',
    season: 'All-Weather',
    notesLine: 'Citrus Woody Oud Vanilla Fresh',
    noteTags: ['Citrus', 'Woody', 'Oud', 'Vanilla', 'Fresh', 'Amber'],
    description:
      'Order our 5-vial sample tester pack featuring Tygar, Opulent Patchouli, Woody Oud, Vanilla Noir, and Imagination in 2ml glass spray atomizers.',
    inspiration:
      'Risk-free home trial designed for fragrance explorers.',
    perfumerNotes:
      'Each 2ml vial offers 25–30 sprays (3–4 full wears per scent).',
    mrp: 499,
    availableVolumes: ['2 ml'],
    volumePrices: {
      '2 ml': 249
    },
    defaultVolume: '2 ml',
    actionType: 'add',
    notes: {
      top: ['Grapefruit', 'Citron', 'Bergamot'],
      heart: ['Oud Wood', 'Patchouli', 'Black Tea'],
      base: ['Bourbon Vanilla', 'Ambroxan', 'Amber']
    },
    rating: 4.9,
    reviewsCount: 512,
    inStock: true,
    stockCount: 110,
    isBestseller: false,
    isFeatured: false,
    isNewArrival: true,
    visualStyle: {
      liquidColor: '#C59B4E',
      bottleTint: 'rgba(197, 155, 78, 0.22)',
      accentColor: '#C59B4E',
      capStyle: 'matte-black',
      themeMode: 'light'
    },
    reviews: []
  }
];

export const COMPLIMENTARY_SAMPLES_LIST = [
  'Tygar (2ml EDP Vial)',
  'Opulent Patchouli (2ml EDP Vial)',
  'Woody Oud (2ml EDP Vial)',
  'Vanilla Noir (2ml EDP Vial)',
  'Imagination (2ml EDP Vial)',
  'Aghori (2ml Extrait Vial)',
  'Coffee Elixir (2ml EDP Vial)'
];

export const PROMO_CODES: Record<string, { discountPercent: number; description: string }> = {
  'EM510': { discountPercent: 10, description: '10% Welcome Offer' },
  'EM515': { discountPercent: 15, description: '15% Collector Cart Discount' },
  'EM520': { discountPercent: 20, description: '20% VIP Vault Privilege' },
  'AGHORI20': { discountPercent: 20, description: '20% Signature Extrait Offer' }
};

export const INITIAL_ORDERS = [
  {
    id: 'EM5-492810',
    date: 'November 24, 2026',
    items: [
      {
        id: 'em5-tygar-edp-50 ml',
        product: INITIAL_PERFUMES[1],
        selectedVolume: '50 ml' as const,
        quantity: 2,
        unitPrice: 449,
        complimentarySamples: ['Opulent Patchouli (2ml EDP Vial)', 'Woody Oud (2ml EDP Vial)']
      },
      {
        id: 'em5-halfeti-leather-solid-12 g',
        product: INITIAL_PERFUMES[3],
        selectedVolume: '12 g' as const,
        quantity: 2,
        unitPrice: 349,
        complimentarySamples: []
      }
    ],
    subtotal: 1596,
    discount: 159.6,
    promoCode: 'AUTO-10% (Orders > Rs. 1,499)',
    shippingFee: 0,
    total: 1436,
    deliveryMethod: 'express' as const,
    customer: {
      name: 'Siddharth Rao',
      email: 'siddharth.rao@example.in',
      phone: '+91 98201 44510',
      address: '402 Sea Breeze Apartments, Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400050',
      country: 'India'
    },
    paymentMethod: 'upi' as const,
    status: 'Delivered' as const,
    estimatedDelivery: 'Delivered on Nov 27, 2026',
    trackingNumber: 'BLUEDART-EM5-90812'
  },
  {
    id: 'EM5-503921',
    date: 'November 29, 2026',
    items: [
      {
        id: 'em5-discovery-coffret-Set of 4',
        product: INITIAL_PERFUMES[21],
        selectedVolume: 'Set of 4' as const,
        quantity: 1,
        unitPrice: 999,
        complimentarySamples: ['Tygar (2ml EDP Vial)', 'Vanilla Noir (2ml EDP Vial)']
      }
    ],
    subtotal: 999,
    discount: 0,
    shippingFee: 0,
    total: 999,
    deliveryMethod: 'standard' as const,
    customer: {
      name: 'Ananya Verma',
      email: 'ananya.verma@example.in',
      phone: '+91 98112 77832',
      address: 'B-18 Greater Kailash Part II',
      city: 'New Delhi',
      state: 'Delhi',
      postalCode: '110048',
      country: 'India'
    },
    paymentMethod: 'cod' as const,
    status: 'Shipped' as const,
    estimatedDelivery: 'Arriving Dec 3, 2026',
    trackingNumber: 'DELHIVERY-EM5-61420'
  }
];
