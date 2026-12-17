import { useCallback, type KeyboardEvent } from 'react'

export type RovingOrientation = 'horizontal' | 'vertical' | 'both'

export interface RovingFocusOptions {
  orientation?: RovingOrientation
  /** Wrap from last to first (default true). */
  loop?: boolean
  /** Also activate (click) the item on arrow move — for radio groups / tabs with automatic activation. */
  selectOnFocus?: boolean
  /** Selector for items inside the container. Default `[data-roving]`. */
  itemSelector?: string
}

/**
 * Arrow-key navigation for composite widgets (size picker, colour swatches,
 * tabs, mega-menu columns, carousels). Put `onKeyDown` on the container and
 * mark items with `data-roving`. Give the active item tabIndex=0, others -1.
 *
 *   const onKeyDown = useRovingFocus({ orientation: 'horizontal', selectOnFocus: true })
 *   <div role="radiogroup" aria-label="Size" onKeyDown={onKeyDown}>
 *     {sizes.map(s => <button data-roving role="radio" aria-checked={s===size} tabIndex={s===size?0:-1} …/>)}
 *   </div>
 */
export default function useRovingFocus({
  orientation = 'horizontal',
  loop = true,
  selectOnFocus = false,
  itemSelector = '[data-roving]',
}: RovingFocusOptions = {}) {
  return useCallback(
    (e: KeyboardEvent<HTMLElement>) => {
      const prevKeys = orientation === 'vertical' ? ['ArrowUp'] : orientation === 'horizontal' ? ['ArrowLeft'] : ['ArrowLeft', 'ArrowUp']
      const nextKeys = orientation === 'vertical' ? ['ArrowDown'] : orientation === 'horizontal' ? ['ArrowRight'] : ['ArrowRight', 'ArrowDown']
      const isPrev = prevKeys.includes(e.key)
      const isNext = nextKeys.includes(e.key)
      if (!isPrev && !isNext && e.key !== 'Home' && e.key !== 'End') return

      const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(itemSelector)).filter(
        (el) => !(el as HTMLButtonElement).disabled && el.getAttribute('aria-disabled') !== 'true',
      )
      if (items.length === 0) return
      const index = items.indexOf(document.activeElement as HTMLElement)
      let next = index
      if (e.key === 'Home') next = 0
      else if (e.key === 'End') next = items.length - 1
      else if (isNext) next = index + 1 >= items.length ? (loop ? 0 : items.length - 1) : index + 1
      else if (isPrev) next = index - 1 < 0 ? (loop ? items.length - 1 : 0) : index - 1

      e.preventDefault()
      const el = items[next]
      items.forEach((it) => it.setAttribute('tabindex', it === el ? '0' : '-1'))
      el.focus()
      if (selectOnFocus) el.click()
    },
    [orientation, loop, selectOnFocus, itemSelector],
  )
}
