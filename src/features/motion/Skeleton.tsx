import { useState, type CSSProperties, type ImgHTMLAttributes } from 'react'

export interface SkeletonProps {
  /** Tailwind sizing classes etc. e.g. "h-4 w-1/2" or "aspect-[4/5] w-full". */
  className?: string
  /** Explicit width / height (number = px). */
  width?: number | string
  height?: number | string
  /** `tile` (#F5F5F5, default) or `hair` (#E5E5E5, for use on tile backgrounds). */
  tone?: 'tile' | 'hair'
  style?: CSSProperties
}

/** Base shimmer block. Sharp corners, aria-hidden. Shimmer disabled under reduced motion. */
export default function Skeleton({ className = '', width, height, tone = 'tile', style }: SkeletonProps) {
  return <span aria-hidden="true" data-tone={tone} className={`oi-skeleton block ${className}`} style={{ width, height, ...style }} />
}

export interface SkeletonTextProps {
  lines?: number
  className?: string
  /** Width of the last line (shorter for a natural paragraph). Default "60%". */
  lastLineWidth?: string
}

export function SkeletonText({ lines = 3, className = '', lastLineWidth = '60%' }: SkeletonTextProps) {
  return (
    <span aria-hidden="true" className={`flex flex-col gap-2 ${className}`}>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className="h-3" width={i === lines - 1 && lines > 1 ? lastLineWidth : '100%'} />
      ))}
    </span>
  )
}

/** Mirrors components/ProductCard layout: 4:5 tile + title, colour, price lines. */
export function ProductCardSkeleton({ className = '' }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <Skeleton className="aspect-[4/5] w-full" />
      <div className="pt-3 pb-1">
        <Skeleton className="h-3 md:h-3.5 w-4/5" />
        <Skeleton className="h-2.5 md:h-3 w-2/5 mt-2" />
        <Skeleton className="h-3 md:h-3.5 w-1/4 mt-2" />
      </div>
    </div>
  )
}

export interface ProductGridSkeletonProps {
  count?: number
  /** Grid classes. Defaults to the collection-grid layout (2 cols mobile / 4 desktop). */
  className?: string
  /** Accessible loading label (announced once). */
  label?: string
}

export function ProductGridSkeleton({ count = 8, className = 'grid gap-x-3 md:gap-x-5 gap-y-8 md:gap-y-10 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', label = 'Loading products' }: ProductGridSkeletonProps) {
  return (
    <div role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{label}</span>
      <div className={className}>
        {Array.from({ length: count }, (_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    </div>
  )
}

/** Product detail page placeholder: gallery + info column. */
export function ProductDetailSkeleton() {
  return (
    <div role="status" aria-busy="true" className="grid md:grid-cols-[1fr_420px] gap-6 md:gap-12 px-0 md:px-6">
      <span className="sr-only">Loading product</span>
      <div className="grid md:grid-cols-2 gap-1">
        <Skeleton className="aspect-[4/5] w-full" />
        <Skeleton className="hidden md:block aspect-[4/5] w-full" />
      </div>
      <div className="px-4 md:px-0 md:pt-6">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/4 mt-3" />
        <Skeleton className="h-3 w-1/3 mt-8" />
        <div className="grid grid-cols-5 gap-1.5 mt-3">
          {Array.from({ length: 5 }, (_, i) => (
            <Skeleton key={i} className="h-11" />
          ))}
        </div>
        <Skeleton className="h-12 w-full mt-6" tone="hair" />
        <SkeletonText lines={4} className="mt-8" />
      </div>
    </div>
  )
}

export interface FadeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  /** Class for the wrapper (give it size/aspect, e.g. "aspect-[4/5]"). */
  wrapperClassName?: string
}

/**
 * <img> that sits on a shimmer tile and fades in once loaded (or immediately on error,
 * so a missing asset never leaves an endless shimmer). Image is absolutely filled.
 */
export function FadeImage({ wrapperClassName = '', className = '', onLoad, onError, alt = '', ...img }: FadeImageProps) {
  const [loaded, setLoaded] = useState(false)
  return (
    <span className={`relative block overflow-hidden bg-tile ${wrapperClassName}`}>
      {!loaded ? <Skeleton className="absolute inset-0" /> : null}
      <img
        {...img}
        alt={alt}
        ref={(el) => {
          if (el && el.complete && el.naturalWidth > 0 && !loaded) setLoaded(true)
        }}
        onLoad={(e) => {
          setLoaded(true)
          onLoad?.(e)
        }}
        onError={(e) => {
          setLoaded(true)
          onError?.(e)
        }}
        className={`oi-img absolute inset-0 h-full w-full object-cover ${loaded ? 'is-loaded' : ''} ${className}`}
      />
    </span>
  )
}
