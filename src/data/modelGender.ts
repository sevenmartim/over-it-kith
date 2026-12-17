import type { Product } from './products'
import { assetUrl } from '../utils/assetUrl'

/*
 * Model gender per product image — hand-audited, image by image (owner request: no women on the
 * Mens page, no men on the Womens page). Keys are UN-prefixed public paths. Any image NOT listed is
 * neutral (packshots, flatlays, books, home objects, shoes-only) and shows on both views.
 *
 * Only `import type` from './products' (erased at compile time) — no runtime circular import.
 */
export const modelGenderByImage: Record<string, 'm' | 'w'> = {
  '/images/pilot/01_casaco-shearling-castanho/b_modelo.jpg': 'm',
  '/images/pilot/01_casaco-shearling-castanho/c_modelo.jpg': 'w',
  '/images/pilot/02_casaco-ganga/b_modelo.jpg': 'm',
  '/images/pilot/02_casaco-ganga/c_modelo.jpg': 'm',
  '/images/pilot/03_blusao-preto/b_modelo.jpg': 'm',
  '/images/pilot/03_blusao-preto/c_modelo.jpg': 'w',
  '/images/pilot/04_puffer-azul-marinho/b_modelo.jpg': 'm',
  '/images/pilot/04_puffer-azul-marinho/c_modelo.jpg': 'w',
  '/images/pilot/05_casaco-malha-riscas/b_modelo.jpg': 'm',
  '/images/pilot/05_casaco-malha-riscas/c_modelo.jpg': 'w',
  '/images/pilot/06_mochila-nylon-preta-a/b_modelo.jpg': 'w',
  '/images/pilot/06_mochila-nylon-preta-a/c_modelo.jpg': 'm',
  '/images/pilot/07_mochila-nylon-preta-b/b_modelo.jpg': 'w',
  '/images/pilot/07_mochila-nylon-preta-b/c_modelo.jpg': 'm',
  '/images/pilot/08_polo-malha-vermelho/b_modelo.jpg': 'w',
  '/images/pilot/08_polo-malha-vermelho/c_modelo.jpg': 'w',
  '/images/pilot/09_tshirt-branca/b_modelo.jpg': 'w',
  '/images/pilot/09_tshirt-branca/c_modelo.jpg': 'w',
  '/images/pilot/10_casaco-camel-gola-shearling/b_modelo.jpg': 'w',
  '/images/pilot/10_casaco-camel-gola-shearling/c_modelo.jpg': 'm',
  '/images/pilot/11_sobrecamisa-camurca/b_modelo.jpg': 'm',
  '/images/pilot/11_sobrecamisa-camurca/c_modelo.jpg': 'm',
  '/images/pilot/12_tshirt-creme/b_modelo.jpg': 'm',
  '/images/pilot/12_tshirt-creme/c_modelo.jpg': 'w',
  '/images/pilot/13_anorak-bege-capuz/b_modelo.jpg': 'm',
  '/images/pilot/13_anorak-bege-capuz/c_modelo.jpg': 'w',
  '/images/pilot/14_casaco-malha-preto/b_modelo.jpg': 'w',
  '/images/pilot/14_casaco-malha-preto/c_modelo.jpg': 'm',
  '/images/pilot/15_casaco-malha-creme/b_modelo.jpg': 'm',
  '/images/pilot/15_casaco-malha-creme/c_modelo.jpg': 'w',
  '/images/pilot/16_camisa-azul/b_modelo.jpg': 'm',
  '/images/pilot/16_camisa-azul/c_modelo.jpg': 'w',
  '/images/pilot/19_blue-cotton-overshirt-with-patch/b_modelo.jpg': 'm',
  '/images/pilot/19_blue-cotton-overshirt-with-patch/c_modelo.jpg': 'm',
  '/images/pilot/20_beige-wool-sweater-with-goat-embroidery/b_modelo.jpg': 'm',
  '/images/pilot/20_beige-wool-sweater-with-goat-embroidery/c_modelo.jpg': 'm',
  '/images/pilot/21_multicolor-jacquard-sweater-with-goat-embroidery/b_modelo.jpg': 'm',
  '/images/pilot/21_multicolor-jacquard-sweater-with-goat-embroidery/c_modelo.jpg': 'm',
  '/images/pilot/23_multicolor-sailor-beanie-with-pompom/b_modelo.jpg': 'm',
  '/images/pilot/23_multicolor-sailor-beanie-with-pompom/c_modelo.jpg': 'w',
  '/images/pilot/24_white-alpaca-beanie-with-patch/b_modelo.jpg': 'm',
  '/images/pilot/24_white-alpaca-beanie-with-patch/c_modelo.jpg': 'w',
  '/images/pilot/25_blue-cotton-label-hat/b_modelo.jpg': 'm',
  '/images/pilot/25_blue-cotton-label-hat/c_modelo.jpg': 'w',
  '/images/pilot/28_white-cotton-t-shirt-with-embroidery/b_modelo.jpg': 'm',
  '/images/pilot/28_white-cotton-t-shirt-with-embroidery/c_modelo.jpg': 'w',
  '/images/pilot/30_red-cowhide-leather-pumps/b_modelo.jpg': 'w',
  '/images/pilot/30_red-cowhide-leather-pumps/c_modelo.jpg': 'w',
  '/images/pilot/32_blue-double-breasted-wool-blazer/b_modelo.jpg': 'm',
  '/images/pilot/32_blue-double-breasted-wool-blazer/c_modelo.jpg': 'm',
  '/images/pilot/33_grey-single-breasted-checkered-wool-blazer/b_modelo.jpg': 'm',
  '/images/pilot/33_grey-single-breasted-checkered-wool-blazer/c_modelo.jpg': 'w',
  '/images/pilot/34_blue-double-breasted-striped-wool-blazer/b_modelo.jpg': 'm',
  '/images/pilot/34_blue-double-breasted-striped-wool-blazer/c_modelo.jpg': 'm',
  '/images/pilot/36_white-baggy-fit-cotton-jeans/b_modelo.jpg': 'w',
  '/images/pilot/36_white-baggy-fit-cotton-jeans/c_modelo.jpg': 'm',
  '/images/pilot/37_grey-large-fit-checked-wool-trousers/b_modelo.jpg': 'm',
  '/images/pilot/37_grey-large-fit-checked-wool-trousers/c_modelo.jpg': 'w',
  '/images/pilot/38_blue-boxy-striped-cotton-shirt/b_modelo.jpg': 'm',
  '/images/pilot/38_blue-boxy-striped-cotton-shirt/c_modelo.jpg': 'm',
  '/images/pilot/39_white-cotton-shirt-with-pockets/b_modelo.jpg': 'm',
  '/images/pilot/39_white-cotton-shirt-with-pockets/c_modelo.jpg': 'm',
  '/images/pilot/41_black-lamb-leather-candy-pouch-bag/b_modelo.jpg': 'm',
  '/images/pilot/41_black-lamb-leather-candy-pouch-bag/c_modelo.jpg': 'w',
  '/images/pilot/43_green-nylon-marcel-flap-backpack/b_modelo.jpg': 'm',
  '/images/pilot/43_green-nylon-marcel-flap-backpack/c_modelo.jpg': 'w',
  '/images/pilot/43_green-nylon-marcel-flap-backpack/cores/verde-garrafa/b_modelo.jpg': 'm',
  '/images/pilot/43_green-nylon-marcel-flap-backpack/cores/verde-garrafa/c_modelo.jpg': 'w',
  '/images/pilot/44_white-cotton-straight-bermuda-shorts/b_modelo.jpg': 'm',
  '/images/pilot/44_white-cotton-straight-bermuda-shorts/c_modelo.jpg': 'm',
  '/images/pilot/45_blue-cotton-polo/b_modelo.jpg': 'm',
  '/images/pilot/45_blue-cotton-polo/c_modelo.jpg': 'm',
  '/images/pilot/47_brown-goat-leather-zipped-jacket/b_modelo.jpg': 'w',
  '/images/pilot/47_brown-goat-leather-zipped-jacket/c_modelo.jpg': 'w',
  '/images/pilot/47_brown-goat-leather-zipped-jacket/cores/caramelo/b_modelo.jpg': 'w',
  '/images/pilot/47_brown-goat-leather-zipped-jacket/cores/caramelo/c_modelo.jpg': 'w',
  '/images/pilot/49_blue-cotton-overshirt-with-patch/b_modelo.jpg': 'w',
  '/images/pilot/49_blue-cotton-overshirt-with-patch/c_modelo.jpg': 'w',
  '/images/pilot/50_beige-wool-sweater-with-goat-embroidery/b_modelo.jpg': 'w',
  '/images/pilot/50_beige-wool-sweater-with-goat-embroidery/c_modelo.jpg': 'w',
  '/images/pilot/53_multicolor-sailor-beanie-with-pompom/b_modelo.jpg': 'w',
  '/images/pilot/53_multicolor-sailor-beanie-with-pompom/c_modelo.jpg': 'm',
  '/images/pilot/57_yellow-striped-cotton-t-shirt/b_modelo.jpg': 'w',
  '/images/pilot/57_yellow-striped-cotton-t-shirt/c_modelo.jpg': 'm',
  '/images/pilot/59_white-mesh-mirage-sneakers/c_modelo.jpg': 'w',
  '/images/pilot/68_blue-boxy-striped-cotton-shirt/b_modelo.jpg': 'w',
  '/images/pilot/68_blue-boxy-striped-cotton-shirt/c_modelo.jpg': 'w',
  '/images/pilot/70_white-cotton-shirt/b_modelo.jpg': 'm',
  '/images/pilot/70_white-cotton-shirt/c_modelo.jpg': 'w',
  '/images/pilot/78_blue-cotton-polo/b_modelo.jpg': 'w',
  '/images/pilot/78_blue-cotton-polo/c_modelo.jpg': 'w',
  '/images/pilot/88_zinnia-knit-hoodie/b_modelo.jpg': 'm',
  '/images/pilot/88_zinnia-knit-hoodie/c_modelo.jpg': 'm',
  '/images/pilot/95_albion-long-sleeve-shirt/b_modelo.jpg': 'w',
  '/images/pilot/95_albion-long-sleeve-shirt/c_modelo.jpg': 'm',
  '/images/pilot/203_kiddo-full-zip-knit/b_modelo.jpg': 'w',
  '/images/pilot/203_kiddo-full-zip-knit/c_modelo.jpg': 'w',
  '/images/overit-brand/canvas-field-backpack-olive.jpg': 'm',
  '/images/overit-brand/im-over-it-tee-cream-sofa.jpg': 'm',
  '/images/overit-brand/im-over-it-tee-black-back.jpg': 'm',
  '/images/overit-brand/im-over-it-repeat-tee-concrete.jpg': 'm',
  '/images/overit-brand/eye-box-tee-cream.jpg': 'm',
  '/images/overit-brand/eye-box-tee-cream-seated.jpg': 'm',
  '/images/overit-brand/nothing-was-given-tee-studio.jpg': 'm',
  '/images/overit-brand/built-from-nothing-tee-back.jpg': 'm',
  '/images/overit-brand/built-from-nothing-tee-studio.jpg': 'm',
  '/images/overit-brand/over-it-tee-green.jpg': 'm',
  '/images/overit-brand/over-it-tee-chocolate-back.jpg': 'm',
  '/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg': 'm',
  '/images/overit-brand/im-over-it-hoodie-ecru-street.jpg': 'm',
  '/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg': 'm',
  '/images/overit-brand/hoodie-burgundy-studio.jpg': 'm',
  '/images/overit-brand/eye-knit-sweater-ecru.jpg': 'm',
  '/images/overit-brand/rugby-stripe-polo-chocolate.jpg': 'm',
  '/images/overit-brand/washed-leather-jacket-back.jpg': 'm',
  '/images/overit-brand/wide-leg-vintage-denim-back.jpg': 'm',
  '/images/overit-brand/im-over-it-repeat-tee-white.jpg': 'w',
  '/images/overit-brand/over-it-crewneck-ecru.jpg': 'w',
  '/images/overit-brand/archive/archive-01-hoodie-ash-black.jpg': 'm',
  '/images/overit-brand/archive/archive-02-hoodie-grey-white-a.jpg': 'w',
  '/images/overit-brand/archive/archive-03-hoodie-grey-white-b.jpg': 'm',
  '/images/overit-brand/archive/archive-04-hoodie-white-black.jpg': 'w',
  '/images/overit-brand/archive/archive-05-hoodie-teal-white-a.jpg': 'w',
  '/images/overit-brand/archive/archive-13-hoodie-teal-white-b.jpg': 'm',
  '/images/overit-brand/archive/archive-06-hoodie-grey-black.jpg': 'm',
  '/images/overit-brand/archive/archive-07-hoodie-red-white.jpg': 'm',
  '/images/overit-brand/archive/archive-08-hoodie-red-black-a.jpg': 'w',
  '/images/overit-brand/archive/archive-09-hoodie-red-black-b.jpg': 'm',
  '/images/overit-brand/archive/archive-10-hoodie-white-pink.jpg': 'w',
  '/images/overit-brand/archive/archive-11-hoodie-olive-white-a.jpg': 'm',
  '/images/overit-brand/archive/archive-14-hoodie-olive-white-b.jpg': 'w',
  '/images/overit-brand/archive/archive-12-hoodie-grey-pink.jpg': 'w',
  '/images/overit-brand/archive/archive-15-hoodie-black-white-a.jpg': 'm',
  '/images/overit-brand/archive/archive-16-hoodie-black-white-b.jpg': 'w',
  '/images/overit-brand/archive/archive-17-crew-white-pink.jpg': 'w',
  '/images/overit-brand/archive/archive-18-crew-grey-black.jpg': 'w',
  '/images/overit-brand/archive/archive-19-crew-navy-white.jpg': 'w',
  '/images/overit-brand/archive/archive-20-crew-royal-white.jpg': 'w',
  '/images/overit-brand/archive/archive-21-crew-grey-pink.jpg': 'w',
  '/images/overit-brand/archive/archive-22-crew-white-black.jpg': 'w',
  '/images/overit-brand/archive/archive-23-crew-green-white.jpg': 'w',
  '/images/overit-brand/archive/archive-24-crew-grey-white.jpg': 'w',
  '/images/overit-brand/archive/archive-25-crew-charcoal-pink.jpg': 'w',
  '/images/overit-brand/archive/archive-26-crew-red-white.jpg': 'w',
  '/images/overit-brand/archive/archive-27-crew-charcoal-black.jpg': 'w',
  '/images/overit-brand/archive/archive-28-crew-red-black.jpg': 'w',
}

