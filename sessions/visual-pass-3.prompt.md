You are refining the OVER IT storefront in /workspace/over-it-kith (React + Vite + TS + Tailwind v4), a Kith.com-style replica. Passes 1 and 2 (committed) matched Kith's header, heroes, cadence, cards, footer, collection and PDP (see docs/kith-live-visual-spec.md and screenshots/ref-kith-*.png). This is PASS 3: feed the owner's REAL OVER IT brand photography + the REAL OVER IT logo into the site, keeping Kith's visual system.

A) REAL LOGO. Files: public/images/logo/over-it-eye-white.png and public/images/logo/over-it-eye-black.png (790x501 transparent PNG eye mark), public/favicon.png (192x192).
- Rewrite src/components/BoxLogo.tsx (and any other brand-mark spot: mobile nav drawer, checkout header, 404, etc.) to render the real eye logo as an <img> with alt "OVER IT": the WHITE version when the header is transparent over the home hero, the BLACK version when the header is solid/white/scrolled and on inner pages. Height ~30px (width auto, ~47px), crisp, perfectly centered in the 64px header on desktop and mobile. The src MUST be built with import.meta.env.BASE_URL, e.g. `${import.meta.env.BASE_URL}images/logo/over-it-eye-black.png` (site is also deployed under /over-it-kith/ on GitHub Pages). Preload/keep both so the swap has no flash (e.g. render both and toggle opacity).
- index.html: replace the favicon.svg link with <link rel="icon" type="image/png" href="%BASE_URL%favicon.png" /> (Vite replaces %BASE_URL%) and add an apple-touch-icon with the same file.

B) REAL BRAND IMAGES: public/images/overit-brand/*.jpg (37 photos, all 1024x1024 square, warm editorial interiors). Filenames describe contents:
- denim-jeans-eye-patch-detail.jpg
- book-coffee-table-living-room.jpg
- book-open-coffee-table.jpg
- book-portrait-cover-coffee-table.jpg
- nothing-was-given-tee-studio.jpg
- ceramic-objects-interior.jpg
- new-york-book-leather-sofa.jpg
- table-lamp-burgundy-base.jpg
- book-burgundy-circle-cover.jpg
- eye-knit-sweater-ecru.jpg
- nobody-saw-the-work-tee-flatlay.jpg
- lookbook-crew-studio-sofa.jpg
- ceramic-eye-table-lamp.jpg
- tokyo-night-book.jpg
- built-from-nothing-tee-studio.jpg
- mundo-darkroom-book-sofa.jpg
- mushroom-table-lamp-olive.jpg
- im-over-it-hoodie-ecru-street.jpg
- over-it-crewneck-ecru.jpg
- after-hours-tee-gift-box.jpg
- mundo-book-red-cover.jpg
- im-over-it-tee-black-back.jpg
- eye-box-tee-cream.jpg
- eye-box-tee-cream-seated.jpg
- rugby-stripe-polo-chocolate.jpg
- washed-leather-jacket-back.jpg
- hoodie-burgundy-studio.jpg
- im-over-it-tee-cream-sofa.jpg
- im-over-it-repeat-tee-white.jpg
- built-from-nothing-tee-back.jpg
- im-over-it-hoodie-burgundy-back.jpg
- over-it-tee-chocolate-back.jpg
- wide-leg-vintage-denim-back.jpg
- over-it-tee-green.jpg
- eye-cap-washed-burgundy.jpg
- im-over-it-repeat-tee-concrete.jpg
- burgundy-stack-lamp-interior.jpg
1. Create a new data module src/data/overitBrand.ts exporting real OVER IT products built from these photos with realistic titles, EUR prices, categories, gender, colours, sizes and tags, matching what's actually in each photo (look at them!). E.g.: "I'm Over It Heavyweight Tee" (cream / white / black variants), "Eye Box Logo Tee" cream, "Nothing Was Given Tee" black, "Built From Nothing Tee" cream, "Nobody Saw The Work Tee" chocolate, "After Hours Tee" green (gift box), "OVER IT Wavy Tee" green / chocolate, "I'm Over It Hoodie" ecru & burgundy, "Washed Burgundy Hoodie", "Eye Intarsia Knit Sweater" ecru, "OVER IT Crewneck" ecru, "Rugby Stripe Polo" chocolate/cream, "Washed Leather Jacket" brown, "Eye Patch Selvedge Jean" / "Wide-Leg Vintage Denim", "Eye Logo Washed Cap" burgundy, books (category e.g. 'home' or 'books': "OVER IT: Tokyo Night", "New York" photo book, "Mundo Darkroom", "Burgundy Circle monograph", coffee-table book), "Ceramic Eye Table Lamp", "Burgundy Stacked Ceramic Lamp", "Mushroom Table Lamp Olive", "Ceramic Objects Collection". Use 1-3 images each (main shot first, additional related shots as gallery/hover). If the Category type lacks 'home'/'books'/'objects', extend the type + labels + any exhaustive Records so tsc passes. Give them the newest createdAt dates and tags like 'new', 'winter-2026', 'best-seller', 'over-it-core', 'home' so they lead New Arrivals / Best Sellers / collections.
2. Merge them FIRST into the single products source in src/data/products.ts. IMPORTANT: products.ts currently prepends `studioImage(slug)` (public/images/products/studio/<slug>.jpg) to EVERY product — that file does NOT exist for the new brand products, so skip the studio prepend for them (no broken images!). Add new collections in src/data/collections.ts if useful ("over-it-core", "home-objects") and make sure Mens/Womens/New/Best Sellers include them.
3. Homepage (src/pages/Home.tsx) — keep Kith's strict rhythm [hero 2:1] -> [5-up carousel + SHOP ALL] -> repeat, but now:
   - Hero carousel slides & campaign heroes use the REAL brand editorial shots (best candidates: lookbook-crew-studio-sofa, im-over-it-hoodie-burgundy-back, built-from-nothing-tee-back, rugby-stripe-polo-chocolate, washed-leather-jacket-back, im-over-it-hoodie-ecru-street, ceramic-objects-interior, burgundy-stack-lamp-interior, eye-knit-sweater-ecru). They're square, so use object-cover with a sensible object-position (faces/garments not cropped badly) for 2:1 desktop and 3:5 mobile. Rewrite campaign titles/subtitles in Kith's tone, e.g. "OVER IT Winter 2026", "I'm Over It — The Core Collection", "Built From Nothing", "OVER IT Home: Objects & Books".
   - First carousel after hero 1 = real OVER IT apparel; include one carousel of Home/Objects/Books (lamps, ceramics, books); keep at most one or two carousels of the older catalog.
   - The "shop the look" row of 4 portraits uses real brand lifestyle shots (3:4 crop) linking to those products.
4. Lookbook page / Shop the Look (src/features/lookbook/*): lead with the real brand images (looks linking to the new products). Also use brand images for the mega-menu editorial tiles and Mens/Womens collection header images where those exist.
5. Product cards for brand products show the real photo (square, object-cover) — this is intended.

RULES: no new npm deps; every image path must point to an existing file (paths for content images as plain '/images/...' string literals like the rest of the codebase; logo via BASE_URL as above). Keep all routes working, mobile no horizontal overflow, TS strict.
FINISH: npx tsc --noEmit && npm run build, fix errors; also run node scripts/verify-images.mjs if it still applies. git add -A (no node_modules/dist) and git commit -m "visual-pass-3: real OVER IT eye logo + brand photography across heroes, products, lookbook". Print a short summary.