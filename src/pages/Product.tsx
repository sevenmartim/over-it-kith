import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import Price from '../components/Price'
import { HeartIcon, MinusIcon, PlusIcon } from '../components/Icons'
import { brand } from '../config/brand'
import { useStore } from '../context/StoreContext'
import { categoryLabels, productBySlug, products, siblingForColor } from '../data/products'
import NotFound from './NotFound'

function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-hair">
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="w-full h-14 flex items-center justify-between micro">
        {title}
        {open ? <MinusIcon /> : <PlusIcon />}
      </button>
      {open ? <div className="pb-6 text-[13px] leading-relaxed text-neutral-700 animate-fade-in">{children}</div> : null}
    </div>
  )
}

function MobileGallery({ images, title }: { images: string[]; title: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  return (
    <div className="md:hidden relative">
      <div
        ref={ref}
        className="no-scrollbar flex overflow-x-auto snap-x snap-mandatory"
        onScroll={(e) => setIdx(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}
      >
        {images.map((src, i) => (
          <div key={src + i} className="snap-center shrink-0 w-full aspect-[4/5] bg-tile">
            <img src={src} alt={`${title} view ${i + 1}`} className="h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 inset-x-0 flex justify-center gap-2">
        {images.map((src, i) => (
          <button
            key={src + i}
            aria-label={`Show image ${i + 1}`}
            onClick={() => ref.current?.scrollTo({ left: i * ref.current.clientWidth, behavior: 'smooth' })}
            className={`h-[3px] w-6 transition-colors ${i === idx ? 'bg-black' : 'bg-black/20'}`}
          />
        ))}
      </div>
    </div>
  )
}

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = productBySlug(slug)
  const navigate = useNavigate()
  const { addToCart, openOverlay, wishlist, toggleWishlist } = useStore()
  const [size, setSize] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    setSize(product && product.sizes.length === 1 ? product.sizes[0] : null)
    setAdded(false)
  }, [product])

  if (!product) return <NotFound />

  // Gallery: product shots + an editorial image for depth
  const gallery = [...product.images]
  const editorialPool = ['/images/editorial/ed-04.jpg', '/images/editorial/ed-08.jpg', '/images/editorial/ed-09.jpg', '/images/editorial/ed-14.jpg']
  gallery.push(editorialPool[product.id.charCodeAt(3) % editorialPool.length])

  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.tags.some((t) => product.tags.includes(t))))
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4)

  const collectionSlug = product.gender === 'womens' ? 'womens' : product.gender === 'kids' ? 'kids' : 'mens'
  const saved = wishlist.includes(product.id)

  const add = () => {
    if (!size) return
    addToCart(product, size)
    setAdded(true)
    openOverlay('cart')
  }

  return (
    <div>
      <div className="md:grid md:grid-cols-[1fr_440px] lg:grid-cols-[1fr_480px] md:gap-10 lg:gap-16 mx-auto max-w-[1440px] md:px-10">
        <MobileGallery images={gallery} title={product.title} />
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-2 gap-2">
          {gallery.map((src, i) => (
            <div key={src + i} className={`bg-tile overflow-hidden aspect-[4/5] ${i === 0 ? 'lg:col-span-2' : ''}`}>
              <img src={src} alt={`${product.title} view ${i + 1}`} className="h-full w-full object-cover" loading={i < 2 ? 'eager' : 'lazy'} />
            </div>
          ))}
        </div>

        <div className="px-4 md:px-0">
          <div className="md:sticky md:top-[120px] pt-6 md:pt-2 pb-10">
            <nav aria-label="Breadcrumb" className="text-[11px] text-muted">
              <Link to="/" className="hover:text-black">Home</Link>
              <span className="mx-1.5">/</span>
              <Link to={`/collections/${collectionSlug}`} className="hover:text-black capitalize">{collectionSlug}</Link>
              <span className="mx-1.5">/</span>
              <Link to={`/collections/${product.category}`} className="hover:text-black">{categoryLabels[product.category]}</Link>
            </nav>

            <div className="flex items-start justify-between gap-4 mt-4">
              <h1 className="text-[20px] md:text-[24px] font-semibold leading-tight tracking-[-0.01em]">{product.title}</h1>
              <button onClick={() => toggleWishlist(product.id)} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={saved} className="p-1 -mr-1 hover:opacity-60">
                <HeartIcon filled={saved} />
              </button>
            </div>
            <Price eur={product.price} compareAt={product.compareAt} className="block text-[15px] mt-2" />

            <div className="mt-7">
              <p className="micro mb-3">Color: <span className="text-muted">{product.color.name}</span></p>
              <div className="flex gap-2">
                {product.colors.map((c) => {
                  const current = c.name === product.color.name
                  const sib = current ? product : siblingForColor(product, c.name)
                  return (
                    <button
                      key={c.name}
                      aria-label={`Color ${c.name}`}
                      aria-pressed={current}
                      disabled={!sib}
                      onClick={() => sib && !current && navigate(`/products/${sib.slug}`)}
                      className={`h-9 w-9 p-[3px] border ${current ? 'border-black' : 'border-transparent hover:border-neutral-400'} disabled:opacity-40`}
                    >
                      <span className="block h-full w-full border border-black/10" style={{ background: c.hex }} />
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-7">
              <div className="flex items-center justify-between mb-3">
                <p className="micro">Size{size ? <span className="text-muted">: {size}</span> : null}</p>
                <Link to="/pages/size-guide" className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black">Size Guide</Link>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-4 lg:grid-cols-6 gap-1.5" role="radiogroup" aria-label="Size">
                {product.sizes.map((s) => {
                  const out = product.soldOut?.includes(s)
                  return (
                    <button
                      key={s}
                      role="radio"
                      aria-checked={size === s}
                      disabled={out}
                      onClick={() => { setSize(s); setAdded(false) }}
                      className={`h-11 micro !text-[11px] border transition-colors ${size === s ? 'bg-black text-white border-black' : 'border-hair hover:border-black'} ${out ? 'text-neutral-300 line-through hover:border-hair' : ''}`}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
            </div>

            <button onClick={add} disabled={!size} className="btn-black w-full mt-6 !h-14">
              {!size ? 'Select a Size' : added ? 'Added — Add Another' : 'Add to Cart'}
            </button>
            <p className="text-[12px] text-muted mt-3">
              Complimentary shipping on orders over {brand.currency.symbols.EUR}{brand.freeShippingThreshold}. Free returns within 30 days.
            </p>

            <p className="text-[13px] leading-relaxed text-neutral-700 mt-8">{product.description}</p>

            <div className="mt-6 border-t border-hair">
              <Accordion title="Details & Fit" defaultOpen>
                <ul className="list-disc pl-4 space-y-1">
                  {product.details.map((d) => <li key={d}>{d}</li>)}
                  <li>Style: OI-{product.id.toUpperCase()}</li>
                </ul>
              </Accordion>
              <Accordion title="Fabric & Care">
                <p>{product.fabric}</p>
                <p className="mt-2">Made in Portugal.</p>
              </Accordion>
              <Accordion title="Shipping & Returns">
                <p>Standard shipping 3–5 business days; express 1–2 business days. Complimentary standard shipping on orders over €150.</p>
                <p className="mt-2">Unworn items may be returned within 30 days of delivery. <Link to="/pages/returns" className="underline">Read our returns policy</Link>.</p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-4 md:px-10 py-16 md:py-20 border-t border-hair mt-10" aria-label="You may also like">
        <h2 className="micro !text-[13px] font-semibold mb-7">You May Also Like</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 md:gap-x-5 gap-y-8">
          {related.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
