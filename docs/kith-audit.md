# kith.com: live visual and structural audit (Session 02)

**Fetched:** 2026-12-17 with `curl` (desktop Chrome UA). Pages: `/` (2.4 MB HTML), `/collections/mens` (a landing page), `/collections/kith-winter-2026`.
**Stylesheets read:** `theme.css` (theme `t/992`, a **Tailwind v3.4.19** build, ~100 KB), `vendor.css`, Typekit kit `afm8jes.css`.
**Reproduce:** `bash scripts/session-02-kith-audit.sh` (downloads into `/tmp/session-02-kith`).

Deliverables:

| File | Purpose |
|---|---|
| `docs/kith-audit.md` | this report |
| `docs/kith-tokens.css` | Tailwind v4 `@theme` block, CSS variables and utilities to paste into `src/index.css` |
| `src/features/audit/tokens.ts` | typed token object (`tokens`, `kithMeasured`, `space()`, `mq()`), default export `tokens` |
| `src/features/audit/TokenSpecimen.tsx` | default-export visual reference sheet (no images) |
| `scripts/session-02-kith-audit.sh` | re-runs the fetch and extraction |
| `scripts/session-02-verify-tokens.mjs` | compiles `docs/kith-tokens.css` with the project's Tailwind and checks for collisions |

---

## 1. Headline findings (where OVER IT differs today)

| # | Area | kith.com (measured) | OVER IT today (Session 01) | Recommendation |
|---|---|---|---|---|
| 1 | Base font size | **12px**, weight 300, `letter-spacing .05em`, `line-height 1.25em` | 14px, normal tracking | Set the body to 12px / .05em / 1.25em (Inter at 400: 300 is too thin at 12px) |
| 2 | Headings | **Georgia serif**, 400 weight, `.05em`, `1.333em`; h1 22→28px, h2 18→24px, h3 16→18px | Inter 600, 30→56px, negative tracking | Add `--font-serif: Georgia…`; h1/h2 move to serif at Kith sizes. **The biggest visual gap.** |
| 3 | Product title | Georgia 12px (14px ≥1440), 400 | Inter 12–13px 500 | Serif title, sans price (10px→12px) |
| 4 | Micro label | 12px / 500 / **.1em** uppercase (`.btn`, `.h4`, `.link`) | `.micro` = 11px / 500 / .12em | Move to 12px / .1em, or keep 11px for density (minor) |
| 5 | Header nav | 12px / 500 / **.25em** uppercase, 42px gap | `.micro` | Add a `nav-label` utility with .25em tracking |
| 6 | Buttons | 12px/500/.1em, **padding 12×24, min-width 120px, ≈40px tall**, 1px border, square, `.2s ease-in-out` | `h-12` (48px), `px-8` | Shorter, tighter buttons: `btn-kith` |
| 7 | Gutters | **18px** mobile (`p-sm`), **24px** ≥1024 (`px-md`), full-bleed, no max-width | 16–20px / 40px, `max-w-[1440px]` | 18/24 gutters; drop the 1440 container on home sections |
| 8 | Grid gap | **18px** (`gap-sm`) | varies | 18px everywhere |
| 9 | Ink colour | `#333333` | `#000000` | Keep #000 (brand brief); exact value noted |
| 10 | Hairline | `#D9D9D9` | `#E5E5E5` | Keep #E5E5E5 (brief); #D9D9D9 is the exact match |
| 11 | Tile/off-white | `#F2F2F2` (footer bg) | `#F5F5F5` | Keep #F5F5F5 (brief) |
| 12 | Muted | `#828282` / `#757575` | `#666666` | Keep #666 (better contrast, AA at 12px) |
| 13 | Announcement bar | **none** on the home page at audit time | black 32px rotating bar | Optional: Kith currently runs without one |
| 14 | Home header | **transparent overlay**, white text over hero; white bg + `#333` text once `.scrolled` | solid | Overlay on home only; sticky white elsewhere |
| 15 | Hero | aspect **3/5 mobile, 2/1 ≥1024**; 25% black scrim top **and** bottom fading at 40% | fixed heights, bottom-only 70% gradient | Use aspect ratios + the lighter dual scrim |
| 16 | Corners | square everywhere (radius 0); only pagination bullets and the lookbook icon are rounded | square | ✓ already aligned |

