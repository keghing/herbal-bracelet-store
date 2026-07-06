# 卿宝阁 — Calm Luxury Catalog Redesign

**Date:** 2026-07-03
**Status:** Approved design, ready for implementation planning

## Purpose

Convert the current single-page hard-sell direct-response funnel into a calm, premium **preview catalog** for TCM herbal-scented bracelets (草本药香手串). There is no on-site payment or cart. The only conversion action is contacting the seller directly via WhatsApp. The site is expected to eventually be embedded inside a larger directory / landing-page site, so it must stand alone as a self-contained catalog section.

Visual reference for mood: https://www.thehourglass.com/en-MY/catalog/patek-philippe — restraint-driven luxury (monochrome-leaning palette, generous whitespace, minimal cards, product imagery dominates, no urgency mechanics).

## Goals

- Replace the funnel (hero → pain points → urgency stack → FAQ) with a browsable catalog.
- Calm premium aesthetic: soft off-white, near-black ink, a single muted accent. No gold gradients, no blinking/flashing animations.
- Mobile-first (most traffic arrives via WhatsApp links on phones).
- Support 10–30 products with lightweight filtering.
- A clean data layer that makes a future admin dashboard / CMS swap a one-file change.

## Non-Goals (YAGNI)

- No payment, cart, or checkout.
- No admin UI, API routes, authentication, or database **in this pass** — only the data-access seam that makes them cheap later.
- No search (deferred; filtering covers the 10–30 product range).
- No i18n framework; copy stays Chinese-first (polished bilingual tone).

## Site Structure & Routes

| Route | Purpose |
|-------|---------|
| `/` | Catalog home. Slim top bar → horizontal filter row → responsive product grid. No hero, no funnel sections. |
| `/product/[slug]` | Product detail. Replaces the old `learn-more` page. Image gallery, name, herb/mood tags, price, description, single WhatsApp CTA. |

**Removed entirely:** hero funnel, pain-points section, fake stock-scarcity countdown bar, blinking/glow badge, flashing sticky mobile CTA bar, the dead unused `ProductSection` component, and the alternating dark-green section styling.

**WhatsApp** remains the only CTA — present in the header (quiet text link) and as the single solid button on each product detail page. No urgency framing around it.

## Data Model & Admin Seam

Rename `data/data.json` → `data/products.json`. New per-product shape:

```json
{
  "id": "qing-shen",
  "name": "清神 · 人参",
  "price": 200,
  "currency": "RM",
  "herbType": "人参",
  "moods": ["清神", "日常"],
  "description": "……",
  "images": ["/images/...png", "/images/...png"],
  "available": true
}
```

- `id` doubles as the URL slug (`/product/qing-shen`).
- `images` is an array (gallery); first entry is the card/hero image.
- `moods` is an array (a product can carry more than one mood tag).
- `herbType` is a single string.
- Brand block (`name`, `whatsapp_number`, `whatsapp_message`) stays, moved into the same file or a sibling `data/brand.json`.

**Data-access layer** — new `lib/products.js`, the single seam every page reads through (never importing the JSON directly):

- `getAllProducts()` → all products.
- `getProductBySlug(slug)` → one product or `null`.
- `getFilterOptions()` → derived `{ herbTypes: [...], moods: [...], priceBuckets: [...] }` computed from the data so filters stay in sync automatically.
- `getBrand()` → brand info + a `buildWhatsAppUrl(product?)` helper (centralizes the `wa.me` link construction currently duplicated across pages).

Swapping `products.json` for a database or headless CMS later means rewriting the internals of these four functions only — page components are untouched. This is the "port" for the future admin dashboard.

## Filtering

Horizontal, mobile-friendly filter controls above the grid (chips and/or dropdowns) — **not** a desktop sidebar. Three filters, all sourced from `getFilterOptions()`:

1. **Herb type** (人参, 鹅梨张中香, …) — single-select chips.
2. **Mood / effect** (宁心, 清神, 日常, …) — single-select chips.
3. **Price range** — bucketed dropdown (e.g. `≤ RM200`, `RM200–300`, `RM300+`), buckets derived from actual price spread.

