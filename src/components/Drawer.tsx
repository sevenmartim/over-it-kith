import { useId, type ReactNode } from 'react'
import useFocusTrap from '../features/a11y/useFocusTrap'
import { CloseIcon } from './Icons'

interface Props {
  open: boolean
  onClose: () => void
  side?: 'left' | 'right'
  title?: ReactNode
  label: string
  children: ReactNode
  footer?: ReactNode
  widthClass?: string
}

/**
 * Slide-over panel with scrim. Scroll lock for store overlays is handled by StoreContext;
 * Session 20 adds the a11y module's focus trap (Tab wrap, Escape, focus restore to the opener).
 */
export default function Drawer({ open, onClose, side = 'right', title, label, children, footer, widthClass = 'w-full sm:w-[440px]' }: Props) {
  const panelRef = useFocusTrap<HTMLDivElement>(open, { onEscape: onClose })
  const titleId = useId()
  if (!open) return null
  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label={title ? undefined : label} aria-labelledby={title ? titleId : undefined}>
      <div className="absolute inset-0 bg-black/40 animate-fade-in" onClick={onClose} />
      <div
        ref={panelRef}
        tabIndex={-1}
        className={`absolute top-0 bottom-0 ${side === 'right' ? 'right-0 animate-slide-in-right' : 'left-0 animate-slide-in-left'} ${widthClass} max-w-full bg-white flex flex-col outline-none`}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-hair shrink-0">
          <div className="micro" id={titleId}>{title}</div>
          <button onClick={onClose} aria-label={`Close ${label}`} className="p-2 -mr-2 hover:opacity-60">
            <CloseIcon />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer ? <div className="shrink-0 border-t border-hair">{footer}</div> : null}
      </div>
    </div>
  )
}
