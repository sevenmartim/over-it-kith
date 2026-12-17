# kith.com — LIVE visual spec (measured with headless Chrome, 2026-12-17 15:10 Europe/Lisbon)

Source: Playwright + /usr/bin/google-chrome on https://kith.com/ at 1440x900 and 390x844.
Raw computed-style dumps: `docs/kith-live-computed-desktop.json`, `docs/kith-live-computed-mobile.json`.
Reference screenshots: `screenshots/ref-kith-hero.png`, `ref-kith-mid.png`, `ref-kith-footer.png`, `ref-kith-mobile.png`, `ref-kith-full.png` (full page, 1440x7505).
Scripts: `scripts/visual/capture-kith.mjs`, `scripts/visual/probe-kith2.mjs`.

## 0. Global
- Body: proxima-nova (we use **Inter** as the free stand-in), **12px / weight 300 / line-height 15px / letter-spacing 0.6px (.05em)**, color **#333333**, background white.
- Serif: **Georgia, serif, weight 400**, letter-spacing .05em, line-height 1.333. Used for: hero campaign titles (28px desktop / 22px mobile), product card titles (14px at >=1440, 12px below), drawer titles (18px).
- Corners: radius 0 everywhere. Hairlines #D9D9D9. Footer/tile grey **#F2F2F2**.
- Gutters: **24px desktop, 18px mobile**. No max-width container on home sections (full-bleed).
- Page = strict, repeating editorial rhythm, nothing else: **[full-bleed hero 2:1] → [5-up product carousel + SHOP ALL] → [hero] → [carousel] → ... → footer**. Desktop home total height ≈ 7,500px. No countdowns, no journal grid, no brand-statement block, no split 50/50 tiles, no "Best Sellers" chrome, no section eyebrow labels, no "view all" links beside headings, no carousel section headings at all (the hero above IS the heading).

## 1. Header
- Single row, **64px tall**, padding **18px 24px**, `position: fixed; top:0`, grid `1fr auto 1fr`.
- **NO announcement / utility bar** at all (no top black bar, no currency selector in header).
- Home: **transparent over the hero, white text/icons**; once scrolled: **white background, #333 text** (ref-kith-mid.png). Other pages: white.
- Left: nav links MENS · WOMENS · KIDS · HOME · GIFTING · DISCOVER — **12px, weight 500, letter-spacing 3px (.25em), uppercase**, gap ≈ 42px (gap-xxl), line-height 15px.
- Center: logo = solid **box logo** (filled rectangle with knocked-out wordmark), **54 × 23px**. (OVER IT: filled white/black box, knocked-out "OVER IT" letters, ≈ 23px tall, compact.)
- Right: 4 thin line icons (store pin, account, search, bag w/ count inside) ≈ 18–20px, gap ≈ 24px, right gutter 24px.

## 2. Hero (each campaign block)
- **Full-bleed 1440 × 720 (aspect 2/1)** desktop; mobile **390 × 650 (≈3/5)**. `object-fit: cover`. Hero is a swiper carousel of 8 slides with tiny prev/next chevrons (11×18px, white) at the left/right edges vertically centered, and pagination: active bar ≈ 35px × 3px white, inactive dots 4px, bottom center (~30px from bottom).
- Scrim: very subtle (25% black top and bottom fading out by 40%) — barely visible; image stays rich.
- Content: **bottom-left**, padding 24px, max-width ≈ 608px:
  - Title: **Georgia 28px / 400 / line-height 37px / letter-spacing 1.4px**, white, NOT uppercase ("Kithmas 2026").
  - Subtitle: **12px / 300 / 15px line-height / .6px tracking**, white, max width ≈ 426px (3 lines), gap 6px below title.
- CTAs: **bottom-right** on desktop (aligned with the bottom of the text block, 24px from right/bottom), side by side, gap 18px: **transparent, 1px solid white border, 12px/500 uppercase, tracking 1.2px (.1em), padding 12px 24px, height 41px, min-width 120px**, no fill. ("SHOP NOW", "A CLOSER LOOK").
- Mobile: text **centered**, title Georgia 22px, subtitle 12px centered, CTAs centered side-by-side below the subtitle (each ~150px × 50px), pagination below CTAs.

## 3. Product carousel (follows every hero)
- Section: white background, **30px top padding**, **30px bottom padding**; total ≈ 491px tall at 1440.
- Track: x = 66 → 1374 (side padding **66px** leaving room for the 24px-gutter chevrons at the left/right, thin grey ‹ › arrows 11×18).
- **5 cards visible at 1440**, card width 247px, **gap 18px**. Mobile: ~1.25 cards visible (cards ≈ 294px wide, peeking next card), gutter 18px.
- Card image: **square 1:1**, studio packshot on a light grey ground (#F2F2F2/ #EDEDED inside the photo), no border, no shadow, no badge on the image, no wishlist heart at rest. Hover = swap to 2nd image.
- Below image: 12px gap (mb-xs), then:
  - optional tiny outlined tag (e.g. "KIDS", "NEW"): 1px #333 border, 10px uppercase 500, padding 2px 8px — sits ABOVE the title, never on the image.
  - Title: **Georgia 14px (12px <1440) / 400 / line-height 15px / letter-spacing .6px**, #333, left-aligned, up to 2 lines.
  - Price: **proxima 12px (10px mobile) / 300**, #333, format "€1.650,00 EUR", gap 6px.
  - Color swatches: small circles 22px, 1px border, gap 8px (only if >1 colour).
- Below carousel: centered **SHOP ALL** button: white bg, **1px solid #333, 12px/500, tracking 1.2px, padding 12px 24px, 120 × 41px**, 47px below the cards.

## 4. "Shop the look" row (occasional)
- 4 portrait images (≈ 3:4) in a row, 18px gaps, 24px gutters, each with a small round "+" / bag icon bottom-right. No text.

## 5. Footer
- Background **#F2F2F2**, padding **30px 24px**, height ≈ **447px** at 1440. Dense and quiet.
- 5 equal columns: JOIN OUR LIST · LEARN · KITH · POLICIES · FOLLOW US.
- Column headings: **10px / 700 / uppercase / tracking .5px**, #333, ~24px above links.
- Links: **10px / 500 / uppercase / tracking .6px**, #333, row spacing ≈ 24px (line 15px + 9px gap).
- Newsletter: label "EMAIL" 10px; **input 42px tall, white bg, 1px #333 border, padding-left 16px, 12px text, placeholder "Email Address"**; attached **SUBMIT button 42px, #333 bg, white 12px tracking 2px**, total width ≈ 252px. Legal line 10px with underlined links.
- Bottom row (after a 1px #333-ish hairline, ~30px space): "© 2026 KITH NYC" **10px / 500 / tracking 2px** left; center: "SELECT SITE" + select box (≈180×40, 1px border) and "SELECT CURRENCY" + select (≈100×40); right: "YOUR PRIVACY CHOICES" 10px tracking 2px.

## 6. Mobile (390)
- Header: hamburger left, box logo center (~66×28), account + bag right; transparent over hero, 64px.
- Hero 390×650, centered Georgia 22px title, 12px centered subtitle, two outline CTAs side-by-side.
- Carousel cards ~294px wide with peek; title Georgia 12px, price 10px.
