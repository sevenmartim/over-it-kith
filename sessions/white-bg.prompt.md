Owner rule from Martim: "Os produtos têm de ficar sempre com fundo branco" — product images must ALWAYS sit on a pure white (#FFFFFF) background.

Change EVERY product image container from the light grey tile (#F2F2F2 / bg-tile / #F5F5F5) to pure #FFFFFF (bg-white):
- product cards (src/components/ProductCard.tsx, src/features/carousel/EnhancedProductCard.tsx and any other card), homepage/collection carousels (ProductRail), collection grids (src/pages/Collection.tsx, AdvancedCollectionPage), search product results and suggestions (src/features/search/AdvancedSearchOverlay.tsx), Shop the Look drawer, "Shop the Story" product cards in /watch (src/features/nowness), related products / CompleteTheLook, cart drawer and checkout line-item thumbnails, account wishlist/orders/loyalty product thumbnails, mobile size sheet / sticky buy bar product thumbnails, quick view, and the PDP main gallery frames + thumbnail rail (src/features/pdp/PdpGallery.tsx), PDP zoom lightbox.
- Do NOT change non-product surfaces such as the #F2F2F2 footer, lookbook/journal/stores editorial frames, buttons or hover states, unless they are product image frames.
- If product images use mix-blend-mode (e.g. multiply) to blend into the grey tile, keep it only if it still looks right on white; otherwise leave images unblended.
- Keep existing borders/hover outlines.
Do not touch image files. Do not commit. Run npx tsc --noEmit && npm run build and print a list of the files/elements you changed.
