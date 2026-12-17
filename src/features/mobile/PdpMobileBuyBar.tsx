import { useParams } from 'react-router-dom'
import { productBySlug } from '../../data/products'
import StickyMobileBuyBar, { type StickyMobileBuyBarProps } from './StickyMobileBuyBar'

/**
 * Zero-touch drop-in for the existing PDP: reads `:slug` from the route and renders the
 * sticky bar. By default it watches the first full-width black button inside <main>
 * (the current Product page's Add to Cart). Prefer adding `data-pdp-atc` to that button
 * and passing `watchSelector="[data-pdp-atc]"`.
 */
export default function PdpMobileBuyBar(props: Omit<StickyMobileBuyBarProps, 'product'>) {
  const { slug = '' } = useParams()
  const product = productBySlug(slug)
  if (!product) return null
  return <StickyMobileBuyBar key={product.id} product={product} watchSelector="[data-pdp-atc], main button.btn-black.w-full" {...props} />
}