export type GenderView = 'mens' | 'womens'

export const isGenderView = (v: unknown): v is GenderView => v === 'mens' || v === 'womens'

/** Strip the deploy base (e.g. '/over-it-kith/') so base-prefixed asset URLs match the map keys. */
function normalise(src: string): string {
  let path = src
  const base = import.meta.env.BASE_URL || '/'
  if (base !== '/' && path.startsWith(base)) path = '/' + path.slice(base.length)
  path = path.replace(/^\/over-it-kith(?=\/)/, '')
  return path.startsWith('/') ? path : '/' + path
}

export function imageGender(src: string): 'm' | 'w' | undefined {
  return modelGenderByImage[normalise(src)]
}

/** Images of a product suitable for a gendered view: Mens drops 'w' shots, Womens drops 'm' shots. */
export function imagesForView(p: Product, view?: GenderView): string[] {
  if (!view) return p.images
  const drop = view === 'mens' ? 'w' : 'm'
  return p.images.filter((src) => imageGender(src) !== drop)
}

export const fitsView = (p: Product, view: GenderView): boolean => imagesForView(p, view).length > 0

/** True when an (editorial / lookbook) image may be shown in the given view. No view → always. */
export const imageFitsView = (src: string, view?: GenderView): boolean =>
  !view || imageGender(src) !== (view === 'mens' ? 'w' : 'm')

