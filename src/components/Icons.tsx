import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>
const base = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'square' as const, 'aria-hidden': true }

export const SearchIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 21 21" /></svg>
)
export const UserIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.2-4 4.4-6 8-6s6.8 2 8 6" /></svg>
)
export const BagIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M4.5 7.5h15l-1 13.5h-13z" /><path d="M8.5 7.5V6a3.5 3.5 0 0 1 7 0v1.5" /></svg>
)
export const CloseIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...base} {...p}><path d="M5 5l14 14M19 5 5 19" /></svg>
)
export const MenuIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...base} {...p}><path d="M3 7h18M3 12h18M3 17h18" /></svg>
)
export const ChevronLeft = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="M15 5 8 12l7 7" /></svg>
)
export const ChevronRight = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><path d="m9 5 7 7-7 7" /></svg>
)
export const ChevronDown = (p: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} {...p}><path d="m5 9 7 7 7-7" /></svg>
)
export const PlusIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} {...p}><path d="M12 4v16M4 12h16" /></svg>
)
export const MinusIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="14" height="14" {...base} {...p}><path d="M4 12h16" /></svg>
)
export const HeartIcon = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} fill={filled ? 'currentColor' : 'none'} {...p}><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" /></svg>
)
export const GridTwoIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><rect x="3.5" y="3.5" width="7" height="17" /><rect x="13.5" y="3.5" width="7" height="17" /></svg>
)
export const GridFourIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...base} {...p}><rect x="2.5" y="3.5" width="3.5" height="17" /><rect x="7.5" y="3.5" width="3.5" height="17" /><rect x="12.5" y="3.5" width="3.5" height="17" /><rect x="17.5" y="3.5" width="3.5" height="17" /></svg>
)
export const FilterIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="M3 6h18M6 12h12M10 18h4" /></svg>
)
export const CheckIcon = (p: P) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...base} {...p}><path d="m4 12 5 5L20 6" /></svg>
)
