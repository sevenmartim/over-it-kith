OVER IT storefront — two changes requested by the owner (Martim). Work in /workspace/over-it-kith. Do NOT commit, do NOT push, do NOT deploy.

Context: src/data/overitBrand.ts holds the REAL OVER IT brand line (32 products incl. 4 just added at the front: over-it-eye-knit-cardigan-black, over-it-eye-knit-cardigan-ecru, over-it-striped-oxford-shirt-blue, over-it-canvas-field-backpack-olive). Keep those 4 exactly as they are. src/data/products.ts merges overitBrandProducts with legacy baseProducts + src/features/catalog/catalog.ts, which use v1 stock photos (Unsplash etc.) from public/images/products, products/studio, catalog.

=== 1. REMOVE EVERY v1 STOCK PHOTO FROM THE WHOLE WEBSITE ===
Audit every image reference in src/ (data, features, pages, components, config, App.tsx) — catalog/products, homepage heroes/carousels, collection heroes, lookbook, journal, releases, stores/flagships, hospitality, mega-menu tiles, footer, account/loyalty, search, PDP extras, SEO/OG images, AND /watch (src/features/nowness).
The site must render ONLY Martim's real OVER IT photography:
  - public/images/overit-brand/*.jpg (43 files incl. the 4 new ones)
  - public/images/nowness/oi-*.jpg (copies of the same brand photos)
  - public/images/logo/* and favicon
No reference may remain to /images/hero/, /images/editorial/, /images/lookbook/, /images/stores/, /images/products/ (incl. products/studio), /images/catalog/.
- Store catalog: export ONLY the real OVER IT brand products from src/data/products.ts (the overitBrandProducts list). Drop the legacy stock-photo filler products (baseProducts + catalog.ts products) so none appear on homepage, collections, search, PDPs, recommendations, cart upsells, etc. Keep exported types/helpers that other modules import (categoryLabels, siblingForColor, studioImage if still imported, etc.) so the build stays green; you may leave unused legacy data files in place as long as nothing reachable references their stock images.
- Replace every other stock image with a thematically fitting real brand photo (e.g. store interiors -> ceramic-objects-interior.jpg / burgundy-stack-lamp-interior.jpg / book-coffee-table-living-room.jpg; campaign heroes -> lookbook-crew-studio-sofa-trim.jpg, im-over-it-hoodie-burgundy-back.jpg, built-from-nothing-tee-back.jpg, washed-leather-jacket-back.jpg; the 4 new product photos may be used too). Avoid obviously mismatched alt text: update alt text/captions to describe the real photo.
- Any reference to a removed product slug (lookbook looks, Shop the Look, releases product lists, /watch "Shop the Story" shopProducts in src/features/nowness/data.ts, journal links, search index, cart seeds, hardcoded links) must be remapped to a real OVER IT brand product slug (or removed) so there are no broken links, empty cards or runtime errors. Run `node scripts/verify-nowness-images.mjs` if it exists.
- Collections that become empty (e.g. kids, sneakers) must not crash; hide empty entries from nav/menus if trivial, otherwise leave a clean empty state.
- Do not delete files under public/images (leave them on disk); just make sure nothing references them.

=== 2. REPLACE "Café OVER IT" / HOSPITALITY WITH AN ART GALLERY ===
On /stores the hospitality block currently shows eyebrow "HOSPITALITY", title "Café OVER IT", copy "Coffee roasted in Porto, pastries baked each morning and soft serve all year. Find us inside 5 of our flagships.", button "EXPLORE HOSPITALITY", and a neon "CAFE" stock photo.
Replace it with:
  - Eyebrow: ART GALLERY
  - Title: OVER IT Gallery
  - Copy: "Rotating exhibitions, sculptural objects, and photography monographs curated in-house. Visit our gallery spaces in Lisbon and Porto."
  - Image: a real OVER IT interior/gallery brand photo (public/images/nowness/oi-im-over-it-black-tee-gallery.jpg, oi-eye-tee-gallery-sofa.jpg, or /images/overit-brand/ceramic-objects-interior.jpg)
  - Button: EXPLORE GALLERY -> /hospitality (keep route) 
Also convert the /hospitality page itself (HospitalityPage), store detail "View Café" blocks, store services/descriptions mentioning Café OVER IT, menu labels ("Café OVER IT" in src/config/brand.ts nav), search index entry, and the App.tsx SEO for /hospitality into the OVER IT Art Gallery concept: zero café/coffee/pastry/espresso/latte/hospitality-café copy and zero stock photos. Keep the layout structure; swap content (e.g. exhibitions/objects/monographs instead of menu items).

=== VERIFY ===
Run: npx tsc --noEmit && npm run build
Then: rg -n "images/(hero|editorial|lookbook|stores|products|catalog)/" src --glob '!*.md'   (should print nothing reachable; explain any leftovers)
and: rg -n -i "café|cafe|coffee|pastr|espresso|latte|hospitality" src --glob '!*.md' | head -40
Print a concise summary of changes, remapped slugs, and remaining issues.