/** Recommendation guard under a gendered view: never the opposite gender (or kids), and must have suitable images. */
export const productAllowedInView = (p: Product, view?: GenderView): boolean =>
  !view || ((p.gender === 'unisex' || p.gender === (view === 'mens' ? 'mens' : 'womens')) && fitsView(p, view))

/**
 * Real OVER IT brand campaign frames per gendered view (every entry is classified in
 * modelGenderByImage). Used whenever a gendered view needs an editorial/fallback frame so a view
 * never falls back to opposite-gender photography.
 */
export const VIEW_EDITORIAL: Record<GenderView, string[]> = {
  mens: [
    assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
    assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'),
    assetUrl('/images/overit-brand/built-from-nothing-tee-studio.jpg'),
    assetUrl('/images/overit-brand/eye-box-tee-cream-seated.jpg'),
    assetUrl('/images/overit-brand/im-over-it-repeat-tee-concrete.jpg'),
    assetUrl('/images/overit-brand/rugby-stripe-polo-chocolate.jpg'),
  ],
  womens: [
    assetUrl('/images/overit-brand/over-it-crewneck-ecru.jpg'),
    assetUrl('/images/overit-brand/im-over-it-repeat-tee-white.jpg'),
  ],
}

function hashSlug(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

/**
 * Images for a product under a view, never empty and never opposite-gender: the view-suitable
 * product shots, or (piece has only opposite-gender shots) one deterministic view editorial frame.
 * No view → the product's own images, unchanged.
 */
export function viewImagesOrFallback(p: Product, view?: GenderView): string[] {
  if (!view) return p.images
  const own = imagesForView(p, view)
  if (own.length) return own
  const pool = VIEW_EDITORIAL[view]
  return [pool[hashSlug(p.slug) % pool.length]]
}

/** First image for thumbnails (sticky bars, size sheet, look rail) — view-safe. */
export const primaryImageForView = (p: Product, view?: GenderView): string =>
  viewImagesOrFallback(p, view)[0] ?? p.images[0]
