import type { KitConfig, KitSize } from '../types';

/** Sizes offered in UI. Missing Shopify variant IDs render as unavailable (dashed). */
export const KIT_SIZES: KitSize[] = [
  '2XS',
  'XS',
  'S',
  'M',
  'L',
  'XL',
  '2XL',
  '3XL',
];

/**
 * Bayonne Bees — VESPERS 26 kit config.
 * Variant IDs below are PLACEHOLDERS from the Lovable build.
 * Replace with real Shopify variant IDs after Admin product create.
 */
export const bayonneBeesKit: KitConfig = {
  slug: 'bayonne-bees',
  teamName: 'Bayonne Bees',
  sport: 'soccer',
  status: 'closed', // flip to 'live' when products + variants are wired
  closesAt: null,
  family: {
    id: 'vespers',
    label: 'VESPERS',
    version: 26,
    doctrine: 'One line, held.',
  },
  colorway: {
    base: '#1F2A44',
    gesture: '#C9A96A',
    trim: '#EFE8DA',
    name: 'Navy / Gold',
  },
  font: {
    id: 'match_day',
    label: 'Match Day',
    cssFamily: "'Bebas Neue', sans-serif",
    name: {
      fill: '#EFE8DA',
      outline: '#C9A96A',
      outlineWidth: 2,
    },
  },
  rules: {
    nameMaxChars: 12,
    numberMin: 0,
    numberMax: 99,
  },
  pricing: {
    top: 58,
    bottom: 34,
    set: 89,
    currency: 'USD',
  },
  mode: 'both',
  shopify: {
    domain: 'https://noparade-store.com',
    // REPLACE THESE after creating products in Shopify Admin
    topVariants: {
      '2XS': 'REPLACE_JERSEY_2XS',
      XS: 'REPLACE_JERSEY_XS',
      S: 'REPLACE_JERSEY_S',
      M: 'REPLACE_JERSEY_M',
      L: 'REPLACE_JERSEY_L',
      XL: 'REPLACE_JERSEY_XL',
      '2XL': 'REPLACE_JERSEY_2XL',
      // 3XL intentionally omitted until stocked
    },
    bottomVariants: {
      '2XS': 'REPLACE_SHORTS_2XS',
      XS: 'REPLACE_SHORTS_XS',
      S: 'REPLACE_SHORTS_S',
      M: 'REPLACE_SHORTS_M',
      L: 'REPLACE_SHORTS_L',
      XL: 'REPLACE_SHORTS_XL',
      '2XL': 'REPLACE_SHORTS_2XL',
    },
    setVariants: {
      '2XS': 'REPLACE_SET_2XS',
      XS: 'REPLACE_SET_XS',
      S: 'REPLACE_SET_S',
      M: 'REPLACE_SET_M',
      L: 'REPLACE_SET_L',
      XL: 'REPLACE_SET_XL',
      '2XL': 'REPLACE_SET_2XL',
    },
  },
};

export const SIZE_CHART = [
  { size: '2XS', chest: '30–32"', length: '25"' },
  { size: 'XS', chest: '33–35"', length: '26"' },
  { size: 'S', chest: '36–38"', length: '27"' },
  { size: 'M', chest: '39–41"', length: '28"' },
  { size: 'L', chest: '42–44"', length: '29"' },
  { size: 'XL', chest: '45–47"', length: '30"' },
  { size: '2XL', chest: '48–50"', length: '31"' },
  { size: '3XL', chest: '51–53"', length: '32"' },
] as const;
