You are Session 06 of a multi-session build of an OVER IT storefront that replicates the look and structure of kith.com. This is an isolated git worktree on branch session-06, based on Session 01's foundation (React + Vite + TypeScript + Tailwind v4 + react-router-dom). Other sessions (02-19) are running IN PARALLEL in other worktrees, each owning different files. A later Session 20 will integrate every feature module into src/App.tsx, routes, header and footer.

YOUR TASK:
Expanded catalog (60+ luxury streetwear products across outerwear, knitwear, shirting, hoodies, pants, footwear, accessories) + verified high-res photography (zero broken images). Download verified images (HTTP 200, real images) into public/images/catalog/ and export src/features/catalog/catalog.ts with 60+ products (typed, compatible shape with existing Product type in src/data/products.ts where possible), plus a script scripts/verify-catalog-images.mjs checking every referenced file exists and is a valid image. Do not overwrite existing images.

STRICT FILE OWNERSHIP RULES (to guarantee conflict-free merges):
- Write ONLY inside: src/features/catalog/*. You may additionally add NEW files under public/images/<your-feature>/ or scripts/ that are uniquely named for session 06.
- Do NOT modify any existing file: not src/App.tsx, package.json, package-lock.json, vite.config.ts, tsconfig.json, src/index.css, src/main.tsx, existing components, pages, data, context or config. Read them freely to match types, conventions and styling.
- Build self-contained, exported components (default export for the main component) with clear TypeScript props so Session 20 can drop them in. If your component needs data, import existing data modules read-only (src/data/products.ts, src/data/collections.ts, src/config/brand.ts, src/context/StoreContext.tsx) — never edit them.
- Add a short src/features/catalog/*/README.md (or docs note) describing the exported components, their props, and how Session 20 should wire them in (routes, replacements).
- Do not add npm dependencies. Do not start long-running servers. Do not commit node_modules (it is a symlink).
- Design: Kith aesthetic — white background, #F5F5F5 tiles, black ink, #666 muted, #E5E5E5 hairlines, uppercase micro-tracking labels (use the existing .micro utility), sharp corners. Brand OVER IT. Responsive at 1440 and 390. Every image must be a real existing file (verify with 'file' / HTTP status) — zero broken images.
- If your feature is a page, you cannot add routes; just export the page component.

FINISH:
1. Run: npx tsc --noEmit && npm run build  — fix all errors (including in your new files).
2. git add your new files only and commit: git commit -m "session-06: <short title>"
3. Print a short summary listing exported components and integration notes.
