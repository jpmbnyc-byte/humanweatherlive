# Shopify Admin setup — Team Customs / Bayonne Bees

Do this in [No Parade Store Admin](https://admin.shopify.com) for `noparade-store.com`.

## 1. Create collection

**Products → Collections → Create collection**

| Field | Value |
|---|---|
| Title | Team Customs |
| Handle | `team-customs` |
| Description | Use copy from `collection.manifest.json` |
| Products | Add the 3 Bayonne Bees products after creating them |
| Sales channels | Online Store |

Optional: add **Team Customs** to the main navigation after Kit Room / Seven Nations.

## 2. Create 3 products

For each product in `products.manifest.json`:

1. **Add product**
2. Title / description / price from the manifest
3. **Options:** Size → `2XS, XS, S, M, L, XL, 2XL`
4. Create one variant per size at the product price
5. SKU pattern: `{sku_prefix}-{SIZE}` e.g. `BB-VES26-JERSEY-M`
6. Tags: `team-customs, bayonne-bees, vespers-26, custom-kit, final-sale`
7. Vendor: `No Parade F.C.`
8. Product type: `Team Kit`
9. Inventory: track as needed; leave 3XL out until you stock it
10. Add to collection **Team Customs**

### Prices

| Product | Price |
|---|---|
| Jersey | $58 |
| Shorts | $34 |
| Full Set | $89 |

## 3. Wire variant IDs into the configurator

On each product page in Admin, open **Variants** and copy the numeric variant ID for every size.

Paste into:

`team-customs/src/config/bayonne-bees.ts` → `shopify.topVariants` / `bottomVariants` / `setVariants`

Then set:

```ts
status: 'live'
```

## 4. Standalone page entry points

The shopping UI stays on the Lovable/Vercel configurator (e.g. `/team/bayonne-bees`).

In Shopify, add light entry points:

1. **Collection** `team-customs` — card/image linking to the configurator
2. **Optional page** `pages/bayonne-bees` — short brand copy + CTA “Customize kit”
3. Product pages can stay published for SEO/catalog, with a prominent CTA to the configurator (direct Add to cart on those PDPs will miss name/number — discourage or hide ATC there)

## 5. Cart contract (already implemented in scaffold)

Configurator submits:

```
POST https://noparade-store.com/cart/add
id=<variantId>
quantity=1
properties[Team]=Bayonne Bees
properties[Name]=BOBO
properties[Number]=10
properties[Size]=L
properties[_ArtSpec]=<base64 JSON>
properties[_Confirmed]=yes
```

Verify on a test order that those properties show under the line item.

## 6. Go-live checklist

- [ ] 3 products created with size variants
- [ ] Variant IDs pasted into config (no `REPLACE_` left)
- [ ] Collection published + nav link
- [ ] Configurator `status: 'live'`
- [ ] Test Jersey / Shorts / Full Set each land in Shopify cart with properties
- [ ] Test checkout completes
- [ ] Final-sale policy visible on configurator + product pages
