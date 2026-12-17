# OVER IT — Storefront

An original streetwear storefront for the OVER IT brand in a clean editorial e-commerce style. Built with React, Vite, TypeScript, Tailwind CSS v4 and React Router.

```bash
npm install
npm run dev            # local dev
npm run build          # typecheck + production build
npm run preview        # serve dist/
npm run images:verify  # check every referenced image exists and is valid
npm run images:fetch   # (re)download photography from Unsplash into public/images
```

- `src/config/brand.ts`: brand name, box logo text, announcement copy, campaigns, nav/mega menus, footer, stores, currency rates and free-shipping threshold.
- `src/data/products.ts`: 57-product catalog. `src/data/collections.ts`: collections and lookbook.
- Cart, currency and wishlist are persisted in localStorage through `StoreContext`.

Photography: Unsplash (https://unsplash.com/license).
