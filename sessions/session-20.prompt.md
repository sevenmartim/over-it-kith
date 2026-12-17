You are Session 20, the FINAL integration and QA session for the OVER IT storefront that replicates https://kith.com/ (Kith's editorial streetwear e-commerce look and structure), in /workspace/over-it-kith on branch main.

Background: Session 01 built the storefront foundation (header, homepage with campaign heroes + carousels, collections, PDP, cart drawer, checkout, search, account modal, footer). Sessions 02-19 then ran in parallel git worktrees and each built a self-contained feature module in its own directory; all 18 branches have already been merged cleanly into main. Nothing is wired into the app yet.

Feature modules now present (read each module's README.md for exports, props and integration notes):
- docs/kith-audit.md, docs/kith-tokens.css, src/features/audit/* — kith.com audit + design tokens to apply (align CSS/typography/spacing tokens).
- src/features/header/* — Kith header, mega-menus with editorial imagery, mobile drawer, utility controls.
- src/features/hero/* — editorial hero system (centered/asymmetric layouts, 50/50 split banners).
- src/features/carousel/* — product rails, enhanced cards with hover swap, color swatches, quick-add with sold-out states.
- src/features/catalog/* — expanded catalog (80 products) + verified photography in public/images/catalog/.
- src/features/collections/* — advanced collection page (filters incl. availability, chips, sorting, 2/3/4-col toggle, Load More).
- src/features/pdp/* — luxury PDP (zoom lightbox, size guide cm/in, variant-synced gallery, Complete the Look).
- src/features/checkout/* — enhanced cart drawer (free-shipping bar, order notes, promo codes, upsell) + multi-step checkout.
- src/features/search/* — advanced instant search overlay (grouped results, recent searches, keyboard navigation).
- src/features/lookbook/* — /lookbook, /journal, journal articles, Shop the Look drawer.
- src/features/account/* — /account (simulated auth, order history, wishlist, addresses, loyalty/early access).
- src/features/stores/* — /stores, /hospitality.
- src/features/releases/* — /releases with countdowns, notify me, archive.
- src/features/footer/* — complete footer, institutional pages (FAQ, Shipping & Returns, Privacy, Terms, About), EUR/USD/GBP currency.
- src/features/motion/* — reveals, page transitions, skeletons, toasts, reduced motion.
- src/features/mobile/* — sticky mobile PDP buy bar, touch ergonomics, overflow fixes.
- src/features/a11y/* — focus traps, skip link, landmarks, SEO meta & JSON-LD.
- src/features/perf/* — lazy routes, LazyImage, preload helpers, smoke tests.

YOUR JOB: integrate everything seamlessly.
1. Wire all feature modules into src/App.tsx, routes, header/footer navigation and pages. Replace or upgrade the Session 01 header, footer, homepage heroes/carousels, product cards, collection page, PDP, cart drawer/checkout, search overlay with the new feature modules where they are improvements, keeping the site coherent and faithful to kith.com's aesthetic (white background, #F5F5F5 tiles, black ink, uppercase micro-tracking, sharp corners, OVER IT box logo). Apply the audit's token recommendations.
2. Add routes: /lookbook, /journal, /journal/:slug (or as the module defines), /account, /stores, /hospitality, /releases, institutional pages. Update header/mega-menu, mobile drawer and footer links so users can reach all new pages. Every internal link must resolve (no 404s from links).
3. Use the expanded catalog (merge/extend the product data so collections and pages show 60+ products) while keeping existing products/images valid.
4. Resolve currency consistently: EUR €, USD $, GBP £ switcher working everywhere, persisted in localStorage, consistent with cart persistence.
5. Apply motion, mobile polish, a11y and perf modules (React.lazy route-level code splitting, lazy images, focus traps, SEO) without regressions.
6. You may edit any file as needed for integration. Keep TypeScript strict-clean. Do not add runtime dependencies unless essential.

VERIFICATION (required):
- Run npx tsc --noEmit && npm run build with zero errors.
- Build and start the production preview on a free port (e.g. npm run preview -- --port 4190 --strictPort, in background). Use headless Playwright/Chromium if available (google-chrome is installed at /usr/bin/google-chrome; playwright may be available via npx) to crawl all routes at desktop 1440x900 and mobile 390x844: Homepage, a Collection page, a PDP, /lookbook, /journal, /releases, /stores, /account, and open the Cart Drawer (add an item via quick add or PDP). Verify 0 console errors/warnings, 0 broken images (every img with complete && naturalWidth > 0; scroll pages to trigger lazy loading first), 0 failed requests, no horizontal overflow on mobile, and working flows: collection filter, PDP add to cart, cart drawer, search overlay, currency switch.
- Fix any visual, console or image issues you find.
- Save screenshots to /workspace/over-it-kith/screenshots/:
  home-desktop-1440.png, home-desktop-1440-full.png, home-mobile-390.png, collection-desktop-1440.png, pdp-desktop-1440.png, pdp-mobile-390.png, lookbook-desktop-1440.png, releases-desktop-1440.png, cart-drawer-desktop-1440.png, cart-drawer-mobile-390.png
- Stop the preview server you started afterwards.
- Commit everything with: git commit -m "session-20: integrate feature modules and final visual QA" (do not commit node_modules or dist; screenshots may be committed).
- Finish with a short summary: what was integrated, QA results (console errors, broken images, routes checked), and screenshot paths.

Note: playwright-core is available at /var/tmp/sand-playwright-runtime/2c30782895831ba37ae05825fd222489/node_modules/playwright-core and can drive /usr/bin/google-chrome in headless mode (launch with executablePath).