## 2. Typography

### Font families (Typekit kit `afm8jes`)
Loaded families: proxima-nova (300/400/500/600/700/800), proxima-nova-extra-condensed, linotype-didot (+headline), garamond-premier-pro, sweet-sans-pro, poppins, altesse-std, aurea-ultra, rocky-compressed, bickham-script-pro-3, adobe-caslon-pro, georgiapro. **Only proxima-nova and Georgia are used in the core UI.** The others are campaign and collab fonts (Didot for editorial text blocks, Sadelle's, Armani and so on).

- **Body/UI:** `proxima-nova, sans-serif`. Licensed through Adobe Fonts, so we **cannot ship it**. Inter, already in the project, is the closest free match. No new dependency is needed.
- **Headings and product names:** `Georgia, serif`, a system font, free to use as is.

### Base rules (from `theme.css`)
```css
.text-body, body { font-family: proxima-nova,sans-serif; font-size: .75rem; font-weight: 300; letter-spacing: .05em; line-height: 1.25em; color: #333 }
.h1,.h2,h1,h2   { font-family: Georgia,serif; font-weight: 400; letter-spacing: .05em; line-height: 1.333em }
.h1,h1 { font-size: 1.375rem }  @media (min-width:48rem) { .h1,h1 { font-size: 1.75rem } }
.h2,h2 { font-size: 1.125rem }  @media (min-width:48rem) { .h2,h2 { font-size: 1.5rem } }
                                @media (min-width:48rem) { .h3,h3 { font-size: 1.125rem } }
.h3,h3 { font-family: Georgia,serif; font-size: 1rem; font-weight: 400; letter-spacing: .05em; line-height: 1.333em }
.h4,h4 { font-family: proxima-nova,sans-serif; font-size: .75rem; font-weight: 500; letter-spacing: .1em; text-transform: uppercase }
.link  { display: inline-block; letter-spacing: .1em; position: relative }   /* + underline via ::after */
```

### Type scale (`.text-N`, the class name is the px size)
`7 · 10 · 12 · 14 · 16 · 18 · 22 · 24 · 28 · 36 · 48` px. Most used: **12px** (19 rules), 14, 16, 18.

### Tracking in use
`.05em` (body, headings, footer headings) · `.1em` (buttons, h4, links) · `.2em` (mobile drawer tabs, input placeholders) · `.25em` (desktop nav).

### Weights in use
300 (body), 400 (headings), 500 (labels, buttons, nav), 700 (footer headings).

## 3. Colour

Kith's Tailwind palette (extracted from utilities):

| Token | Value | Used for |
|---|---|---|
| `black` | `#333333` | body text, `.btn` border/text, `.btn--black` bg, header text when scrolled |
| `black-true` | `#000000` | rare |
| `black-off` | `#1F1F1F` | dark panels |
| `white` | `#FFFFFF` | page background |
| `white-off` | `#F2F2F2` | **footer background** |
| `gray-light` | `#D9D9D9` | **all hairlines** (`border-gray-light`), placeholders, `.btn--gray-light` (Quick View) |
| `gray` | `#828282` | inactive drawer tabs, secondary text |
| `gray-dark` | `#757575` | secondary text |
| `red` | `#FF002C` | sale / alerts |

Product images sit on a light-grey photographic background, baked into the image itself. There is no CSS tile colour behind product images.

## 4. Spacing and layout

### Named spacing scale (custom Tailwind theme)
| key | rem | px |
|---|---|---|
| xxxs | .1875 | 3 |
| xxs | .375 | 6 |
| xs | .75 | 12 |
| **sm** | 1.125 | **18** |
| **md** | 1.5 | **24** |
| lg | 1.875 | 30 |
| xl | 2.25 | 36 |
| xxl | 2.625 | 42 |

Numeric extras: 4, 8, 12, 24, 48, 64. In OVER IT these become `--spacing-k-*` (see §10A).

### Breakpoints (`min-width`)
| name | rem | px | notes |
|---|---|---|---|
| tabletp | 48 | 768 | h1/h2 step up; carousel 2.3 slides |
| **tabletl** | 64 | 1024 | desktop nav, 24px gutters, 5-slide carousels, desktop hero image |
| desktop | 71.25 | 1140 | header gap → 24px; `max-w-screen-desktop` |
| widescreen | 90 | 1440 | product title → 14px |
| extrawide | 120 | 1920 | hero pagination offset |

### Page frame
- **Full-bleed.** Home sections set `style="max-width: ;"`, which is empty, so there is no container. Gutters: `px-sm` (18px) → `tabletl:px-md` (24px).
- Section rhythm: `mt-sm mb-sm` (18px) between carousels; heroes have `mt-0 mb-0` and stack edge to edge.

## 5. Header (`<s-header id="siteHeader">`)

```html
<s-header class="site-header w-full p-sm grid grid-cols-[1fr,auto,1fr] gap-sm
                 site-header--index fixed top-0 text-white bg-transparent
                 tabletl:px-md desktop:gap-md transition-all">
  <div class="flex items-center justify-start gap-xxl">   <!-- left: burger (<1024) / nav list (≥1024) -->
  <div class="flex items-center justify-center">           <!-- centre: logo, w-[54px] -->
  <div class="flex items-center justify-end gap-sm">       <!-- right: account, search(≥1024), cart (20px icons) -->
</s-header>
```
- **3-column grid `1fr auto 1fr`**, logo centred at 54px wide (118px in the mobile drawer at ≥768).
- Padding 18px (24px horizontal ≥1024). Icons 20px. Height ≈ 56px, exposed as `--header-height` (set in JS).
- Nav items: New · Mens · Womens · Kids · Home · Gifting on the left; Hospitality on the right. Uppercase, 500, `.25em`, 42px apart.
- **Home page:** `fixed`, transparent, white text over the hero; `.scrolled` → white background + `#333` text. **Other pages:** `sticky top-0 bg-white`.
- Cart count: 7px text centred *inside* the bag icon (`top-[3px] left-1/2`).
- Mega menu: a full-width drawer (`#DesktopNavDrawer`, `z-index 4`) with child panels; transition `.2s ease-in-out`. When open, the header turns white.
- Mobile drawer: from the left, full width (`w-[100vw]`), sticky 3-column top bar, then a search row (`border-y border-gray-light`) and **horizontal tabs** for the departments (12px/500/.2em, `p-sm`, `border-b border-gray-light`, inactive `text-gray`).

## 6. Home page structure (section order at audit time)

1. **Linked hero carousel** (`linked-carousel-collection`): Swiper, 1 slide per view, pill pagination, prev/next.
2. **Hero** (`section_hero`) ×5, each followed by:
3. **Collection carousel** (`section_collection_carousel`) or an **images grid** (`section_images_grid`, lookbook).
4. Footer.

So the home page alternates: **full-bleed hero → product row (or lookbook grid) → hero → …**

### Hero (`<s-hero class="hero hero--cover">`)
- `aspect-ratio: var(--ar)` with `--ar: 3/5` (mobile) and `--ar-desktop: 2/1` (≥1024, set through `<source media="(min-width:64rem)">`). Image `object-cover`.
- Scrim: `.gradient-top` + `.gradient-bottom`, `linear-gradient(0deg / 180deg, rgba(0,0,0,.25) 0, transparent 40%)`.
- Content: `absolute inset-0 p-sm flex flex-col items-center text-center justify-end`. At ≥1024: `grid grid-cols-[1fr,140px,1fr] text-left items-end p-md`, which puts the **title and copy bottom-left and the CTAs bottom-right**.
- Title: `<h2 class="h1">`, Georgia 22/28px. Copy: body 12px, `tabletp:max-w-[70%]`.
- CTAs: `btn btn--outline` (transparent, white 1px border, `backdrop-blur(4px)`, hover → white bg + `#333` text), gap 18px; labels like "SHOP NOW" and "A CLOSER LOOK".
- Pagination: 6px white dots at 50% opacity; the active dot becomes a **50px pill** at full opacity, with a `width .2s` transition; `bottom-sm` (`tabletp:bottom-lg`).

### Product carousel (`section_collection_carousel`)
- Swiper: `slidesPerView` **1.5** (mobile, 18px offset before) → **2.3** (≥768) → **5** (≥1024, `spaceBetween 18`, arrows on).
- Wrapper `tabletl:px-md`, inner `tabletl:px-xxl`, which leaves room for the arrows.

### Product card (`<s-product-card>`)
```html
<div class="relative mb-xs">                       <!-- image, 12px below -->
  <a class="product-card__image"> primary img (square 1:1) + hover img (opacity 0 → 1, .3s) </a>
  <button class="btn btn--gray-light p-xxs absolute bottom-xs right-xs hidden">Quick View</button>
</div>
<div class="flex flex-col gap-xxs">                <!-- 6px gap -->
  <div class="font-georgia text-12 font-400 widescreen:text-14">Product title</div>
  <div class="text-10 tabletp:text-12">$3,500.00</div>
</div>
```
- **Square 1:1 images**, product photographed on light grey; the hover swaps to a **lifestyle/look image** with a cross-fade, and there is **no zoom**.
- No colour line and no badges on the home carousels. Quick View (a grey-light button) appears bottom-right on hover.

### Landing product grid (`/collections/mens`)
`grid grid-cols-2 p-sm gap-sm tabletl:grid-cols-3 tabletl:p-md` with a full-width header row: `<h2 class="h1 leading-none">` on the left and `<a class="uppercase link">Shop All</a>` on the right.

### Images grid (lookbook)
`grid--flexible gap-sm` with `--cols: 2; --cols-tabletp: 3; --cols-tabletl: 4`; each tile has a 40px white round icon `bottom-xs right-xs` that opens a lookbook drawer.

## 7. Collection page (`/collections/kith-winter-2026`)
- Header strip: `collection-grid__header px-sm tabletl:px-md border-y border-gray-light`; `<h1 class="h3 py-xs">` (Georgia 16px, 18px ≥768) on the left, a 10px filter icon on the right.
- Sub-collection chips: a horizontal scroll row (`gap-xs py-xs`, items `w-[45%]` → `tabletp:w-[30%]`) with a fading white mask on the right below 1140.
- Filter & Sort: a **right drawer** (`s-drawer drawer--right`), header `p-sm border-b border-black`, title `.h3` 20px, accordion sections divided by `border-gray-light`.
- The product grid itself is rendered client-side (Searchanise), so its markup is not in the server HTML. Infer it from the landing grid: 2 columns → 3+ columns, 18px gap.

## 8. Footer
`<footer class="site-footer bg-white-off p-sm tabletp:py-lg tabletl:px-md">`
- `#F2F2F2` background. Mobile: accordions ("Join Our List", "Learn", "Kith", "Policies") with headings at **10px / 700 / .05em uppercase**, links at **10px / 500 uppercase**, `gap-sm`, `border-b pb-md mb-md`.
- Desktop: the same groups laid out as columns. SMS trigger: 10px / 500, underlined.

## 9. Motion
- Default: `all .2s ease-in-out` (buttons, drawers, nav panels, pagination).
- Product hover image: `.3s cubic-bezier(.4,0,.2,1)` opacity.
- Link underline: `background-size .3s`, which matches our existing `.link-underline`.

---

## 10. Integration notes for Session 20

**Do not** edit tokens in parallel sessions. Session 20 applies them in one pass.

### A. Minimal, safe pass (no visual regressions in other sessions' components)
Paste the `@theme` block from `docs/kith-tokens.css` §1 into `src/index.css`. It **adds** these without renaming existing tokens:
- `font-serif`, the `text-7 … text-48` sizes, `tracking-body/micro/drawer/nav`, `leading-body/heading/copy`
- spacing keys **`k-xxxs … k-xxl`**, so Kith's `p-sm` / `gap-sm` / `tabletl:px-md` become `p-k-sm` / `gap-k-sm` / `tabletl:px-k-md`
- breakpoints `tabletp: tabletl: desktop: widescreen: extrawide:`
- colours `ink-off`, `sale`, `placeholder`

**Why the `k-` prefix:** in Tailwind v4, `max-w-*` and `w-*` fall back to `--spacing-*`. Un-prefixed `--spacing-sm` turned `max-w-sm` into `max-width: var(--spacing-sm)` (18px). That was verified against the installed tailwindcss 4.3.5 with `node scripts/session-02-verify-tokens.mjs`, which compiles `docs/kith-tokens.css` and asserts that `max-w-sm`/`max-w-md` still resolve to `--container-*`.

`--tracking-micro` changes from `0.12em` to `0.1em`. Only the `tracking-micro` utility reads it; `.micro` has its own hard-coded value.

### B. Recommended utilities (paste from §3 of `docs/kith-tokens.css`)
`text-body`, `micro-kith`, `nav-label`, `h1-kith`, `h2-kith`, `h3-kith`, `btn-kith`, `hero-scrim`.

### C. Opt-in alignment, in priority order
1. **Serif headings and product titles:** use `h1-kith`/`h2-kith` in heroes and section titles, and `font-serif text-[12px] widescreen:text-[14px]` for product names in `ProductCard`.
2. **Body 12px / .05em:** change `body { font-size: 14px }` to the `text-body` values. Re-check dense UIs (cart, checkout) afterwards.
3. **Gutters 18/24, full-bleed home:** `px-k-sm tabletl:px-k-md`; remove `max-w-[1440px]` from home sections; grid `gap-k-sm`.
4. **Buttons:** point `.btn` at the `btn-kith` metrics (padding 12×24, min-w 120, no fixed h-12).
5. **Hero:** `aspect-[3/5] tabletl:aspect-[2/1]`, `hero-scrim`, bottom-left copy plus bottom-right CTAs on a `grid-cols-[1fr_140px_1fr]` grid at ≥1024.
6. **Header:** a `grid-cols-[1fr_auto_1fr]` 3-column layout, `nav-label` items with a 42px gap, a transparent overlay on `/` only (`useScrolled` already exists).
7. **Product card:** 1:1 image ratio with a cross-fade (drop the `scale-[1.04]` zoom).
8. **Footer:** `bg-tile`, 10px labels.

### D. TypeScript consumers
```ts
import tokens, { space, mq, kithMeasured } from './features/audit/tokens'
tokens.layout.productCarousel.slidesPerView.tabletl // 5
space('sm')   // '18px'
mq('tabletl') // '(min-width: 1024px)'
```

### E. Specimen page (optional, dev only)
```tsx
import TokenSpecimen from './features/audit/TokenSpecimen'
<Route path="/dev/tokens" element={<TokenSpecimen />} />
```
Props: `showKithReference?: boolean` (default `true`; renders the measured kith.com colours next to ours), `className?: string`. It uses no images and no store context.

### Deliberate deviations from Kith
- Colour stays on the project brief palette (#000 / #666 / #E5E5E5 / #F5F5F5). The exact Kith values are kept in `kithMeasured.colors` and in comments in the CSS, so a one-line swap is possible.
- Inter replaces proxima-nova, which is licensed; Inter runs at 400 weight instead of 300.
- No Kith assets, logos, copy or imagery are reused. This audit records layout and metric values only.
