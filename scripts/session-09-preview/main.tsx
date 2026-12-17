// Session 09 preview harness: seeds a cart and opens the drawer / checkout from ?view=cart|checkout.
import { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './harness.css'
import { StoreProvider, useStore } from '../../src/context/StoreContext'
import { CheckoutFlow, EnhancedCartDrawer } from '../../src/features/checkout'

const params = new URLSearchParams(location.search)
if (params.has('seed')) {
  localStorage.setItem('overit.cart.v1', JSON.stringify([
    { key: 'p001:M', productId: 'p001', size: 'M', qty: 1 },
    { key: 'p042:OS', productId: 'p042', size: 'OS', qty: 1 },
  ]))
  localStorage.setItem('overit.checkout-extras.v1', JSON.stringify({ promoCode: params.get('promo'), note: params.get('note') ?? '' }))
}

function Harness() {
  const { openOverlay } = useStore()
  useEffect(() => {
    const v = params.get('view')
    if (v === 'cart' || v === 'checkout') openOverlay(v)
  }, [openOverlay])
  return (
    <div className="p-10 space-x-4">
      <button className="btn-black" onClick={() => openOverlay('cart')}>Open bag</button>
      <button className="btn-outline" onClick={() => openOverlay('checkout')}>Open checkout</button>
      <EnhancedCartDrawer />
      <CheckoutFlow />
    </div>
  )
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StoreProvider>
      <Harness />
    </StoreProvider>
  </BrowserRouter>,
)
