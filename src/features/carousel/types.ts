import type { Product } from '../../data/products'

/**
 * Add-to-cart callback. May return a Promise — the card shows an "Adding…"
 * state until it settles, then "Added". Throwing / rejecting shows an error state.
 */
export type AddToCartHandler = (product: Product, size: string) => void | Promise<void>

export type QuickAddStatus = 'idle' | 'adding' | 'added' | 'error'
