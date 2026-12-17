import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { HeaderNavItem } from './types'
import { assetUrl } from '../../utils/assetUrl'

export interface MegaMenuProps {
  /** The nav item whose panel to render. `null` renders nothing (panel closed). */
  item: HeaderNavItem | null
  /** Called when any link inside the panel is clicked (close the panel). */
  onNavigate?: () => void
  /** Keep the panel open while hovered. */
  onMouseEnter?: () => void
  onMouseLeave?: () => void
  /** DOM id — referenced by the trigger's aria-controls. */
  id?: string
  className?: string
}

/**
 * Full-width desktop mega-menu: multi-column link lists on the left,
 * editorial image tiles on the right. Positioned `absolute top-full`, so
 * render it inside a `relative` header bar.
 */
export default function MegaMenu({ item: requested, onNavigate, onMouseEnter, onMouseLeave, id, className = '' }: MegaMenuProps) {
  // Keep the last item rendered while the panel fades out.
  const [item, setItem] = useState<HeaderNavItem | null>(requested)
  if (requested && requested !== item) setItem(requested)
  const open = !!requested && (requested.columns.length > 0 || (requested.editorial?.length ?? 0) > 0)
  const tiles = item?.editorial ?? []

  return (
    <div
      id={id}
      role="region"
      aria-label={item ? `${item.label} menu` : undefined}
      aria-hidden={!open}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`absolute left-0 right-0 top-full bg-white text-black border-b border-hair shadow-[0_16px_32px_-24px_rgba(0,0,0,0.35)] origin-top transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
        open ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible pointer-events-none'
      } ${className}`}
    >
      {item ? (
        <div key={item.label} className="mx-auto max-w-[1440px] px-10 pt-9 pb-11 flex gap-12 animate-fade-in">
          {/* Link columns */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap gap-x-14 gap-y-8">
              {item.columns.map((col) => (
                <div key={col.title} className="min-w-[150px]">
                  <p className="micro text-muted mb-4">{col.title}</p>
                  <ul className="space-y-[10px]">
                    {col.links.map((l) => (
                      <li key={l.label + l.to}>
                        <Link to={l.to} onClick={onNavigate} tabIndex={open ? 0 : -1} className="text-[13px] leading-5 link-underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <Link
              to={item.to}
              onClick={onNavigate}
              tabIndex={open ? 0 : -1}
              className="micro inline-block mt-10 pb-1 border-b border-black hover:text-muted hover:border-muted transition-colors"
            >
              Shop All {item.label}
            </Link>
          </div>

          {/* Editorial tiles */}
          {tiles.length ? (
            <div className="flex gap-4 shrink-0">
              {tiles.map((t) => (
                <Link
                  key={t.image}
                  to={t.to}
                  onClick={onNavigate}
                  tabIndex={open ? 0 : -1}
                  className={`group block ${tiles.length > 2 ? 'w-[200px]' : 'w-[240px]'}`}
                >
                  <div className="aspect-[4/5] overflow-hidden bg-tile">
                    <img
                      src={assetUrl(t.image)}
                      alt={t.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <p className="micro mt-3">{t.title}</p>
                  <p className="micro text-muted mt-1 underline underline-offset-4 group-hover:text-black transition-colors">{t.cta}</p>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
