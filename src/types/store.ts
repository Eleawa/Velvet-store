export type MenuCategory = 'all' | 'cakes' | 'jars-boxes' | 'gluten-friendly';

export type CustomTierId = '6in' | '8in' | 'two-tier';

export interface CakeSizeOption {
  id: 'small' | 'medium' | 'large';
  label: string;
  servings: string;
  price: number;
  image?: string;
  imageAlt?: string;
}

export interface CakeFlavorTheme {
  tintBg: string;
  accentText: string;
}

export interface MenuItem {
  id: string;
  name: string;
  shortNote: string;
  tastingNotes: string;
  category: Exclude<MenuCategory, 'all'>;
  tag?: string;
  allergens: string[];
  image: string;
  imageAlt: string;
  servingTemp: string;
  leadTime: string;
  flavorTheme: CakeFlavorTheme;
  sizes: CakeSizeOption[];
}

export interface CustomTierOption {
  id: CustomTierId;
  label: string;
  tiers: 1 | 2;
  servings: string;
  basePrice: number;
}

export interface TierPhoto {
  src: string;
  alt: string;
}

export interface CustomFlavorCombo {
  id: string;
  label: string;
  description: string;
  thumbnail: string;
  imagesByTier: Record<CustomTierId, TierPhoto>;
  insideImage: string;
  insideAlt: string;
  spongeNote: string;
  fillingNote: string;
  finishNote: string;
  upcharge: number;
}

export interface CartItem {
  cartId: string;
  type: 'menu' | 'custom';
  name: string;
  subtitle: string;
  unitPrice: number;
  quantity: number;
  image: string;
  inscription?: string;
  servings: string;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export type TestimonialOccasion = 'all' | 'birthdays' | 'two-tier' | 'gifting';

export interface Testimonial {
  id: string;
  authorName: string;
  authorHandle: string;
  initials: string;
  avatarBg: string;
  avatarText: string;
  rating: 5;
  source: 'Instagram DM' | 'WhatsApp';
  occasion: Exclude<TestimonialOccasion, 'all'>;
  occasionLabel: string;
  quote: string;
  dateLabel: string;
  orderedItemId: string;
  orderedLabel: string;
  orderedSizeLabel: string;
  orderedImage: string;
  orderedImageAlt: string;
  initialLikes: number;
  featured?: boolean;
}