Filtering is client-side (React `useState`) over the full product list — trivial at 10–30 products. A "全部 / Clear" affordance resets filters. Empty-result state shows a short "没有符合的产品" message.

## Visual Design System

**Palette** (replaces all hardcoded greens/golds; full system in `DESIGN.md`):
- Background: **pure gallery white** `oklch(1 0 0)` — not a warm off-white/cream (that warm-near-white ground is the AI "herbal apothecary" cliché to avoid; the product photography carries the warmth instead).
- Text: near-black warm ink `oklch(0.22 0.008 50)`.
- Accent: a single **herbal clay/terracotta** `oklch(0.51 0.12 38)` (deep enough to hold white text) — used only for the WhatsApp CTA, active links, and category tags (via a light `clay-tint`). No muddy taupe, no gradients. Herb/mood **filter chips are monochrome** (selected = ink fill); clay is reserved for the CTA per the "≤10%" rule.
- Card surfaces: pure white, flat at rest, 1px hairline outline; a soft hover-lift shadow only on interaction.

Concrete tokens are defined in `DESIGN.md` and centralized in `tailwind.config.js` `theme.extend.colors` (the config's current unused `charcoal/gold/champagne/mist` palette is replaced by these, so config and JSX finally agree — today every color is a hardcoded hex).

**Typography:**
- Drop `Cormorant Garamond` (it has **no CJK glyphs**, the likely reason it was never wired up).
- Headings: a CJK-aware serif (e.g. Noto Serif SC / a system CJK serif stack) for a premium feel on Chinese text.
- Body/UI: a clean sans (Noto Sans SC / system CJK sans stack).
- Fonts loaded correctly via `next/font` (currently Inter/Cormorant are referenced but never actually loaded — silent system fallback).

**Motion:**
- Remove all blink/glow/flash keyframes (`liveDot`, `blinkGlow`, `stockFlash`, `slowZoom`) and the `product-photo` saturation filter.
- Keep only a subtle scroll-in fade (existing `framer-motion` `fadeUp`, softened) for grid items and detail content.

## Page Layouts

**Catalog home (`/`):**
- Top bar: brand wordmark (left), quiet WhatsApp contact text link (right). No cart/account icons.
- Filter row beneath.
- Product grid: 2 columns mobile → 3 tablet → 4 desktop, generous gutters.
- Card: image (4:5 aspect), product name, herb-type label, price. Entire card is the link — no buttons on cards.

**Product detail (`/product/[slug]`):**
- Back-to-catalog link (top-left).
- Gallery: large main image + swipeable/tappable thumbnails from `images[]`.
- Name, herb-type + mood tags, price.
- Description.
- Single solid WhatsApp CTA button (accent color, no gradient), message pre-filled with product name/price via `buildWhatsAppUrl`.
- `getStaticPaths` + `getStaticProps` (or equivalent) over `getAllProducts()` / `getProductBySlug()` for static generation.

## Copy Tone

Polished bilingual, Chinese-first. Retire the hard-sell Manglish slang ("很 Ngam", "paiseh", "先问现货") and exclamation-heavy headings in favor of calmer, more refined phrasing consistent with the luxury framing. Product names and prices stay formal; short descriptive blurbs may keep a light, warm voice.

## Error / Edge Handling

- Unknown product slug → Next.js 404.
- Empty filter result → friendly empty-state message, filters still resettable.
- Missing/failed image → rely on `next/image` behavior; ensure every product has at least one valid image path.
- `available: false` products: still listed but visually marked (e.g. muted "暂时缺货" tag); WhatsApp CTA stays (buyer can still ask).

## Testing / Verification

- Manual: dev server renders catalog + at least two detail pages; filters narrow the grid correctly; clear resets; WhatsApp links open with correct pre-filled text.
- Responsive check at mobile (≤430px), tablet, desktop widths.
- Confirm fonts actually load (network panel) and no blink/flash animations remain.
- `next build` succeeds (static generation of all product pages).

## Out-of-Scope Follow-ups (noted, not built now)

- Admin dashboard + `/api/products` write layer (data seam is ready for it).
- Embedding this catalog inside the future parent directory site.
- Search, once product count outgrows filtering.
