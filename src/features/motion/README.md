# Motion module (Session 16)

Micro-interactions, page transitions, scroll reveals, loading skeletons, discreet toasts and
`prefers-reduced-motion` support. No dependencies. Import everything from the barrel —
**importing `src/features/motion` also loads `motion.css`** (once is enough, e.g. in App.tsx).

```ts
import { PageTransition, ToastProvider, StoreToastBridge, Reveal, RevealGroup,
         ProductGridSkeleton, useToast } from './features/motion'
```

## Exports

| Export | Props | Notes |
|---|---|---|
| `Reveal` (default of Reveal.tsx) | `variant?: 'fade-up'\|'fade-down'\|'fade-left'\|'fade-right'\|'fade'\|'scale'`, `delay?` ms, `distance?` px (24), `threshold?` (0.15), `rootMargin?`, `once?` (true), `as?`, `className?`, `style?`, `onReveal?` | IntersectionObserver scroll-in. Renders instantly under reduced motion. |
| `RevealGroup` | Reveal props + `stagger?` (80ms), `baseDelay?`, `maxSteps?` (8), `itemClassName?` | Wraps each child in a Reveal with staggered delay. Put grid classes on `className`. |
| `PageTransition` | `variant?: 'fade-up'\|'fade'`, `duration?` (420), `progressBar?` (true), `transitionKey?` (defaults to pathname), `className?` | Re-keys on pathname → fresh mount + fade-in + 2px black top hairline. No animation on first paint. |
| `Skeleton` | `className?`, `width?`, `height?`, `tone?: 'tile'\|'hair'` | #F5F5F5 shimmer block, sharp corners. |
| `SkeletonText` | `lines?`, `lastLineWidth?`, `className?` | |
| `ProductCardSkeleton` | `className?` | Matches `components/ProductCard` (4:5 tile + 3 text lines). |
| `ProductGridSkeleton` | `count?` (8), `className?` (collection grid classes), `label?` | `role="status"`, `aria-busy`. |
| `ProductDetailSkeleton` | — | PDP gallery + info placeholder. |
| `FadeImage` | all `<img>` props + `wrapperClassName` | Shimmer until loaded, then fades in; never stuck on error. |
| `ToastProvider` (default of Toast.tsx) | `max?` (3), `position?: 'bottom-right'\|'top-right'\|'bottom-center'` | Mobile: full-width bottom. Pauses on hover/focus, Esc dismisses newest, polite live region (errors use `role="alert"`). |
| `useToast()` | → `{ toast(opts\|string), success(title, opts?), error(title, opts?), dismiss(id), clear() }` | `opts`: `title, message?, tone?, image?, imageAlt?, action?: {label, to?, onClick?}, duration?` (4000, `0` = sticky), `id?` (replace instead of stack). Outside a provider it is a safe no-op. |
| `StoreToastBridge` | `wishlist?` (true), `cart?` (false) | Renders nothing; watches StoreContext and toasts wishlist add/remove (and bag adds if `cart`). No edits to existing components needed. |
| `useReducedMotion()`, `prefersReducedMotion()`, `setReducedMotionOverride(on)` | | OS setting **or** `html.oi-reduce-motion` class. |
| `MotionShowcase` | — | QA page demonstrating everything (needs ToastProvider + StoreProvider). |

### CSS utility classes (motion.css)
`oi-press` (button press scale), `oi-zoom` (image hover zoom wrapper), `oi-nudge` (arrow nudges on link hover),
`oi-underline` (hairline sweep), `oi-bump` (badge pop — re-key element on count change), `oi-spinner`.

### Reduced motion
`@media (prefers-reduced-motion: reduce)` and `html.oi-reduce-motion` disable all module animations
and additionally clamp **all** site animations/transitions (drawers, marquee, hover zooms) to ~0ms
as a global safety net. Reveals render visible, shimmer stops, route bar hidden.

## Session 20 wiring

In `src/App.tsx`:

```tsx
import { PageTransition, ToastProvider, StoreToastBridge } from './features/motion'

// Layout:
<main id="main" className={...}>
  <PageTransition><Outlet /></PageTransition>
</main>
...
<StoreToastBridge />            // after <Checkout />, inside Layout

// App (or main.tsx, inside <StoreProvider> and <BrowserRouter>):
<ToastProvider><Routes>…</Routes></ToastProvider>
```

Optional:
- Route `pages/motion` (or `/motion`) → `<MotionShowcase />` for QA.
- Wrap home sections / collection grids in `<Reveal>` / `<RevealGroup>` (collection grid: move the grid
  classes from the `<div>` to `RevealGroup className`).
- Use `<ProductGridSkeleton />` / `<ProductDetailSkeleton />` as `Suspense` fallbacks for lazy routes.
- Header bag count: `<span key={count} className="oi-bump">{count}</span>`.
- Forms (newsletter, account): `useToast().success('Subscribed')` / `.error(...)`.

Z-index: toasts 110, route bar 120 (above header/drawers, below skip link 100 is fine since they don't overlap).
