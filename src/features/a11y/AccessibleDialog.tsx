import { useId, type ReactNode } from 'react'
import { CloseIcon } from '../../components/Icons'
import useFocusTrap from './useFocusTrap'

export type DialogVariant = 'drawer-right' | 'drawer-left' | 'modal' | 'fullscreen'

export interface AccessibleDialogProps {
  open: boolean
  onClose: () => void
  /** Visible title — also used as the accessible name via aria-labelledby. */
  title: ReactNode
  /** Plain-text name, used when `title` is not a string (e.g. "Shopping bag"). */
  label?: string
  /** Optional description id target, rendered under the header for screen readers. */
  description?: string
  variant?: DialogVariant
  children: ReactNode
  footer?: ReactNode
  widthClass?: string
  /** Close when clicking the scrim (default true). */
  dismissOnScrim?: boolean
  /** Lock body scroll (default false — StoreContext already locks for store overlays). */
  lockScroll?: boolean
}

const panelClass: Record<DialogVariant, string> = {
  'drawer-right': 'absolute top-0 bottom-0 right-0 animate-slide-in-right',
  'drawer-left': 'absolute top-0 bottom-0 left-0 animate-slide-in-left',
  modal: 'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 max-h-[90vh] animate-fade-in',
  fullscreen: 'absolute inset-0 animate-fade-in',
}
const defaultWidth: Record<DialogVariant, string> = {
  'drawer-right': 'w-full sm:w-[440px]',
  'drawer-left': 'w-full sm:w-[400px]',
  modal: 'w-[calc(100%-32px)] sm:w-[480px]',
  fullscreen: 'w-full',
}

/**
 * Drop-in, WCAG-compliant replacement for src/components/Drawer.tsx (and the
 * shell of AccountModal / SearchOverlay): role=dialog + aria-modal, labelled
 * by its heading, focus trapped, Escape closes, focus returns to the opener.
 */
export default function AccessibleDialog({
  open,
  onClose,
  title,
  label,
  description,
  variant = 'drawer-right',
  children,
  footer,
  widthClass,
  dismissOnScrim = true,
  lockScroll = false,
}: AccessibleDialogProps) {
  const titleId = useId()
  const descId = useId()
  const ref = useFocusTrap<HTMLDivElement>(open, { onEscape: onClose, lockScroll })
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70]">
      <div className="absolute inset-0 bg-black/40 animate-fade-in" aria-hidden="true" onClick={dismissOnScrim ? onClose : undefined} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={label ? undefined : titleId}
        aria-label={label}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={`${panelClass[variant]} ${widthClass ?? defaultWidth[variant]} max-w-full bg-white flex flex-col outline-none`}
      >
        <div className="flex items-center justify-between h-16 px-5 border-b border-hair shrink-0">
          <h2 id={titleId} className="micro">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${label ?? (typeof title === 'string' ? title : 'dialog')}`}
            className="p-2 -mr-2 hover:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-2"
          >
            <CloseIcon />
          </button>
        </div>
        {description ? (
          <p id={descId} className="sr-only">
            {description}
          </p>
        ) : null}
        <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer ? <div className="shrink-0 border-t border-hair">{footer}</div> : null}
      </div>
    </div>
  )
}
