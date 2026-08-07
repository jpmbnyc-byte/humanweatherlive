import type { ArtSpec, CartSelection } from '../types';

/** Build the print/fulfillment payload stored on the Shopify line item. */
export function buildArtSpec(selection: CartSelection): ArtSpec {
  const { kit, item, name, number, size } = selection;
  return {
    v: 1,
    kit: kit.slug,
    sport: kit.sport,
    item,
    name,
    number,
    size,
    font: kit.font.id,
    family: `${kit.family.id}-${kit.family.version}`,
    colors: {
      base: kit.colorway.base,
      gesture: kit.colorway.gesture,
      trim: kit.colorway.trim,
    },
  };
}

/** Base64 JSON for `properties[_ArtSpec]` — matches Lovable encoder. */
export function encodeArtSpec(spec: ArtSpec): string {
  const json = JSON.stringify(spec);
  if (typeof window === 'undefined') {
    return Buffer.from(json, 'utf8').toString('base64');
  }
  return window.btoa(unescape(encodeURIComponent(json)));
}
