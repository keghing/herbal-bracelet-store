# CLAUDE.md

Guidance for agents working in this repo.

## Project

卿宝阁 — a calm, premium **preview catalog** for TCM herbal-scented bracelets
(草本药香手串). Next.js (pages router) + Tailwind. There is **no cart or
payment**: the only conversion action is contacting the seller via WhatsApp.
The catalog may later be embedded inside a larger parent directory site.

- **Framework:** Next.js 14 (pages router), React 18, Tailwind CSS 3.
- **Icons:** `lucide-react` (don't introduce a second icon set).
- **Motion:** `framer-motion` (restrained — fades and hover only).
- **Run:** `npm run dev` · **Build:** `npm run build`.

## Architecture

- `data/products.json` — the catalog content (brand block + products).
- `lib/products.js` — **the data-access seam. Read products through these
  functions; never import the JSON directly in a page.** Swapping the JSON for
  a database/CMS later should only touch this file. This is the intended
  "port" for a future admin dashboard.
- `pages/index.js` — catalog home (top bar, filters, product grid).
- `pages/product/[slug].js` — statically-generated product detail (gallery +
  WhatsApp CTA). `slug` is the product `id`.
- Product images live in `public/images/<herb-folder>/` and are referenced as
  arrays (`images[]`, first entry = card/hero image).

## Design Context

Full strategy in `PRODUCT.md`, full visual system in `DESIGN.md`. In short:

- **Register:** brand (the design *is* the product).
- **North Star:** "The Quiet Gallery" — pure-white ground, product photography
  is the hero, the UI is a frame.
- **Palette:** pure white `oklch(1 0 0)`, warm near-black ink, ONE herbal-clay
  accent `oklch(0.51 0.12 38)` used on ≤10% of any screen (CTA, active links,
  category tags). Tokens live in `tailwind.config.js` (`canvas`, `surface`,
  `ink`, `muted`, `line`, `clay`, `clay-deep`, `clay-tint`).
- **Type:** serif headings (`font-serif`) + clean sans body (`font-sans`).
  Latin uses Noto Serif SC / Noto Sans SC via `next/font`; **CJK glyphs fall
  back to system fonts on purpose** — do not ship multi-MB Chinese web fonts.
- **Copy:** calm, polished, Chinese-first. No hype, no exclamation-heavy lines.

### Do NOT reintroduce (the old design, now removed)

The site began as a gold-gradient hard-sell funnel. Never bring back: gold/amber
gradient buttons, blinking or glowing badges, fake stock-scarcity/countdown
bars, urgency copy ("先问现货！"), the dark-green sections, or Manglish slang.
Also avoid the AI-herbal clichés: cream/beige backgrounds, sage-green wellness
kitsch, leaf-motif borders, tiny uppercase tracked eyebrows, or `01/02/03`
section markers. See `DESIGN.md` → Do's and Don'ts.
