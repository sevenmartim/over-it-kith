import { useState } from 'react'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/products'
import { useToast } from './Toast'
import Reveal, { RevealGroup } from './Reveal'
import { FadeImage, ProductCardSkeleton, ProductGridSkeleton } from './Skeleton'
import useReducedMotion, { setReducedMotionOverride } from './useReducedMotion'
import { assetUrl } from '../../utils/assetUrl'

/**
 * QA / style-guide page for the motion module (optional route, e.g. /pages/motion).
 * Must be rendered inside <ToastProvider> and <StoreProvider>.
 */
export default function MotionShowcase() {
  const { toast, success, error } = useToast()
  const reduced = useReducedMotion()
  const [loading, setLoading] = useState(true)
  const sample = products.slice(0, 8)
  const first = sample[0]

  return (
    <div className="px-4 md:px-10 py-10 md:py-16 max-w-[1440px] mx-auto">
      <Reveal>
        <p className="micro text-muted">OVER IT — Interface</p>
        <h1 className="text-[22px] md:text-[32px] font-normal mt-2">Motion &amp; Feedback</h1>
        <p className="text-[13px] text-muted mt-2 max-w-xl">Scroll reveals, page transitions, loading skeletons and discreet notifications. All motion is disabled when the system requests reduced motion.</p>
      </Reveal>

      <section className="mt-12 border-t border-hair pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="micro">Notifications</h2>
          <label className="micro text-muted flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={reduced} onChange={(e) => setReducedMotionOverride(e.target.checked)} className="accent-black" />
            Reduce motion {reduced ? '(on)' : '(off)'}
          </label>
        </div>
        <div className="flex flex-wrap gap-2 mt-4">
          <button className="btn-outline oi-press" onClick={() => toast({ title: 'Saved', message: 'Your preferences have been updated.' })}>Default</button>
          <button className="btn-outline oi-press" onClick={() => success('Added to bag', { message: `${first.title} — Size ${first.sizes[0]}`, image: first.images[0], action: { label: 'View bag', to: '/' } })}>Product</button>
          <button className="btn-outline oi-press" onClick={() => error('Size unavailable', { message: 'This size just sold out. Try another size.' })}>Error</button>
          <button className="btn-black oi-press" onClick={() => toast({ title: 'Code copied', message: 'OVERIT10', duration: 0 })}>Persistent</button>
        </div>
      </section>

      <section className="mt-12 border-t border-hair pt-8">
        <div className="flex items-center justify-between">
          <h2 className="micro">Loading skeletons</h2>
          <button className="micro oi-underline" onClick={() => setLoading((l) => !l)}>{loading ? 'Show loaded' : 'Show loading'}</button>
        </div>
        <div className="mt-6">
          {loading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid gap-x-3 md:gap-x-5 gap-y-8 md:gap-y-10 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {sample.slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5 mt-10">
          <ProductCardSkeleton />
          {sample.slice(4, 7).map((p) => (
            <figure key={p.id}>
              <FadeImage src={assetUrl(p.images[0])} alt={p.title} wrapperClassName="aspect-[4/5]" loading="lazy" />
              <figcaption className="micro !text-[10px] text-muted mt-2">FadeImage</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-12 border-t border-hair pt-8">
        <h2 className="micro">Scroll reveal — staggered grid</h2>
        <RevealGroup className="grid gap-x-3 md:gap-x-5 gap-y-8 md:gap-y-10 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-6">
          {sample.map((p) => <ProductCard key={p.id} product={p} />)}
        </RevealGroup>
      </section>

      <section className="mt-12 border-t border-hair pt-8 grid md:grid-cols-3 gap-6">
        {(['fade-up', 'fade-left', 'scale'] as const).map((v, i) => (
          <Reveal key={v} variant={v} delay={i * 100} className="bg-tile p-8 aspect-[4/3] flex flex-col justify-end">
            <p className="micro">{v}</p>
            <a href="#main" className="micro text-muted mt-2">Explore <span className="oi-nudge">→</span></a>
          </Reveal>
        ))}
      </section>
    </div>
  )
}
