import { Children, isValidElement, useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode, type TransitionEvent } from 'react'
import { prefersReducedMotion } from './useReducedMotion'

export type RevealVariant = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'fade' | 'scale'

export interface RevealProps {
  children: ReactNode
  /** Animation style. Default `fade-up`. */
  variant?: RevealVariant
  /** Delay in ms before the transition starts (useful for staggering). */
  delay?: number
  /** Travel distance in px for the `fade-*` directional variants. Default 24. */
  distance?: number
  /** Fraction of the element that must be visible. Default 0.15. */
  threshold?: number
  /** IntersectionObserver rootMargin. Default reveals slightly before entering. */
  rootMargin?: string
  /** Reveal only once (default) or toggle every time it enters/leaves. */
  once?: boolean
  /** Wrapper element. Default `div`. */
  as?: ElementType
  className?: string
  style?: CSSProperties
  /** Called when the element becomes visible. */
  onReveal?: () => void
}

/**
 * Scroll reveal. Wraps content and fades/slides it in when it enters the viewport.
 * Respects prefers-reduced-motion (content renders immediately, no transform).
 */
export default function Reveal({
  children,
  variant = 'fade-up',
  delay = 0,
  distance = 24,
  threshold = 0.15,
  rootMargin = '0px 0px -8% 0px',
  once = true,
  as: Tag = 'div',
  className = '',
  style,
  onReveal,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)
  const [done, setDone] = useState(false)
  const onRevealRef = useRef(onReveal)
  onRevealRef.current = onReveal

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      setDone(true)
      onRevealRef.current?.()
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true)
            onRevealRef.current?.()
            if (once) io.disconnect()
          } else if (!once) {
            setVisible(false)
          }
        }
      },
      { threshold, rootMargin },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold, rootMargin, once])

  return (
    <Tag
      ref={ref}
      data-variant={variant}
      className={`oi-reveal ${visible ? 'is-visible' : ''} ${done ? 'is-done' : ''} ${className}`.trim()}
      style={{ ['--oi-reveal-delay' as string]: `${delay}ms`, ['--oi-reveal-distance' as string]: `${distance}px`, ...style }}
      onTransitionEnd={(e: TransitionEvent) => {
        if (e.target === e.currentTarget && visible && once) setDone(true)
      }}
    >
      {children}
    </Tag>
  )
}

export interface RevealGroupProps extends Omit<RevealProps, 'delay' | 'children'> {
  children: ReactNode
  /** Delay increment between children in ms. Default 80. */
  stagger?: number
  /** Base delay for the first child. Default 0. */
  baseDelay?: number
  /** Cap total stagger so long grids don't wait forever. Default 8 steps. */
  maxSteps?: number
  /** Class applied to each per-child Reveal wrapper. */
  itemClassName?: string
}

/**
 * Staggers a list of children — each child gets its own Reveal wrapper.
 * Drop into grids: <RevealGroup className="grid grid-cols-2 md:grid-cols-4 gap-4">…cards…</RevealGroup>
 */
export function RevealGroup({ children, stagger = 80, baseDelay = 0, maxSteps = 8, itemClassName = '', as: Tag = 'div', className = '', style, ...rest }: RevealGroupProps) {
  const items = Children.toArray(children)
  return (
    <Tag className={className} style={style}>
      {items.map((child, i) => {
        const key = isValidElement(child) && child.key != null ? child.key : i
        return (
          <Reveal key={key} {...rest} className={itemClassName} delay={baseDelay + (i % maxSteps) * stagger}>
            {child}
          </Reveal>
        )
      })}
    </Tag>
  )
}
