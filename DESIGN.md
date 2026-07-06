<!-- TARGET SPEC: this describes the calm-luxury direction the rebuild is aiming for, not the current code. Re-run /impeccable document in scan mode after the rebuild to capture the real tokens and generate the .impeccable/design.json sidecar. -->
---
name: 卿宝阁 Catalog
description: A calm, gallery-white preview catalog for TCM herbal-scented bracelets.
colors:
  bg: "oklch(1 0 0)"
  surface: "oklch(0.975 0.004 60)"
  ink: "oklch(0.22 0.008 50)"
  muted: "oklch(0.52 0.01 50)"
  line: "oklch(0.90 0.005 60)"
  clay: "oklch(0.51 0.12 38)"
  clay-deep: "oklch(0.45 0.115 38)"
  clay-tint: "oklch(0.95 0.025 45)"
typography:
  display:
    fontFamily: "'Noto Serif SC', Georgia, 'Songti SC', serif"
    fontSize: "clamp(2rem, 5vw, 3.25rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "'Noto Serif SC', Georgia, 'Songti SC', serif"
    fontSize: "clamp(1.4rem, 3vw, 2rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.005em"
  title:
    fontFamily: "'Noto Sans SC', -apple-system, 'PingFang SC', sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "normal"
  body:
    fontFamily: "'Noto Sans SC', -apple-system, 'PingFang SC', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: "normal"
  label:
    fontFamily: "'Noto Sans SC', -apple-system, 'PingFang SC', sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "6px"
  md: "12px"
  lg: "20px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "32px"
  lg: "64px"
  xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.clay}"
    textColor: "{colors.bg}"
    rounded: "{rounded.sm}"
    padding: "16px 32px"
    typography: "{typography.title}"
  button-primary-hover:
    backgroundColor: "{colors.clay-deep}"
    textColor: "{colors.bg}"
  chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
    typography: "{typography.label}"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  tag:
    backgroundColor: "{colors.clay-tint}"
    textColor: "{colors.clay-deep}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
    typography: "{typography.label}"
  card:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0px"
---

# Design System: 卿宝阁 Catalog

## 1. Overview

**Creative North Star: "The Quiet Gallery"**

The catalog behaves like a small, well-lit gallery wall rather than a shop. Pure white space and unhurried spacing let each bracelet's photograph be the loudest thing on the screen; the interface is the frame and the wall label, never the exhibit. Warmth — the herbal, TCM heritage of the product — enters only through a single clay accent and the shape of the type, never through a tinted "apothecary" background. This system draws its restraint from the Patek Philippe catalog at The Hourglass: monochrome architecture, generous margins, product imagery doing the persuading.

It explicitly rejects everything the site used to be: a gold-gradient, blinking-badge, fake-scarcity direct-response funnel with Manglish hype. No urgency theater, no countdown bars, no shouting typography. It also refuses the two cheaper escape routes — Shopee/Aliexpress red-tag product spam, and the sage-green-and-kraft-paper "herbal wellness" cliché with hand-drawn botanical borders.

**Key Characteristics:**
- Pure white gallery ground; photography carries the warmth.
- One clay accent, used on ≤10% of any screen.
- Serif for CJK headings, clean sans for reading — composure over loudness.
- Calm, restrained motion: gentle fades, no choreography.
- Hierarchy from space and type, not from color or size-maxing.

## 2. Colors

A monochrome architecture — white ground, near-black ink — warmed by exactly one clay accent that carries the herbal heritage.

### Primary
- **Herbal Clay** (`oklch(0.51 0.12 38)`): The single brand color. Used only where an action or a category lives — the WhatsApp button, active links, selected states. Deep enough to hold white text; warm enough to feel like earth and root, not a UI blue.
- **Deep Clay** (`oklch(0.45 0.115 38)`): Hover/pressed state of the clay button and links.
- **Clay Tint** (`oklch(0.95 0.025 45)`): A whisper of the clay for tag/pill backgrounds (herb-type and mood labels), with Deep Clay text on top.

### Neutral
- **Gallery White** (`oklch(1 0 0)`): The body background. Literal pure white — no hidden warm tint. Product photos and ink sit directly on it.
- **Warm Surface** (`oklch(0.975 0.004 60)`): Barely-there off-white for filter bars, unselected chips, and section separation. The faintest warmth, used structurally, not decoratively.
- **Ink** (`oklch(0.22 0.008 50)`): Body and heading text. Effortlessly ≥7:1 on white.
- **Muted Ink** (`oklch(0.52 0.01 50)`): Secondary text — prices' struck-through original, captions, meta. Never used for primary reading copy.
- **Hairline** (`oklch(0.90 0.005 60)`): 1px dividers and card outlines. The only border weight in the system.

### Named Rules
**The One-Warmth Rule.** Warmth lives in the clay accent, the photography, and the serif — never in the background. The body is pure white; the moment the background goes cream, the design has become the AI apothecary cliché it rejects.

**The ≤10% Rule.** Herbal Clay appears on at most 10% of any screen. Its rarity is what makes it read as luxury rather than branding.

## 3. Typography

**Display Font:** Noto Serif SC (with Georgia, Songti SC fallback)
**Body Font:** Noto Sans SC (with -apple-system, PingFang SC fallback)

