export type ScentFamily =
  | 'Woody'
  | 'Fresh'
  | 'Floral'
  | 'Oriental'
  | 'Smoky'
  | 'Spicy'
  | 'Citrus'
  | 'Gourmand'
  | 'Aquatic'
  | 'Aromatic';

export type ProductFormat =
  | 'Perfume Spray'
  | 'Private Blends'
  | 'Perfume Roll-Ons'
  | 'Solid Perfume'
  | 'Hair & Body Mist'
  | 'Elixir Series'
  | 'Candles'
  | 'Beard Balm'
  | 'Discovery Set'
  | 'Car Perfume'
  | 'Order Samples';

export type Concentration =
  | 'Eau De Parfum'
  | 'Extrait de Parfum'
  | 'Private Blend Extrait'
  | 'Solid Perfume'
  | 'Concentrated Oil'
  | 'Perfume Roll-On'
  | 'Hair & Body Mist'
  | 'Scented Candle'
  | 'Beard Balm'
  | 'Discovery Set'
  | 'Car Perfume'
  | 'Sample Vial';

export type BottleVolume = '12 g' | '15 ml' | '50 ml' | '100 ml' | 'Set of 4' | '2 ml';

export type Gender = 'Unisex' | 'Men' | 'Women';

export type Currency = 'INR' | 'USD' | 'EUR';

export type LongevityLevel = '6-8 Hours' | '8-12 Hours' | '12+ Hours (Beast Mode)';

export type ProjectionLevel = 'Moderate' | 'Strong' | 'Nuclear';

export type ScentNoteTag =
  | 'Amber'
  | 'Animalic'
  | 'Aquatic'
  | 'Aromatic'
  | 'Citrus'
  | 'Earthy'
  | 'Floral'
  | 'Fresh'
  | 'Fruity'
  | 'Gourmand'
  | 'Green'
  | 'Incense'
  | 'Leather'
  | 'Musky'
  | 'Mysterious'
  | 'Oriental'
  | 'Oud'
  | 'Patchouli'
  | 'Smoky'
  | 'Spicy'
  | 'Tobacco'
  | 'Vanilla'
  | 'Woody';

export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Review {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface VisualStyle {
  liquidColor: string;
  bottleTint: string;
  accentColor: string;
  capStyle: 'matte-black' | 'brushed-gold' | 'silver';
  themeMode: 'dark' | 'light' | 'amber';
}

export interface Product {
  id: string;
  name: string;
  frenchSubtitle: string;
  inspiredBy?: string;
  format: ProductFormat;
  concentration: Concentration;
  scentFamily: ScentFamily;
  gender: Gender;
  longevity: LongevityLevel;
  projection: ProjectionLevel;
  season: 'Winter, Monsoon' | 'Summer' | 'All-Weather' | string;
  notesLine: string; // e.g., "Citrus Amber Musky Spicy"
  noteTags: ScentNoteTag[];
  description: string;
  inspiration: string;
  perfumerNotes: string;
  mrp: number;
  availableVolumes: BottleVolume[];
  volumePrices: Partial<Record<BottleVolume, number>>;
  defaultVolume: BottleVolume;
  priceRangeLabel?: string; // e.g. "Rs. 249 - 399"
  actionType?: 'add' | 'select-options' | 'sold-out';
  notes: FragranceNotes;
  rating: number;
  reviewsCount: number;
  inStock: boolean;
  stockCount: number;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
  imageUrl?: string;
  visualStyle: VisualStyle;
  reviews: Review[];
}

export interface CartItem {
  id: string;
  product: Product;
  selectedVolume: BottleVolume;
  quantity: number;
  unitPrice: number;
  complimentarySamples: string[];
  engravingText?: string;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered';

export interface OrderCustomer {
  name: string;
  email: string;
  phone: string;
  address: string;
  apartment?: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shippingFee: number;
  total: number;
  deliveryMethod: 'standard' | 'express';
  customer: OrderCustomer;
  paymentMethod: 'card' | 'upi' | 'cod';
  status: OrderStatus;
  estimatedDelivery: string;
  trackingNumber: string;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'error';
  title: string;
  description?: string;
}

export interface BrandConfig {
  brandName: string;
  shortMonogram: string;
  tagline: string;
  description: string;
  logoUrl: string;
  logoDisplayMode: 'text-only' | 'logo-only' | 'logo-and-text';
  logoHeightPx: number;
  primaryAccentColor: string;
  announcementMessages: string[];
  copyrightText: string;
  instagramHandle: string;
  supportEmail: string;
  studioLocation: string;
}

