/**
 * Global a11y CSS that cannot live in src/index.css (owned by Session 01):
 *  - a consistent 2px black :focus-visible ring (white halo so it shows on black buttons / dark imagery)
 *  - honours prefers-reduced-motion (disables marquee, slide and fade animations)
 *  - keeps the ring off for mouse clicks (only :focus-visible)
 * Render once, e.g. at the top of <Layout/>.
 */
const CSS = `
:where(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid #000;
  outline-offset: 2px;
  box-shadow: 0 0 0 4px #fff;
}
.btn-black:focus-visible, .bg-black:focus-visible { outline: none; box-shadow: 0 0 0 2px #fff, 0 0 0 4px #000; }
main:focus, main:focus-visible, [tabindex="-1"]:focus:not(:focus-visible) { outline: none; box-shadow: none; }
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
`

export default function A11yGlobalStyles() {
  return <style data-a11y-global="">{CSS}</style>
}
