# Team Customs → Shopify scaffold

Standalone kit configurator (Lovable) + Shopify commerce for **No Parade Store**.

First offering: **Bayonne Bees — VESPERS 26**  
Live preview: https://pixel-perfect-view-566.lovable.app/team/bayonne-bees  
Store: https://noparade-store.com/

## Architecture

```
[ Configurator SPA ] --POST /cart/add + line properties--> [ Shopify cart/checkout ]
         ^                                                      |
         |                                                      v
  /team/bayonne-bees                              Collection: Team Customs
```

- UI + name/number preview stay on the standalone page
- Money, tax, shipping, payments stay on Shopify
- Merchandising uses a new **Team Customs** collection

## What's in this folder

| Path | Purpose |
|---|---|
| `src/config/bayonne-bees.ts` | Kit config, prices, variant ID map |
| `src/lib/shopifyCart.ts` | Cart bridge (same contract as Lovable) |
| `src/lib/artSpec.ts` | `_ArtSpec` payload encoder |
| `shopify/collection.manifest.json` | Collection definition |
| `shopify/products.manifest.json` | Jersey / Shorts / Full Set |
| `shopify/admin-setup.md` | Step-by-step Admin instructions |

## Cart contract (do not change without updating Shopify ops)

```
POST {domain}/cart/add
id, quantity=1
properties[Team]
properties[Name]
properties[Number]
properties[Size]
properties[_ArtSpec]   # base64 JSON print spec
properties[_Confirmed] # "yes"
```

## Setup sequence

1. Follow `shopify/admin-setup.md` — create collection + 3 products
2. Paste real variant IDs into `src/config/bayonne-bees.ts`
3. Set `status: 'live'`
4. Point the Lovable/Vercel app at this cart helper (or copy the variant map into Lovable)
5. Link Shopify nav/collection → standalone `/team/bayonne-bees`

## Next (option B when you're ready)

Import the Lovable source into Cursor, swap placeholder variant maps for the wired config, deploy the SPA, reopen the store.
