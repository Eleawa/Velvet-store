/**
 * White-label shop configuration.
 * Edit this single file to rebrand the storefront for any small Instagram bakery
 * before deploying to Vercel.
 */
export const SHOP_CONFIG = {
  brandName: 'Velvet Crumb',
  tagline: 'Small-Batch Cake Studio',
  instagramHandle: '@velvetcrumb.cakes',
  instagramUrl: 'https://instagram.com',
  /** Digits only with country code for wa.me links (e.g. "201090440077" or "15035550194") */
  whatsappNumber: '15035550194',
  displayPhone: '+1 (503) 555-0194',
  currencySymbol: '$',
  cityLabel: 'Local Pickup & Same-Week Delivery',
  nextOpenBakeSlot: 'Friday & Saturday slots open',
  leadTimeNotice: '48 hours notice for custom cakes',
  pickupNeighborhood: 'Westside Studio (address sent on confirmation)',
  pickupHours: 'Wed – Sun, 11:00 am – 7:00 pm',
  deliveryFee: 8,
  freeDeliveryOver: 100,
} as const;

export function formatPrice(amount: number): string {
  return `${SHOP_CONFIG.currencySymbol}${amount}`;
}
