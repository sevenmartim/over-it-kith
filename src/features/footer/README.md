# Session 15 — Footer, Institutional Pages & Localization

All code lives in `src/features/footer/`; import from the barrel `src/features/footer` (index.ts).

## Exports

| Export | Kind | Purpose |
| --- | --- | --- |
| `KithFooter` (default of `KithFooter.tsx`) | component | Multi-column footer: newsletter (validation + confirmation state), OVER IT / Help / Shop / Legal columns (accordions on mobile), stores, social icons, © line, Region / Currency switcher. |
| `InfoPage` (default of `InfoPage.tsx`) | page | Renders `about`, `faq`, `shipping-returns`, `privacy`, `terms` by slug with a Customer Service sidebar. Aliases: `shipping`, `returns` → `shipping-returns`, `privacy-policy`, `terms-of-service`, `about-us`. Other slugs from `src/data/pages.ts` (careers, contact, stores, size-guide, accessibility) render in the same layout; unknown slugs → `NotFound`. |
| `FaqAccordion` | component | Accessible +/− accordion (`items` or grouped `groups`, `multiple`, `defaultOpen`). |
| `CurrencySwitcher` | component | EUR € / USD $ / GBP £ dropdown; controlled (`value`/`onChange`) or self-managed. |
| `Newsletter` | component | Stand-alone sign-up block (`title`, `copy`, `onSubscribe`). |
| `useCurrency()` | hook | `{ currency, setCurrency, format, symbol }` — persisted in localStorage key `overit.currency.footer.v1`, synced across all hook instances (custom event) and tabs (`storage` event). |
| `formatMoney(eur, currency)`, `currencyConfig`, `CURRENCIES` | utils | EUR-base conversion (USD 1.08, GBP 0.85) + Intl formatting. |
| `infoContent`, `faqGroups`, `INFO_NAV`, `resolveInfoSlug` | data | Page content. |

### Props

```ts
KithFooterProps   { columns?: FooterColumn[]; currency?: FooterCurrency; onCurrencyChange?: (c) => void;
                    onSubscribe?: (email) => void; pagesBase?: string /* '/pages' */; className?: string }
InfoPageProps     { slug?: string /* else useParams().slug */; currency?: FooterCurrency; pagesBase?: string; setTitle?: boolean }
FaqAccordionProps { items?: FaqItem[]; groups?: FaqGroup[]; multiple?: boolean; defaultOpen?: string[] }
```

## Wiring (Session 20)

1. `src/App.tsx`: replace `import Footer from './components/Footer'` with
   `import { KithFooter } from './features/footer'` and render `<KithFooter />` in `Layout`.
2. Route `pages/:slug` → `<InfoPage />` (replaces `pages/InfoPage`); it reads `:slug` itself.
   The footer links to `/pages/shipping-returns`; the old `/pages/shipping` and `/pages/returns` still resolve.
3. Currency: `StoreContext` only knows `EUR | USD`. Options:
   - Simplest: leave the store as it is. The footer and InfoPage price tables use `useCurrency()`, which adds GBP,
     but product prices (`useStore().formatPrice`) will not follow a GBP selection.
   - Full GBP site-wide (recommended): add `GBP` (rate 0.85, `£`, `en-GB`) to `brand.currency`, widen `Currency`
     to include `'GBP'`, and fix the `CURRENCY_KEY` validation in StoreContext. Then make the footer controlled:
     `<KithFooter currency={currency} onCurrencyChange={setCurrency} />` and `<InfoPage currency={currency} />`
     with `currency`/`setCurrency` from `useStore()`.
4. Images used (all existing JPEGs): `/images/hero/lookbook.jpg`, `/images/hero/lookbook-mobile.jpg`, `/images/editorial/ed-05.jpg`.
