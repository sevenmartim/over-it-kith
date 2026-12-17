Build a faithful, production-grade visual and functional replica of https://kith.com/ (the Kith streetwear e-commerce site), themed for the brand OVER IT, in the current directory (/workspace/over-it-kith, a fresh git repo).

## Stack
React + Vite + TypeScript + Tailwind CSS + React Router (react-router-dom). Install dependencies yourself with npm. Make sure "npm run build" and "npx tsc --noEmit" pass with zero errors, and "npm run preview" works. Use strict TypeScript without unused-variable errors.

## 1. Visual Design System (Kith.com aesthetic)
- Pure white #FFFFFF page background, soft studio light-gray #F5F5F5 product card tiles, stark black #000000 ink and primary CTAs, muted neutrals #666666 text and #E5E5E5 hairline borders.
- Clean editorial sans-serif (e.g. Inter / Helvetica Neue via system stack or Google Fonts with fallback). Crisp uppercase micro-tracking (letter-spacing 0.08em–0.14em, font-size 10px–12px) for nav, categories, labels, buttons. Refined editorial hierarchy for campaign hero headlines.
- Sharp corners (no rounded buttons/cards). Generous whitespace.
- Centralized brand config src/config/brand.ts: brand name "OVER IT", box-logo wordmark (render as a bordered/filled rectangular box with "OVER IT" text inside, Kith-style), collections, nav menus, footer, copy, currency rates — easy to customize.

## 2. Scroll-Reactive Sticky Header
- Fixed at top. On the homepage it starts transparent with white text over the first full-bleed hero, and smoothly transitions to solid white with black text and subtle bottom border after scrolling (> ~40px) or when hovering the header / opening a menu. On non-home pages it is always solid white with black text, and page content has top padding so nothing is hidden.
- Left nav: NEW, MENS, WOMENS, KIDS, LOOKBOOK, with desktop mega-menu dropdowns (multi-column links with subcategories, optional promo image) opening on hover. Mobile: hamburger opening a slide-out drawer with expandable sections.
- Center: minimalist rectangular OVER IT box-logo wordmark, linking home.
- Right utilities: Search icon (opens full-width instant search overlay), Account icon (opens account/wishlist modal with sign-in form styling), Bag icon with live item-count badge (opens slide-over cart drawer).
- Announcement bar optional (thin, top) as Kith sometimes has; keep tasteful.

## 3. Homepage Rhythm (Kith editorial + commerce flow)
- At least 4 full-bleed edge-to-edge editorial campaign hero banners (100vh or very tall cinematic, object-cover image, subtle dark gradient scrim at bottom, campaign title, short description, sharp bordered/white CTAs like SHOP NOW / EXPLORE), alternating with horizontal product carousels (4 visible on desktop, ~1.5-2 on mobile, 8 products each, prev/next arrow controls, smooth scroll, section title like "New Arrivals" / "Best Sellers" / "Womens" with a VIEW ALL link).
- Campaigns themed for OVER IT: "OVER IT Winter 2026", "OVER IT Atelier Essentials", "OVER IT Technical Outerwear", "OVER IT Womens Winter 2026".
- Product Cards: #F5F5F5 studio aspect-[4/5] image container, hover zoom and/or secondary image swap, hover "Quick Add" size bar (XS, S, M, L, XL, XXL) that adds directly to cart and opens the cart drawer. On touch/mobile, a small + button to reveal sizes is OK. Below: product title, color label, formatted price. Card links to PDP.

## 4. Collection Pages (/collections/:slug)
- Provide collections: new, mens, womens, kids, lookbook-style, winter-2026, atelier-essentials, technical-outerwear, womens-winter-2026, and categories (hoodies, tees, outerwear, pants, sneakers, accessories, etc.). Every nav/footer/CTA link must resolve to a real page (no 404s from links).
- Collection header with title and count. Filters: category, size, color, price range. Sort: Featured, Price Low–High, Price High–Low, Newest. Desktop 2-column vs 4-column grid toggle. Mobile: filter drawer. If /collections/lookbook exists, make it editorial.
- Have a sensible catalog: at least ~40 products with varied categories, sizes, colors, prices, gender, tags, createdAt, 2+ images each.

## 5. Product Detail Page (/products/:slug)
- Left: vertical stack of product/editorial images on desktop; swipeable carousel with dots on mobile.
- Right: sticky buy box with breadcrumb, title, price, color swatches, size selector grid, full-width black ADD TO CART button (disabled until size chosen, show "SELECT A SIZE"), expandable accordions (Details & Fit, Fabric & Care, Shipping & Returns).
- "You May Also Like" 4-column row below.

## 6. Cart Drawer, Search, Account, Footer
- Cart drawer slides from right: line items with thumbnail, title, size, color, quantity stepper, remove, free-shipping threshold progress bar (e.g. free over €150 / $150), subtotal, CHECKOUT button that starts a multi-step simulated checkout (Information → Shipping → Payment → Confirmation) in a modal or page, no real payments. Empty cart state.
- Search overlay: full-width, live instant search filtering products & collections as you type, with thumbnails, prices, links; popular searches when empty; Esc/close button.
- Cart state and currency persisted in localStorage. Use React context.
- Minimalist multi-column footer: JOIN OUR LIST newsletter signup with email validation and confirmation state, SITE links, POLICIES links, FOLLOW US social links, STORES (e.g. Lisbon, Porto), working EUR € / USD $ currency switcher that converts all displayed prices (USD = EUR * rate), and "© 2026 OVER IT".
- Include simple static policy/info pages or modals so footer links don't 404.
- Add a custom 404 page.

## 7. Media Reliability (critical)
- EVERY image must load (naturalWidth > 0). Prefer downloading high-resolution fashion/streetwear editorial and studio product photography into public/images/ (e.g. from https://images.unsplash.com/<photo-id>?w=...&q=80&auto=format&fit=crop — verify each URL returns HTTP 200 and is an image before using it; the Unsplash source IDs must exist). Alternatively generate tasteful local images, but real photography is strongly preferred.
- Use a consistent set: hero campaign images should be wide landscape editorial shots; product images should be studio/garment shots on neutral backgrounds (use object-fit cover).
- Write a script or otherwise verify that all referenced image files exist and are valid images (e.g. with the "file" command).
- Add onError fallback only as a last resort; the goal is zero broken images.
- If network download is impossible, fall back to generated local SVG/PNG assets that look clean — but never leave broken links.

## Quality
- Responsive at 1440x900 desktop and 390x844 mobile. No horizontal overflow on mobile.
- No console errors/warnings from the app (no missing keys, no React warnings, no 404 resources).
- Accessible buttons with aria-labels, keyboard Esc closes overlays, body scroll lock when overlays open.
- Scroll to top on route change.

When done: run "npm run build" and "npx tsc --noEmit", fix all errors, and make a git commit with all source (don't commit node_modules). Finish with a short summary of what was built.
