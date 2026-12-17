import EditorialHero from './EditorialHero'
import SplitHero from './SplitHero'
import { heroPresets, splitPresets } from './heroPresets'

/**
 * Demo / QA page showing every hero layout. Not required for production —
 * Session 20 may mount it on a dev-only route (e.g. /pages/hero-system) or ignore it.
 */
export default function HeroShowcase() {
  return (
    <main className="bg-white">
      <EditorialHero {...heroPresets.winter} />
      <SplitHero panels={splitPresets.mensWomens} heading="Shop by Department" />
      <EditorialHero {...heroPresets.atelierCentered} />
      <SplitHero panels={splitPresets.lookbookNew} gutter aspect="square" mobileSideBySide />
      <EditorialHero {...heroPresets.technicalBottomCenter} />
      <EditorialHero {...heroPresets.womensMiddleLeft} />
    </main>
  )
}
