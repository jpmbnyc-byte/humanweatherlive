import { buildArtSpec, encodeArtSpec } from './artSpec';
import type {
  CartLineProperties,
  CartSelection,
  KitConfig,
  KitItem,
  KitSize,
} from '../types';

export function sanitizeName(raw: string, maxChars: number): string {
  return raw
    .toUpperCase()
    .replace(/[^A-Z \-']/g, '')
    .slice(0, maxChars);
}

export function sanitizeNumber(raw: string): string {
  return raw.replace(/\D/g, '').slice(0, 2);
}

export function priceForItem(kit: KitConfig, item: KitItem): number {
  if (item === 'top') return kit.pricing.top;
  if (item === 'bottom') return kit.pricing.bottom;
  return kit.pricing.set;
}

export function resolveVariantId(
  kit: KitConfig,
  item: KitItem,
  size: KitSize
): string | null {
  const map =
    item === 'top'
      ? kit.shopify.topVariants
      : item === 'bottom'
        ? kit.shopify.bottomVariants
        : kit.shopify.setVariants;
  return map[size] ?? null;
}

export function isSizeAvailable(
  kit: KitConfig,
  item: KitItem,
  size: KitSize
): boolean {
  const id = resolveVariantId(kit, item, size);
  return Boolean(id && !String(id).startsWith('REPLACE_'));
}

export function buildLineProperties(selection: CartSelection): CartLineProperties {
  const art = buildArtSpec(selection);
  return {
    Team: selection.kit.teamName,
    Name: selection.name,
    Number: selection.number,
    Size: selection.size,
    _ArtSpec: encodeArtSpec(art),
    _Confirmed: 'yes',
  };
}

export function canCheckout(selection: CartSelection): boolean {
  if (selection.kit.status !== 'live') return false;
  if (!selection.confirmed) return false;
  if (!selection.name.trim()) return false;
  if (selection.number === '') return false;
  const num = Number(selection.number);
  if (
    Number.isNaN(num) ||
    num < selection.kit.rules.numberMin ||
    num > selection.kit.rules.numberMax
  ) {
    return false;
  }
  return isSizeAvailable(selection.kit, selection.item, selection.size);
}

/**
 * Classic Shopify cart permalink with line-item properties.
 * Useful for shareable links / fallbacks.
 * Form POST to /cart/add is preferred (matches Lovable).
 */
export function buildCartPermalink(selection: CartSelection): string | null {
  const variantId = resolveVariantId(
    selection.kit,
    selection.item,
    selection.size
  );
  if (!variantId || !canCheckout(selection)) return null;

  const props = buildLineProperties(selection);
  const params = new URLSearchParams();
  params.set('id', variantId);
  params.set('quantity', '1');
  for (const [key, value] of Object.entries(props)) {
    params.set(`properties[${key}]`, value);
  }

  const domain = selection.kit.shopify.domain.replace(/\/$/, '');
  return `${domain}/cart/add?${params.toString()}`;
}

/**
 * Hidden form fields for POST `${domain}/cart/add` — same contract as Lovable.
 */
export function buildCartAddFormFields(selection: CartSelection): {
  action: string;
  fields: Record<string, string>;
} | null {
  const variantId = resolveVariantId(
    selection.kit,
    selection.item,
    selection.size
  );
  if (!variantId) return null;

  const props = buildLineProperties(selection);
  const domain = selection.kit.shopify.domain.replace(/\/$/, '');

  return {
    action: `${domain}/cart/add`,
    fields: {
      id: variantId,
      quantity: '1',
      'properties[Team]': props.Team,
      'properties[Name]': props.Name,
      'properties[Number]': props.Number,
      'properties[Size]': props.Size,
      'properties[_ArtSpec]': props._ArtSpec,
      'properties[_Confirmed]': props._Confirmed,
    },
  };
}

/** Submit a temporary form to Shopify cart (browser only). */
export function submitToShopifyCart(selection: CartSelection): boolean {
  if (typeof document === 'undefined') return false;
  if (!canCheckout(selection)) return false;

  const payload = buildCartAddFormFields(selection);
  if (!payload) return false;

  const form = document.createElement('form');
  form.method = 'POST';
  form.action = payload.action;
  form.target = '_top';

  for (const [name, value] of Object.entries(payload.fields)) {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }

  document.body.appendChild(form);
  form.submit();
  return true;
}
