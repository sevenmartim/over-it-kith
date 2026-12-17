import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import ProductCard from '../../components/ProductCard'
import { products } from '../../data/products'
import { formatDate } from './account'
import { useWishlist } from './wishlist'
import WishlistButton from './WishlistButton'

type Sort = 'recent' | 'oldest' | 'price-asc' | 'price-desc'

export interface WishlistViewProps {
  /** Show "You may also like" suggestions when the list is empty. Default true. */
  showSuggestions?: boolean
}

export default function WishlistView({ showSuggestions = true }: WishlistViewProps) {
  const { items, clear } = useWishlist()
  const [sort, setSort] = useState<Sort>('recent')
  const [confirmClear, setConfirmClear] = useState(false)

  const sorted = useMemo(() => {
    const list = items.map((it, i) => ({ ...it, i }))
    switch (sort) {
      case 'oldest':
        return list
      case 'price-asc':
        return [...list].sort((a, b) => a.product.price - b.product.price)
      case 'price-desc':
        return [...list].sort((a, b) => b.product.price - a.product.price)
      default:
        return [...list].reverse()
    }
  }, [items, sort])

  if (!items.length) {
    const picks = products.filter((p) => p.tags.includes('best-seller')).slice(0, 4)
    return (
      <div>
        <div className="bg-tile px-6 py-16 text-center">
          <p className="micro">Your wishlist is empty</p>
          <p className="text-[13px] text-muted mt-2">Tap the heart on any product to save it here.</p>
          <Link to="/collections/new" className="btn-black mt-8">Shop New Arrivals</Link>
        </div>
        {showSuggestions ? (
          <div className="mt-12">
            <p className="micro mb-5">Best Sellers</p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-5">
              {picks.map((p) => (
                <div key={p.id} className="relative">
                  <ProductCard product={p} />
                  <WishlistButton productId={p.id} variant="overlay" className="absolute top-2 right-2 z-10" />
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    )
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <p className="text-[13px] text-muted">
          {items.length} {items.length === 1 ? 'item' : 'items'} saved
        </p>
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <span className="micro !text-[10px] text-muted">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="micro !text-[10px] bg-transparent border border-hair h-9 px-2 outline-none hover:border-black focus:border-black cursor-pointer"
            >
              <option value="recent">Recently added</option>
              <option value="oldest">Oldest first</option>
              <option value="price-asc">Price: low – high</option>
              <option value="price-desc">Price: high – low</option>
            </select>
          </label>
          {confirmClear ? (
            <span className="flex items-center gap-3">
              <button className="micro !text-[10px] underline underline-offset-4" onClick={() => { clear(); setConfirmClear(false) }}>Confirm</button>
              <button className="micro !text-[10px] text-muted" onClick={() => setConfirmClear(false)}>Cancel</button>
            </span>
          ) : (
            <button className="micro !text-[10px] text-muted underline underline-offset-4 hover:text-black" onClick={() => setConfirmClear(true)}>
              Clear all
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-5 md:gap-y-10">
        {sorted.map(({ product, addedAt }) => (
          <div key={product.id} className="relative">
            <ProductCard product={product} />
            <WishlistButton productId={product.id} variant="overlay" className="absolute top-2 right-2 z-10" />
            {addedAt ? <p className="micro !text-[9px] text-muted">Saved {formatDate(addedAt, { day: 'numeric', month: 'short' })}</p> : null}
          </div>
        ))}
      </div>
    </div>
  )
}
