import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { brand } from '../config/brand'
import { useStore } from '../context/StoreContext'
import { collections } from '../data/collections'
import { categoryLabels, products } from '../data/products'
import { CloseIcon, SearchIcon } from './Icons'
import Price from './Price'

function score(haystack: string, terms: string[]) {
  return terms.every((t) => haystack.includes(t))
}

export default function SearchOverlay() {
  const { overlay, closeOverlay } = useStore()
  const [q, setQ] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const open = overlay === 'search'

  useEffect(() => {
    if (open) {
      setQ('')
      window.setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [open])

  const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const results = useMemo(() => {
    if (!terms.length) return { products: [], collections: [] }
    return {
      products: products
        .filter((p) => score(`${p.title} ${p.color.name} ${categoryLabels[p.category]} ${p.gender} ${p.tags.join(' ')} ${p.subcategory ?? ''}`.toLowerCase(), terms))
        .slice(0, 8),
      collections: collections.filter((c) => score(c.title.toLowerCase(), terms)).slice(0, 5),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])

  if (!open) return null

  const suggested = products.filter((p) => p.tags.includes('best-seller')).slice(0, 4)

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={closeOverlay} />
      <div className="relative bg-white animate-slide-down max-h-[100svh] overflow-y-auto">
        <form
          className="mx-auto max-w-[1440px] px-4 md:px-10 h-20 flex items-center gap-4 border-b border-hair"
          onSubmit={(e) => {
            e.preventDefault()
            if (results.products[0]) {
              navigate(`/products/${results.products[0].slug}`)
              closeOverlay()
            }
          }}
          role="search"
        >
          <SearchIcon className="shrink-0" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search OVER IT"
            aria-label="Search products and collections"
            className="flex-1 h-full text-[16px] md:text-[18px] outline-none placeholder:text-neutral-400 bg-transparent"
          />
          {q ? (
            <button type="button" onClick={() => setQ('')} className="micro text-muted hover:text-black">
              Clear
            </button>
          ) : null}
          <button type="button" onClick={closeOverlay} aria-label="Close search" className="p-2 -mr-2 hover:opacity-60">
            <CloseIcon />
          </button>
        </form>

        <div className="mx-auto max-w-[1440px] px-4 md:px-10 py-8 md:py-10">
          {!terms.length ? (
            <div className="grid md:grid-cols-[240px_1fr] gap-10">
              <div>
                <p className="micro text-muted mb-4">Popular Searches</p>
                <ul className="space-y-2.5">
                  {brand.popularSearches.map((s) => (
                    <li key={s}>
                      <button onClick={() => setQ(s)} className="text-[14px] link-underline">{s}</button>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="micro text-muted mb-4">Trending Now</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {suggested.map((p) => (
                    <Link key={p.id} to={`/products/${p.slug}`} onClick={closeOverlay} className="group">
                      <div className="aspect-[4/5] bg-tile overflow-hidden">
                        <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <p className="text-[12px] font-medium mt-2">{p.title}</p>
                      <Price eur={p.price} className="text-[12px] text-muted" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ) : results.products.length === 0 && results.collections.length === 0 ? (
            <div className="py-10 text-center">
              <p className="micro">No results for “{q}”</p>
              <p className="text-[13px] text-muted mt-2">Check the spelling or try a broader term.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-[240px_1fr] gap-10">
              <div>
                <p className="micro text-muted mb-4">Collections</p>
                {results.collections.length ? (
                  <ul className="space-y-2.5">
                    {results.collections.map((c) => (
                      <li key={c.slug}>
                        <Link to={`/collections/${c.slug}`} onClick={closeOverlay} className="text-[14px] link-underline">{c.title}</Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[13px] text-muted">No matching collections</p>
                )}
              </div>
              <div>
                <p className="micro text-muted mb-4">Products ({results.products.length})</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-6">
                  {results.products.map((p) => (
                    <Link key={p.id} to={`/products/${p.slug}`} onClick={closeOverlay} className="group">
                      <div className="aspect-[4/5] bg-tile overflow-hidden">
                        <img src={p.images[0]} alt={p.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      </div>
                      <p className="text-[12px] font-medium mt-2">{p.title}</p>
                      <p className="text-[11px] text-muted">{p.color.name}</p>
                      <Price eur={p.price} compareAt={p.compareAt} className="text-[12px]" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
