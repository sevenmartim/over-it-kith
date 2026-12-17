You are in /workspace/over-it-kith-wt/nowness (branch feat/nowness-replica). DO NOT touch /workspace/over-it-kith. No new npm deps. The NOWNESS × OVER IT replica lives in src/features/nowness/ (see docs/nowness-live-visual-spec.md and reference shots screenshots/ref-nowness-*.png; our current shots screenshots/nw-*.png).

PASS 2 — REAL OVER IT BRAND IMAGERY + POLISH.
The owner (Martim) uploaded 37 REAL OVER IT brand images, already optimized (1024x1024 JPG) at public/images/nowness/oi-*.jpg. Descriptions:
oi-analogue-campaign-group.jpg — analogue fashion campaign, 3 young men lounging in a vintage room (portrait group)
oi-built-from-nothing-tee-studio.jpg — man from behind in cream "BUILT FROM NOTHING" tee in a recording studio
oi-burgundy-cap-still-life.jpg — washed burgundy cap still life on a wooden desk with a film camera
oi-burgundy-hoodie-studio.jpg — person in burgundy hoodie seated in a recording studio
oi-ceramic-lamp-sideboard.jpg — sculptural terracotta ceramic table lamp on a sideboard, warm interior
oi-ceramics-sideboard.jpg — collectible ceramics/vases on a wooden sideboard, living room
oi-chocolate-over-it-tee-loft.jpg — man from behind in chocolate "OVER IT" tee in an industrial loft
oi-coffee-table-book-living-room.jpg — open coffee-table photo book on a wooden table in a bright living room (wide composition)
oi-coffee-table-book-portrait.jpg — coffee-table book with portrait cover on a table, sofa behind
oi-coffee-table-book-sofa.jpg — green hardcover book on a coffee table, sofa & plants
oi-collectible-photo-book.jpg — dark cinematic photo book on a dark wooden table (close-up)
oi-cream-tee-recording-studio.jpg — man in cream graphic tee seated at a music studio desk
oi-denim-patch-closeup.jpg — extreme close-up of OVER IT leather patch on denim
oi-designer-lamp-reading-corner.jpg — designer lamp with linen shade and stacked books, reading corner
oi-editorial-photo-book-leather.jpg — "MENDO" photo book on a cognac leather sofa
oi-eye-crewneck-sofa.jpg — man in cream eye-logo crewneck on a leather sofa
oi-eye-tee-burgundy-print.jpg — man in cream tee with burgundy eye print, bookshelf room
oi-eye-tee-gallery-sofa.jpg — man in eye tee sitting in a gallery-like apartment
oi-hardcover-book-burgundy.jpg — minimalist white hardcover with burgundy circle on wood table
oi-im-over-it-black-tee-gallery.jpg — man in black "I'M OVER IT" tee standing in an art gallery
oi-im-over-it-hoodie-back.jpg — back of burgundy "I'M OVER IT" hoodie, studio
oi-im-over-it-tee-concrete.jpg — model in white "I'M OVER IT" eye tee against concrete
oi-im-over-it-tee-leather-sofa.jpg — man in "I'M OVER IT" tee on a cognac leather sofa
oi-im-over-it-tee-model.jpg — model in white "I'M OVER IT" tee, studio
oi-limited-edition-box-set.jpg — limited-edition "AFTER HOURS" box set with folded tee in burgundy box
oi-luxury-editorial-book-table.jpg — "MENDO" red book on a dark wood table, leather chair
oi-mushroom-lamp-olive-ceramic.jpg — mushroom lamp with olive ceramic base, moody interior
oi-new-york-book-leather-sofa.jpg — "NEW YORK" book on a leather sofa, warm library
oi-nobody-saw-the-work-tee-still.jpg — brown "NOBODY SAW THE WORK" tee flat lay on leather sofa
oi-nothing-was-given-tee-studio.jpg — man in black "NOTHING WAS GIVEN" tee in a studio with synths
oi-over-it-crewneck-sofa.jpg — model in cream "OVER IT" crewneck on a sofa
oi-over-it-hoodie-street.jpg — person from behind in cream slogan hoodie on an industrial street
oi-sculptural-lamp-bookshelf.jpg — sculptural burgundy lacquer lamp, books and bookshelf
oi-striped-rugby-field.jpg — man in brown/cream striped rugby shirt on a porch
oi-studio-portrait-green-tee.jpg — man in green OVER IT tee seated in a sunny studio
oi-vintage-leather-jacket-car.jpg — man in vintage brown leather jacket by a car, autumn
oi-wide-leg-denim-workshop.jpg — wide-leg vintage denim, man in a workshop

1. Re-wire src/features/nowness/data.ts so the NOWNESS hub is visibly powered by these real brand images: the homepage HERO film, every film thumbnail where possible (use all 37; it's fine for a few films to keep existing store photos only if you run out — prefer reusing brand images over unrelated stock like Big Ben/tram photos), series covers, playlist covers, topic headers, "More to love" items, search results, and the "Shop the Story" cards (Shop the Story should still link to real /products/:slug pages but may show the brand image of the garment worn in the film — keep the real product name/price). Rewrite film titles/deks/essays so they MATCH what each image shows (e.g. "In Residence: The Leather Sofa Sessions", "Raw Materials: Built From Nothing" in the recording studio, "Define Beauty: The Ceramicist" for the ceramics/lamps, "Photostream: Coffee Table Books", "After Hours: The Box Set", "Portrait of a Place: The Loft"), keeping NOWNESS-style series naming. The hero should use a wide-reading composition (e.g. oi-coffee-table-book-living-room.jpg or oi-analogue-campaign-group.jpg) — images are SQUARE so add per-image object-position (focal point) support in the data + components (e.g. focus: 'center 40%') so 16:9 and 3.2:1 crops look intentional (faces/logos not cut). All via the img() BASE_URL helper.
2. Visual polish vs the reference: compare screenshots/nw-home.png vs screenshots/ref-nowness-hero.png, nw-mobile.png vs ref-nowness-mobile.png, nw-film.png vs ref-nowness-film.png/ref-nowness-film-2.png, and the footer vs ref-nowness-footer.png. Fix spacing/typography discrepancies you find (masthead wordmark weight/size, section spacing, card text sizes, film player stage proportions, article column, newsletter & footer). Ensure no horizontal overflow at 390px wide (document.documentElement.scrollWidth must equal 390 on every /nowness page) and no console errors.
3. Update scripts/verify-nowness-images.mjs if needed and run it; run npx tsc --noEmit && npm run build. Then start npx vite preview --port 4317 (background), run node scripts/visual/capture-nowness-replica.mjs and also make it save screenshots/overit-nowness-desktop.png (/nowness 1440x900), screenshots/overit-nowness-film.png (/nowness/watch/<first film slug> 1440x900) and screenshots/overit-nowness-mobile.png (/nowness 390x844), and log: console errors, broken images (img.complete && naturalWidth===0) on every route, and mobile scrollWidth per route. LOOK at the screenshots and fix anything off. Kill the preview server you started when done.
4. Do not commit the big full-page QA shots: add screenshots/nw-*-full.png and screenshots/nw-*.png to .gitignore and git rm --cached them (keep ref-nowness-*.png and overit-nowness-*.png tracked).
5. git add -A && git commit -m "feat(nowness): real OVER IT brand imagery + visual polish". Print a concise summary including the QA numbers (console errors, broken images, overflow per route).