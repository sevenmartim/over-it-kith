import { brand, type Currency } from '../../config/brand'
import { useStore } from '../../context/StoreContext'
import KithHeader, { type KithHeaderProps } from './KithHeader'

const currencyOptions = (Object.keys(brand.currency.symbols) as Currency[]).map((code) => ({
  code,
  symbol: brand.currency.symbols[code],
}))

/**
 * KithHeader pre-wired to StoreContext: cart count, overlays (search/account/cart/menu)
 * and currency switching. Any prop passed here overrides the store wiring.
 */
export default function ConnectedKithHeader(props: Partial<KithHeaderProps>) {
  const { count, openOverlay, closeOverlay, overlay, currency, setCurrency } = useStore()
  return (
    <KithHeader
      cartCount={count}
      onOpenSearch={() => openOverlay('search')}
      onOpenAccount={() => openOverlay('account')}
      onOpenCart={() => openOverlay('cart')}
      currencies={currencyOptions}
      currency={currency}
      onCurrencyChange={(c) => (c === 'EUR' || c === 'USD') && setCurrency(c)}
      mobileMenuOpen={overlay === 'menu'}
      onMobileMenuOpenChange={(o) => (o ? openOverlay('menu') : closeOverlay())}
      manageDrawerScrollLock={false}
      {...props}
    />
  )
}
