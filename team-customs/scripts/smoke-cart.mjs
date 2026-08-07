/**
 * Local smoke test for the cart field contract (no network).
 * Run: node team-customs/scripts/smoke-cart.mjs
 */

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Lightweight reimplementation mirroring shopifyCart.ts for node smoke
const kit = {
  slug: 'bayonne-bees',
  teamName: 'Bayonne Bees',
  sport: 'soccer',
  status: 'live',
  rules: { nameMaxChars: 12, numberMin: 0, numberMax: 99 },
  family: { id: 'vespers', version: 26 },
  colorway: { base: '#1F2A44', gesture: '#C9A96A', trim: '#EFE8DA' },
  font: { id: 'match_day' },
  shopify: {
    domain: 'https://noparade-store.com',
    topVariants: { M: '111' },
    bottomVariants: { M: '222' },
    setVariants: { L: '333' },
  },
};

function encodeArtSpec(spec) {
  return Buffer.from(JSON.stringify(spec), 'utf8').toString('base64');
}

function buildFields(item, name, number, size) {
  const map =
    item === 'top'
      ? kit.shopify.topVariants
      : item === 'bottom'
        ? kit.shopify.bottomVariants
        : kit.shopify.setVariants;
  const id = map[size];
  if (!id) throw new Error(`Missing variant for ${item}/${size}`);
  const art = {
    v: 1,
    kit: kit.slug,
    sport: kit.sport,
    item,
    name,
    number,
    size,
    font: kit.font.id,
    family: `${kit.family.id}-${kit.family.version}`,
    colors: kit.colorway,
  };
  return {
    action: `${kit.shopify.domain}/cart/add`,
    fields: {
      id,
      quantity: '1',
      'properties[Team]': kit.teamName,
      'properties[Name]': name,
      'properties[Number]': number,
      'properties[Size]': size,
      'properties[_ArtSpec]': encodeArtSpec(art),
      'properties[_Confirmed]': 'yes',
    },
  };
}

const sample = buildFields('top', 'BOBO', '10', 'M');
const required = [
  'id',
  'quantity',
  'properties[Team]',
  'properties[Name]',
  'properties[Number]',
  'properties[Size]',
  'properties[_ArtSpec]',
  'properties[_Confirmed]',
];

for (const key of required) {
  if (!(key in sample.fields)) throw new Error(`Missing field ${key}`);
}

if (sample.action !== 'https://noparade-store.com/cart/add') {
  throw new Error('Bad action URL');
}

const decoded = JSON.parse(
  Buffer.from(sample.fields['properties[_ArtSpec]'], 'base64').toString('utf8')
);
if (decoded.name !== 'BOBO' || decoded.number !== '10') {
  throw new Error('ArtSpec roundtrip failed');
}

// Ensure manifests exist
readFileSync(join(root, 'shopify/products.manifest.json'), 'utf8');
readFileSync(join(root, 'shopify/collection.manifest.json'), 'utf8');

console.log('OK — cart contract smoke passed');
console.log(JSON.stringify(sample, null, 2));
