import type { MouseEvent } from 'react'
import { HeartIcon } from '../../components/Icons'
import { products } from '../../data/products'
import { useWishlist } from './wishlist'

export interface WishlistButtonProps {
  productId: string
  /**
   * - `icon`    bare heart (product page title row)
   * - `overlay` bare 32px hit-area heart for the corner of a product tile (no box)
   * - `full`    full-width outline button with label (PDP under Add to Bag)
   */
  variant?: 'icon' | 'overlay' | 'full'
  className?: string
  /** Called after toggling with the new saved state. */
  onToggle?: (saved: boolean) => void
}

export default function WishlistButton({ productId, variant = 'icon', className = '', onToggle }: WishlistButtonProps) {
  const { has, toggle } = useWishlist()
  const saved = has(productId)
  const title = products.find((p) => p.id === productId)?.title ?? 'item'
  const label = saved ? `Remove ${title} from wishlist` : `Save ${title} to wishlist`

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    // Tiles wrap images in <Link>; never navigate when toggling.
    e.preventDefault()
    e.stopPropagation()
    onToggle?.(toggle(productId))
  }

  if (variant === 'full') {
    return (
      <button type="button" onClick={onClick} aria-pressed={saved} aria-label={label} className={`btn-outline w-full gap-2.5 ${className}`}>
        <HeartIcon filled={saved} width={16} height={16} />
        <span>{saved ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
      </button>
    )
  }

  if (variant === 'overlay') {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={saved}
        aria-label={label}
        className={`h-8 w-8 flex items-center justify-center text-[#333] hover:opacity-70 transition-opacity ${className}`}
      >
        <HeartIcon filled={saved} width={16} height={16} />
      </button>
    )
  }

  return (
    <button type="button" onClick={onClick} aria-pressed={saved} aria-label={label} className={`p-1 hover:opacity-60 ${className}`}>
      <HeartIcon filled={saved} />
    </button>
  )
}
