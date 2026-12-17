# Hero system (Session 04)

Full-bleed editorial campaign heroes in the Kith style for OVER IT. Self-contained under `src/features/hero/`.
No new dependencies. Images: existing `/images/hero/*` and `/images/editorial/*` files only.

```ts
import { EditorialHero, SplitHero, HeroCta, heroPresets, splitPresets, campaignToHero } from './features/hero'
```

## `EditorialHero` (default export of `EditorialHero.tsx`)
Full-bleed image hero with art-directed mobile image, scrim and text block.

| prop | type | default | notes |
|---|---|---|---|
| `image` | `string` | required | landscape desktop image |
| `mobileImage` | `string?` | `image` | portrait image served below 768px (`<picture>`, one download) |
| `title` | `string` | required | also used as alt/aria-label |
| `eyebrow`, `description` | `string?` | | eyebrow uses `.micro` |
| `ctas` | `HeroCtaItem[]?` | | `{ label, to, style?: 'solid' \| 'outline' \| 'underline' }`. First defaults to solid, the rest to outline. External URLs render `<a target=_blank>` |
| `href` | `string?` | | makes the whole hero clickable (overlay link). CTAs stay independently clickable |
| `variant` | `'centered' \| 'bottom-left' \| 'bottom-center' \| 'bottom-right' \| 'middle-left' \| 'middle-right' \| 'top-left' \| 'top-center'` | `bottom-left` | desktop text position |
| `mobileVariant` | same | `bottom-left` (`centered` if variant is centered) | mobile text position |
| `tone` | `'light' \| 'dark'` | `light` | light = white ink over dark imagery |
| `scrim` | `'auto' \| 'none' \| 'soft' \| 'medium' \| 'strong'` | `auto` | gradient follows the text position |
| `height` | `'screen' \| 'tall' \| 'medium' \| 'short'` | `screen` | |
| `titleSize` | `'xl' \| 'lg' \| 'md' \| 'sm'` | `lg` | |
| `uppercaseTitle` | `boolean` | `false` | |
| `headingLevel` | `'h1' \| 'h2' \| 'h3'` | `h2` | use `h1` for the first hero on a page |
| `priority` | `boolean` | `false` | eager load + `fetchPriority="high"` for above-the-fold |
| `focalPoint`, `mobileFocalPoint` | `string?` | `50% 50%` | CSS object-position for each breakpoint |
| `caption` | `string?` | | small corner caption (desktop only) |
| `children`, `className`, `id` | | | |

## `SplitHero`
50/50 two-panel banner. Stacks on mobile by default.

- `panels: [SplitHeroPanel, SplitHeroPanel]`. Each panel takes the same content fields as EditorialHero, plus `variant` (`centered`, `bottom-left`, `bottom-center`, `top-left` or `top-center`), `tone` and `scrim`.
- `aspect?: 'portrait' | 'square' | 'tall'` (default `portrait`, 4:5). On mobile panels are always 4:5.
- `gutter?: boolean`: thin white gap between panels.
- `mobileSideBySide?: boolean`: compact 2-up on mobile. Descriptions are hidden and CTAs become underline links.
- `heading?`, `headingLevel?`, `priority?`, `className?`, `id?`

## `HeroCta` / `HeroCtaGroup`
`<HeroCta cta={{ label, to, style }} tone="light|dark" size="md|sm" />`: a sharp-cornered, `.micro`-labelled button or underline link.
`HeroCtaGroup` renders a row of CTAs.

## Data helpers
- `campaignToHero(campaign)` maps a `brand.ts` `Campaign` to `EditorialHeroProps` (`align: 'center'` becomes `variant: 'centered'`).
- `heroPresets.{winter, atelierCentered, technicalBottomCenter, womensMiddleLeft}` and `splitPresets.{mensWomens, lookbookNew}`
- `HeroShowcase`: a QA page that renders every layout (optional dev route).

## Wiring (Session 20)
1. **Home** (`src/pages/Home.tsx`): replace `<CampaignHero campaign={x} />` with
   `<EditorialHero {...campaignToHero(x)} priority headingLevel="h1" titleSize="xl" />` for the first hero, and
   `<EditorialHero {...campaignToHero(x)} variant="centered" uppercaseTitle height="tall" />` for later ones.
   Add `<SplitHero panels={splitPresets.mensWomens} />` between campaigns.
2. **Collection pages with a `heroImage`**: `<EditorialHero image={c.heroImage} title={c.title} description={c.description} height="short" />`.
3. Optional: mount `HeroShowcase` on a route such as `/pages/hero-system`.
4. `src/components/CampaignHero.tsx` can be retired once Home is migrated.
