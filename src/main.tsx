import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { StoreProvider } from './context/StoreContext'
import { LiveRegionProvider } from './features/a11y'
import { ToastProvider } from './features/motion'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <LiveRegionProvider>
          <ToastProvider position="bottom-right">
            <App />
          </ToastProvider>
        </LiveRegionProvider>
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
)
