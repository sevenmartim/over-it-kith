import type { ComponentPropsWithoutRef, ReactNode } from 'react'

/**
 * Thin landmark helpers so every page exposes exactly one banner / main /
 * contentinfo and clearly labelled navigation + regions.
 *
 *   <Banner>…header…</Banner>
 *   <Nav label="Primary">…</Nav>
 *   <Main>…<Outlet/>…</Main>
 *   <Region label="New Arrivals">…carousel…</Region>
 *   <ContentInfo>…footer…</ContentInfo>
 */

type Base<T extends keyof React.JSX.IntrinsicElements> = ComponentPropsWithoutRef<T> & { children?: ReactNode }

export function Banner(props: Base<'header'>) {
  // <header> directly under <body>/#root maps to role=banner automatically.
  return <header {...props} />
}

export function Nav({ label, ...props }: Base<'nav'> & { label: string }) {
  return <nav aria-label={label} {...props} />
}

/**
 * The page's single <main>. Focusable (tabIndex -1) so SkipLink and the
 * RouteAnnouncer can move focus to it without it entering the tab order.
 */
export function Main({ id = 'main', className = '', ...props }: Base<'main'>) {
  return <main id={id} tabIndex={-1} className={`outline-none ${className}`} {...props} />
}

/** A <section> landmark — only becomes a "region" when it has an accessible name. */
export function Region({ label, labelledBy, ...props }: Base<'section'> & { label?: string; labelledBy?: string }) {
  return <section aria-label={labelledBy ? undefined : label} aria-labelledby={labelledBy} {...props} />
}

export function Complementary({ label, ...props }: Base<'aside'> & { label: string }) {
  return <aside aria-label={label} {...props} />
}

export function ContentInfo(props: Base<'footer'>) {
  return <footer {...props} />
}

export function SearchLandmark({ label = 'Site search', ...props }: Base<'div'> & { label?: string }) {
  return <div role="search" aria-label={label} {...props} />
}

export default Main