**Character:** A CJK-aware serif carries the headings — enough stroke contrast to feel considered and premium on Chinese glyphs, where the previous Cormorant Garamond had no CJK coverage at all (the likely reason it was never wired up). The clean humanist sans underneath keeps product copy quiet and legible. Contrast comes from the serif/sans axis, never from mixing two similar sans.

### Hierarchy
- **Display** (500, `clamp(2rem, 5vw, 3.25rem)`, 1.12): Product names on detail pages; the catalog's one big moment. Ceiling stays modest — this is a gallery label, not a billboard.
- **Headline** (500, `clamp(1.4rem, 3vw, 2rem)`, 1.2): Section headings, brand wordmark.
- **Title** (600, `1.125rem`): Product names on catalog cards; button text.
- **Body** (400, `1rem`, 1.7): Descriptions and reading copy. Capped at 65–75ch line length.
- **Label** (500, `0.8125rem`, `0.02em`): Filter chips, herb/mood tags, price meta. Sentence case, never all-caps shouting.

### Named Rules
**The No-Eyebrow Rule.** No tiny uppercase tracked kicker above sections ("材质" / "关于"), and no `01 / 02 / 03` numbered markers. Those are AI scaffolding. Hierarchy is carried by the serif headline and the space around it.

## 4. Elevation

Flat by default. This is a paper-and-light system: depth comes from generous whitespace and a single hairline, not from shadow. Cards are defined by their image and a 1px Hairline outline, not a drop shadow. The one permitted shadow is a soft, diffuse lift on interactive cards during hover — a response to state, never a resting decoration.

### Shadow Vocabulary
- **Hover Lift** (`box-shadow: 0 12px 32px oklch(0.22 0.008 50 / 0.10)`): Applied only to product cards on hover, paired with a 1–2px translateY. Diffuse and low-opacity so it reads as light, not as a 2014 material card.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat at rest. If a card has a shadow while nobody is pointing at it, the shadow is wrong. Remove it.

## 5. Components

### Buttons
- **Shape:** Gently curved (6px radius). Not pill-shaped — pills read as app UI, not gallery.
- **Primary:** Herbal Clay background, Gallery White text, 16px/32px padding. White-on-clay per the Helmholtz-Kohlrausch rule (saturated mid-tone fills always take white text, never dark). This is the WhatsApp CTA and it is the only filled button on the page.
- **Hover / Focus:** Background shifts to Deep Clay over 200ms ease-out; visible focus ring in Herbal Clay for keyboard users.
- **Secondary:** Text-only or hairline-outlined; Ink text, no fill. Used for "back to catalog" and quiet links.

### Chips (filter controls)
- **Style:** Warm Surface background, Ink text, fully rounded (20px), hairline border. Herb-type and mood filters above the grid.
- **State:** Selected chip inverts to Ink background with Gallery White text. Clear/"全部" resets. No clay here — selection is monochrome; clay is reserved for the CTA.

### Tags (herb type / mood, on cards & detail)
- **Style:** Clay Tint background, Deep Clay text, 6px radius, label typography. Small, calm, informational — not a sale badge.

### Cards / Containers
- **Corner Style:** 12px radius on the card; the product image fills a 4:5 frame.
- **Background:** Gallery White. The whole card is the link — no button, no clutter on the grid.
- **Shadow Strategy:** Flat at rest; Hover Lift only (see Elevation).
- **Border:** 1px Hairline, or none if the image reaches the card edge.
- **Internal Padding:** Image flush; text block (name, herb label, price) padded at 16px.

### Navigation
- **Style:** A slim top bar — brand wordmark (Headline serif) left, a quiet WhatsApp text link right. No cart, no account, no icons row. Sticky, Gallery White with a Hairline bottom border on scroll. On mobile it stays a single compact row; the filter chips scroll horizontally beneath it.

### Signature: Product Detail Gallery
A large main image (4:5) with a row of tappable/swipeable thumbnails sourced from the product's `images[]`. Calm crossfade between images (respecting reduced-motion). Name, herb + mood tags, price, description, then the single clay WhatsApp button pre-filled with the product context.

## 6. Do's and Don'ts

### Do:
- **Do** keep the body background literal pure white (`oklch(1 0 0)`). Let photography and the clay accent carry all warmth.
- **Do** reserve Herbal Clay for ≤10% of any screen — actions and category tags only.
- **Do** carry hierarchy with the serif headline and whitespace; cap body copy at 65–75ch.
- **Do** keep surfaces flat at rest; introduce the Hover Lift shadow only on interactive cards.
- **Do** keep motion restrained — gentle fades and hover transitions, with a `prefers-reduced-motion` crossfade/instant fallback.
- **Do** write calm, polished, Chinese-first copy.

### Don't:
- **Don't** reintroduce any of the old funnel: gold gradients, blinking/glowing badges, fake stock-scarcity bars, countdown timers, or Manglish hype ("先问现货！"). These are the named anti-reference.
- **Don't** tint the background cream/sand/beige. The warm-near-white apothecary ground is the exact AI-herbal cliché to avoid.
- **Don't** fall into Shopee/Aliexpress density: red sale tags, coupon clutter, dense spam grids.
- **Don't** use sage-green-and-kraft-paper wellness kitsch, leaf-motif overload, or hand-drawn botanical borders.
- **Don't** add tiny uppercase tracked eyebrows or `01/02/03` numbered section markers.
- **Don't** use dark text on the clay button, or a muddy taupe/mushroom accent — clay is saturated enough to demand white text.
- **Don't** pill-shape the buttons or drop resting shadows on cards.
