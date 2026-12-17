Add 4 new OVER IT products to the storefront catalog.

Context: src/data/overitBrand.ts holds the real OVER IT brand line (Seed[] -> overitBrandProducts). It leads src/data/products.ts, collections use 'featured' order = catalog order, and src/pages/Home.tsx builds the first homepage carousel from overitBrandProducts (excluding home/books) sorted by createdAt desc (stable sort). Collection 'new' (New Arrivals) = tag 'new'. mens/womens = apparel with gender mens|unisex / womens|unisex. PDP color swatches link siblings with the same title via siblingForColor (src/data/products.ts), matching on color.name.

The 4 optimized images already exist in public/images/overit-brand/:
- eye-knit-cardigan-black.jpg
- eye-knit-cardigan-ecru.jpg
- striped-oxford-shirt-blue.jpg
- canvas-field-backpack-olive.jpg

Task: insert these 4 seeds at the VERY FRONT of the seeds array in src/data/overitBrand.ts, in this order, following the existing schema and copy style exactly:
1. slug 'over-it-eye-knit-cardigan-black', title 'OVER IT Eye Knit Cardigan', price 245, category 'knitwear', gender 'unisex', color: a black entry named 'Black' (add e.g. C.solidBlack = { name: 'Black', hex: '#141414' } to C if no exact 'Black' exists; do NOT reuse 'Washed Black'), colors: [Black, Ecru], sizes APPAREL, images ['/images/overit-brand/eye-knit-cardigan-black.jpg'], tags ['new','over-it-core','winter-2026'], createdAt '2026-12-18'. Heavyweight black V-neck button-front knit cardigan with cream embroidered eye emblem on the left chest and a woven eye neck label.
2. slug 'over-it-eye-knit-cardigan-ecru', title 'OVER IT Eye Knit Cardigan', price 245, category 'knitwear', gender 'unisex', color C.ecru, colors: [Black, Ecru] (same list, so swatches link the two colorways), sizes APPAREL, image eye-knit-cardigan-ecru.jpg, same tags, createdAt '2026-12-18'. Ecru/cream heavyweight V-neck button knit cardigan with rust/burgundy embroidered eye on the left chest.
3. slug 'over-it-striped-oxford-shirt-blue', title 'OVER IT Striped Oxford Shirt', price 175, category 'shirts', gender 'unisex', color: blue (C.vintageBlue is fine if its name reads well, or add { name: 'Blue Stripe', hex: '#4F74B8' }), sizes APPAREL, image striped-oxford-shirt-blue.jpg, tags ['new','over-it-core'], createdAt '2026-12-18'. Blue & white fine-striped button-down long-sleeve oxford shirt with cream/olive embroidered eye on the left chest and woven eye neck label. Crisp cotton pinstripe.
4. slug 'over-it-canvas-field-backpack-olive', title 'OVER IT Canvas Field Backpack', price 295, category 'accessories', subcategory 'bags', gender 'unisex', color C.olive, sizes OS, image canvas-field-backpack-olive.jpg, tags ['new','over-it-core'], createdAt '2026-12-18'. Two-tone olive & sand heavy canvas rucksack with brown leather trim, front flap pockets, buckle straps and a leather eye patch on the top flap.

Write short, accurate descriptions/details/fabric in the same tone as existing entries (do not invent certifications). Make sure the cardigan swatches resolve to the sibling products (check siblingForColor usage / whether the PDP renders colors from product.colors — if swatches rely on matching color names, ensure consistency).

Do not change anything else. Do not commit. Then run: npx tsc --noEmit && npm run build  — fix any errors. Finally print the 4 slugs and a short summary of what changed.
