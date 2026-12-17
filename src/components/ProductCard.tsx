import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Product } from '../data/products'
import { useStore } from '../context/StoreContext'
import Price from './Price'
import { CloseIcon, PlusIcon } from './Icons'

interface Props {
  product: Product
  sizes?: 'sm' | 'lg'
  priority?: boolean
}

export default function ProductCard({ product, priority }: Props) {
  const { addToCart, openOverlay } = useStore()
  const [sizesOpen, setSizesOpen] = useState(false)

  const quickAdd = (size: string) => {
    addToCart(product, size)
    setSizesOpen(false)
    openOverlay('cart')
  }

  return (
    <div className="group relative">
      <div className="relative aspect-[4/5] bg-tile overflow-hidden">
        <Link to={`/products/${product.slug}`} aria-label={product.title} className="block h-full w-full">
          <img
            src={product.images[0]}
            alt={`${product.title} — ${product.color.name}`}
            loading={priority ? 'eager' : 'lazy'}
            className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.04] md:group-hover:opacity-0"
          />
          {product.images[1] ? (
            <img
              src={product.images[1]}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-[opacity,transform] duration-700 ease-out hidden md:block md:group-hover:opacity-100 md:group-hover:scale-[1.04]"
            />
          ) : null}
        </Link>

        {product.tags.includes('new') ? (
          <span className="absolute top-3 left-3 micro !text-[9px] bg-white px-2 py-1 pointer-events-none">New</span>
        ) : product.compareAt ? (
          <span className="absolute top-3 left-3 micro !text-[9px] bg-white text-[#B3261E] px-2 py-1 pointer-events-none">Sale</span>
        ) : null}

        {/* Desktop hover quick add */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 bg-white/95 backdrop-blur-sm">
          <p className="micro !text-[10px] text-muted text-center pt-2.5">Quick Add</p>
          <div className="flex flex-wrap justify-center px-2 pb-2.5 pt-1">
            {product.sizes.map((s) => {
              const out = product.soldOut?.includes(s)
              return (
                <button
                  key={s}
                  disabled={out}
                  onClick={() => quickAdd(s)}
                  aria-label={`Add ${product.title} size ${s} to bag`}
                  className={`micro !text-[10px] min-w-[38px] h-8 px-1.5 hover:bg-black hover:text-white transition-colors ${out ? 'text-neutral-300 line-through hover:bg-transparent hover:text-neutral-300' : ''}`}
                >
                  {s}
                </button>
              )
            })}
          </div>
        </div>

        {/* Touch: + button reveals sizes */}
        <button
          className="md:hidden absolute bottom-2 right-2 h-8 w-8 bg-white flex items-center justify-center"
          aria-label={sizesOpen ? 'Close sizes' : `Quick add ${product.title}`}
          aria-expanded={sizesOpen}
          onClick={() => setSizesOpen((o) => !o)}
        >
          {sizesOpen ? <CloseIcon width={14} height={14} /> : <PlusIcon />}
        </button>
        {sizesOpen ? (
          <div className="md:hidden absolute inset-x-0 bottom-0 bg-white animate-fade-in pr-10">
            <div className="flex flex-wrap p-1.5">
              {product.sizes.map((s) => {
                const out = product.soldOut?.includes(s)
                return (
                  <button key={s} disabled={out} onClick={() => quickAdd(s)} aria-label={`Add size ${s}`} className={`micro !text-[10px] min-w-[34px] h-8 ${out ? 'text-neutral-300 line-through' : ''}`}>
                    {s}
                  </button>
                )
              })}
            </div>
          </div>
        ) : null}
      </div>

      <Link to={`/products/${product.slug}`} className="block pt-3 pb-1">
        <h3 className="text-[12px] md:text-[13px] leading-snug font-medium">{product.title}</h3>
        <p className="text-[11px] md:text-[12px] text-muted mt-0.5">{product.color.name}</p>
        <Price eur={product.price} compareAt={product.compareAt} className="block text-[12px] md:text-[13px] mt-1" />
      </Link>
    </div>
  )
}
