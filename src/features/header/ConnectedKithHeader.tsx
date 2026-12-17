import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { brand, type Currency } from '../../config/brand'
import { useStore } from '../../context/StoreContext'
import KithHeader, { type KithHeaderProps } from './KithHeader'

const currencyOptions = (Object.keys(brand.currency.symbols) as Currency[]).map((code) => ({
  code,
  symbol: brand.currency.symbols[code],
}))

const isCurrency = (c: string): c is Currency => c in brand.currency.symbols

/**
 * KithHeader pre-wired to StoreContext: cart count, overlays (search/cart/menu), the
 * /account page and currency switching (EUR/USD/GBP). Any prop passed here overrides the wiring.
 */
export default function ConnectedKithHeader(props: Partial<KithHeaderProps>) {
  const { count, openOverlay, closeOverlay, overlay, currency, setCurrency, formatPrice } = useStore()
  const navigate = useNavigate()
  // Announcement copy follows the active currency (base amounts are EUR).
  const announcements = useMemo(
    () =>
      brand.announcement.map((a) =>
        a.replace(/€(\d+(?:[.,]\d+)?)/g, (_, n: string) => formatPrice(Number(n.replace(',', '.')))),
      ),
    [formatPrice],
  )
  return (
    <KithHeader
      cartCount={count}
      announcements={announcements}
      onOpenSearch={() => openOverlay('search')}
      onOpenAccount={() => {
        closeOverlay()
        navigate('/account')
      }}
      onOpenCart={() => openOverlay('cart')}
      currencies={currencyOptions}
      currency={currency}
      onCurrencyChange={(c) => isCurrency(c) && setCurrency(c)}
      mobileMenuOpen={overlay === 'menu'}
      onMobileMenuOpenChange={(o) => (o ? openOverlay('menu') : closeOverlay())}
      manageDrawerScrollLock={false}
      {...props}
    />
  )
}
