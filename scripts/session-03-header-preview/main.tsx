// Session 03 dev-only preview harness for the KithHeader (not part of the app build).
// Usage: npx vite --port 5303 then open /scripts/session-03-header-preview/index.html?menu=Mens&drawer=1
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '../../src/index.css'
import { StoreProvider } from '../../src/context/StoreContext'
import { ConnectedKithHeader, KithHeader, MegaMenu, defaultHeaderNav } from '../../src/features/header'

const q = new URLSearchParams(location.search)
const menu = defaultHeaderNav.find((n) => n.label === q.get('menu')) ?? null

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        {q.get('static') ? (
          <KithHeader transparent cartCount={2} mobileMenuOpen={!!q.get('drawer')} />
        ) : (
          <ConnectedKithHeader transparent />
        )}
        <div className="relative h-[100svh] bg-neutral-900">
          <img src="/images/hero/winter-2026.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        {menu ? (
          <div className="fixed top-[96px] inset-x-0 z-40"><MegaMenu item={menu} /></div>
        ) : null}
        <div className="h-[100vh]" />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
)
