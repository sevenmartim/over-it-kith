You are Session 15 of a multi-session build of an OVER IT storefront that replicates the look and structure of kith.com. This is an isolated git worktree on branch session-15, based on Session 01's foundation (React + Vite + TypeScript + Tailwind v4 + react-router-dom). Other sessions (02-19) are running IN PARALLEL in other worktrees, each owning different files. A later Session 20 will integrate every feature module into src/App.tsx, routes, header and footer.

YOUR TASK:
Complete Footer, Institutional Pages & Localization: FAQ accordion, Shipping & Returns, Privacy, Terms, About OVER IT, and EUR/USD/GBP currency support. Export KithFooter (multi-column, newsletter with confirmation, currency switcher supporting EUR €/USD $/GBP £ via its own localStorage-backed useCurrency hook or props), InfoPage (renders faq/shipping-returns/privacy/terms/about by slug), FaqAccordion.

STRICT FILE OWNERSHIP RULES (to guarantee conflict-free merges):
- Write ONLY inside: src/features/footer/*. You may additionally add NEW files under public/images/<your-feature>/ or scripts/ that are uniquely named for session 15.
- Do NOT modify any existing file: not src/App.tsx, package.json, package-lock.json, vite.config.ts, tsconfig.json, src/index.css, src/main.tsx, existing components, pages, data, context or config. Read them freely to match types, conventions and styling.
- Build self-contained, exported components (default export for the main component) with clear TypeScript props so Session 20 can drop them in. If your component needs data, import existing data modules read-only (src/data/products.ts, src/data/collections.ts, src/config/brand.ts, src/context/StoreContext.tsx) — never edit them.
- Add a short src/features/footer/*/README.md (or docs note) describing the exported components, their props, and how Session 20 should wire them in (routes, replacements).
- Do not add npm dependencies. Do not start long-running servers. Do not commit node_modules (it is a symlink).
- Design: Kith aesthetic — white background, #F5F5F5 tiles, black ink, #666 muted, #E5E5E5 hairlines, uppercase micro-tracking labels (use the existing .micro utility), sharp corners. Brand OVER IT. Responsive at 1440 and 390. Every image must be a real existing file (verify with 'file' / HTTP status) — zero broken images.
- If your feature is a page, you cannot add routes; just export the page component.

FINISH:
1. Run: npx tsc --noEmit && npm run build  — fix all errors (including in your new files).
2. git add your new files only and commit: git commit -m "session-15: <short title>"
3. Print a short summary listing exported components and integration notes.
