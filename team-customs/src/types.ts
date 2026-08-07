export type KitItem = 'top' | 'bottom' | 'set';

export type KitSize =
  | '2XS'
  | 'XS'
  | 'S'
  | 'M'
  | 'L'
  | 'XL'
  | '2XL'
  | '3XL';

export type SizeVariantMap = Partial<Record<KitSize, string>>;

export interface ShopifyVariantMaps {
  domain: string;
  topVariants: SizeVariantMap;
  bottomVariants: SizeVariantMap;
  setVariants: SizeVariantMap;
}

export interface KitConfig {
  slug: string;
  teamName: string;
  sport: string;
  status: 'live' | 'closed' | 'preview';
  closesAt: string | null;
  family: { id: string; label: string; version: number; doctrine: string };
  colorway: { base: string; gesture: string; trim: string; name: string };
  font: {
    id: string;
    label: string;
    cssFamily: string;
    name: { fill: string; outline: string; outlineWidth: number };
  };
  rules: { nameMaxChars: number; numberMin: number; numberMax: number };
  pricing: { top: number; bottom: number; set: number; currency: 'USD' };
  mode: 'top' | 'bottom' | 'both';
  shopify: ShopifyVariantMaps;
}

export interface CartSelection {
  kit: KitConfig;
  item: KitItem;
  name: string;
  number: string;
  size: KitSize;
  confirmed: boolean;
}

export interface ArtSpec {
  v: 1;
  kit: string;
  sport: string;
  item: KitItem;
  name: string;
  number: string;
  size: KitSize;
  font: string;
  family: string;
  colors: { base: string; gesture: string; trim: string };
}

export interface CartLineProperties {
  Team: string;
  Name: string;
  Number: string;
  Size: KitSize;
  _ArtSpec: string;
  _Confirmed: 'yes';
}
