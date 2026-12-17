import type { MouseEvent } from 'react'

export interface SkipLinkProps {
  /** id of the target landmark (without #). Default "main". */
  targetId?: string
  label?: string
  className?: string
}

/**
 * First focusable element on the page. Hidden until focused, then appears as a
 * black-on-white micro label in the top-left corner. Moves focus (not just scroll)
 * to the target so the next Tab continues from main content.
 */
export default function SkipLink({ targetId = 'main', label = 'Skip to content', className = '' }: SkipLinkProps) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById(targetId)
    if (!target) return
    e.preventDefault()
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'start' })
    history.replaceState(history.state, '', `#${targetId}`)
  }
  return (
    <a
      href={`#${targetId}`}
      onClick={onClick}
      className={`micro sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:bg-white focus:text-black focus:border focus:border-black focus:px-5 focus:py-3 focus:outline-none ${className}`}
    >
      {label}
    </a>
  )
}

/** Render several skip links (e.g. "Skip to content", "Skip to search", "Skip to footer"). */
export function SkipLinks({ links }: { links: { targetId: string; label: string }[] }) {
  return (
    <nav aria-label="Skip links">
      {links.map((l) => (
        <SkipLink key={l.targetId} targetId={l.targetId} label={l.label} />
      ))}
    </nav>
  )
}
