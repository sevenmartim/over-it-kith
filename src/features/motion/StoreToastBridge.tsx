import { useEffect, useRef } from 'react'
import { useStore } from '../../context/StoreContext'
import { products } from '../../data/products'
import { useToast } from './Toast'

export interface StoreToastBridgeProps {
  /** Toast on wishlist add/remove. Default true. */
  wishlist?: boolean
  /**
   * Toast when an item is added to the bag. Default false, because the cart drawer
   * already opens on add; enable if Session 20 stops auto-opening the drawer.
   */
  cart?: boolean
}

/**
 * Renders nothing. Watches StoreContext and emits discreet toasts for wishlist / bag
 * changes so no existing component needs editing. Mount once inside both
 * <StoreProvider> and <ToastProvider>.
 */
export default function StoreToastBridge({ wishlist = true, cart = false }: StoreToastBridgeProps) {
  const { wishlist: ids, lines, count, openOverlay } = useStore()
  const { toast } = useToast()
  const prevIds = useRef<string[] | null>(null)
  const prevCount = useRef<number | null>(null)
  const prevLines = useRef(lines)

  useEffect(() => {
    const before = prevIds.current
    prevIds.current = ids
    if (!wishlist || before === null) return
    const added = ids.find((id) => !before.includes(id))
    const removed = before.find((id) => !ids.includes(id))
    const pid = added ?? removed
    const p = pid ? products.find((x) => x.id === pid) : undefined
    if (!p) return
    toast({
      id: 'oi-wishlist',
      title: added ? 'Added to wishlist' : 'Removed from wishlist',
      message: p.title,
      image: p.images[0],
      imageAlt: '',
      tone: added ? 'success' : 'default',
      duration: 3200,
    })
  }, [ids, wishlist, toast])

  useEffect(() => {
    const before = prevCount.current
    const beforeLines = prevLines.current
    prevCount.current = count
    prevLines.current = lines
    if (!cart || before === null || count <= before) return
    const changed = lines.find((l) => {
      const old = beforeLines.find((o) => o.key === l.key)
      return !old || old.qty < l.qty
    })
    if (!changed) return
    toast({
      id: 'oi-cart',
      title: 'Added to bag',
      message: `${changed.product.title} — Size ${changed.size}`,
      image: changed.product.images[0],
      tone: 'success',
      action: { label: 'View bag', onClick: () => openOverlay('cart') },
    })
  }, [count, lines, cart, toast, openOverlay])

  return null
}
