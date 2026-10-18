# Composure — website

**Stay yourself in the noise.**

Custom front end for Composure, built with Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS 4, framer-motion and React Three Fiber. It runs on realistic mock data today and is structured so the Shopify Storefront API can be connected later without redesigning any page.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run lint
npm run import-assets  # copy + resize brand assets from the Composure Art folder (macOS)
npm run garments       # render product cutouts: real print artwork on the mockup blanks (needs Chrome)
```

## Structure

```
app/                     Routes: home, shop, shop/[handle], collections, philosophy,
                         journal, community, search, checkout (preview), support pages
components/
  brand/                 Mark (two triangles), serif Wordmark, red Signature
  hero/                  Hero + NoiseSculpture (the mark in 3D, draggable)
  product/               ProductBounceCard, ProductCard, ProductView, size guide
  cart/                  CartProvider (state) + CartDrawer (UI)
  editorial/             Reveal, Manifesto, Marquee, NewsletterSignup
  layout/                Header, Footer, PageIntro
lib/commerce/            The data layer — the only thing components import for commerce
  types.ts               Shopify-shaped Product / Collection / Cart types + provider contracts
  index.ts               `catalogue` (server reads), picked by COMMERCE_PROVIDER
  cart.ts                `cartAdapter` (browser), picked by NEXT_PUBLIC_COMMERCE_PROVIDER
  mock/catalogue.json    Single source of truth for mock products + collections
  shopify/               Stub with GraphQL fragments, ready for Phase 3
lib/content/             Brand copy (story, manifesto, principles) and journal entries
assets/prints/           Print artwork used to composite cutouts (not served)
assets/mockups/          Blank garment photos from the Composure mockup pack on Drive (not served)
public/brand/            Signature, labels, packaging, keychain renders
public/models/           AI model campaign imagery
public/products/photos/  Product mockup photography from brand planning
public/products/cutouts/ Generated transparent WebP product renders (cards + galleries)
scripts/                 import-brand-assets.sh, generate-garments.mjs, garment-shapes.mjs
```

### Design tokens

Defined once in `app/globals.css` under `@theme`:

| Token | Value | Use |
|---|---|---|
| `ink` | `#171717` | Primary text, dark sections |
| `bone` | `#F1EEE7` | Background |
| `stone` | `#858782` | Muted grey, secondary text (`stone-dark` for small text, AA contrast) |
| `accent` | `#B42C26` | Composure red, sampled from the mark artwork |
| `signature` | `#F40404` | The script signature's red, used only by the logo image |

Type: **Inter Tight** for UI and body text, **Anton** for display (it matches the chunky print lettering), **Cormorant Garamond** for the serif wordmark.

## Adding products and collections

Edit `lib/commerce/mock/catalogue.json`, then run `npm run garments`.

- `garment` picks a blank from `assets/mockups/`: `tee` (Oversized T-shirt), `hoodie` (Pocket Hoodie With Strings) or `cap` (baseball cap, black and white). These come from the mockup pack on Drive (`1. T-Shirts/7. Oversized T-shirt`, `4. Hoodies/6. Pocket Hoodie With Strings`, `12. New Added/50+ Accesories Clothing Mockup/hat2`). The black blanks are recoloured per colourway; folds and shading are kept.
- `prints` places artwork from `assets/prints/` at a named anchor: `chest`, `back-upper` (statements), `back` (graphics) or `front` (caps), with an optional `scale` and `dy`. Anchors live in `scripts/generate-garments.mjs`. `{w}` resolves to `white`/`black` and `{l}` to `light`/`dark`, based on each colour's `tone`.
- To use another blank from the pack, add its PNGs to `assets/mockups/` and a template entry with its anchors.
- `photos` lists model and mockup photography. Put the colour name in the alt text so the gallery filters by colourway; photos without a colour name show for every colour.
- Products with no garment (`"garment": "none"`, e.g. the keychain) use their photos only.

Pages, filters, search, the sitemap and JSON-LD all pick the change up automatically. Nothing is hard-coded per product.

## Phase 3: connecting Shopify

1. Create the store, products (options **Colour** and **Size**), collections (`dreamers`, `foundations`, `extensions`) and a Storefront API access token.
2. Copy `.env.example` to `.env.local` and fill it in. Set `COMMERCE_PROVIDER=shopify` and `NEXT_PUBLIC_COMMERCE_PROVIDER=shopify`.
3. Implement `shopifyCatalogue` and `shopifyCartAdapter` in `lib/commerce/shopify/index.ts`, using the fragments already there. Map responses onto `lib/commerce/types.ts`:
   - `layer`, `category` and `details` (story, fabric, fit, care) → product metafields, namespace `composure`
   - `line` and `story` on collections → collection metafields
   - Image alt text should name the colour (e.g. "Dreamers Hoodie in Ink, back"), because colour galleries use it (`lib/commerce/images.ts`)
4. Checkout uses `cart.checkoutUrl` from Shopify. The bag already links to it, and `/checkout` stays as a mock-only preview.
5. Wire `subscribe` in `app/actions.ts` to the email provider (Shopify customer marketing consent or Klaviyo).
6. Add `images.remotePatterns` for `cdn.shopify.com` in `next.config.ts`.
7. Run test purchases in Shopify's test mode before launch.

## Before launch

- **Signature font licence.** The red script logo is set in *Brittany Signature*, whose bundled licence is **personal use only**. Buy the commercial licence (creatypestudio.co) or have the signature redrawn before selling with it. The site uses the rendered artwork and never embeds the font.
- **AI imagery.** The models in `public/models/` and the keychain renders were generated with OpenArt. Confirm the plan's commercial-use terms, and consider disclosing AI imagery where required. Some AI-rendered print text is slightly garbled up close.
- **Artwork typo.** The *Did It* print reads "WOULD'NT". Fix it in the source file, re-run `npm run import-assets` and `npm run garments`.
- **Product cutouts** are the mockup-pack blanks with your artwork composited on top. Check the pack's licence allows use on a storefront, and replace the renders with sample photography when you have it. The hoodie blank has a small neck label from the pack.
- **Product facts.** Fabric weights, fits, prices, size measurements and sold-out sizes are illustrative.
- **Policies.** Delivery, returns and packaging copy (`app/shipping-returns`) and contact addresses (`app/contact`) are drafts.
- **Newsletter.** It validates input but stores nothing yet.
- **`NEXT_PUBLIC_SITE_URL`** must be set in production for canonical, OG and sitemap URLs.

## Accessibility and motion

- `prefers-reduced-motion` freezes the 3D sculpture, the bounce cards, scroll reveals and the marquee.
- On phones the sculpture animates but doesn't capture touch, so the page still scrolls.
- The skip link, labelled controls, keyboard-operable variant pickers and the focus-managed bag drawer are all in place.
