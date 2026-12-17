export interface RouteFallbackProps {
  /** "grid" mimics a collection page, "product" a PDP, "page" a text page. Default "grid". */
  variant?: 'grid' | 'product' | 'page'
  /** Number of product tiles in the grid variant. Default 8. */
  tiles?: number
}

const Bar = ({ className = '' }: { className?: string }) => <div className={`bg-tile ${className}`} />

/**
 * Suspense fallback for lazily loaded routes. Static Kith-style skeleton:
 * #F5F5F5 tiles, hairline rules, no spinners. Reserves roughly the final layout so there is no jump.
 */
export default function RouteFallback({ variant = 'grid', tiles = 8 }: RouteFallbackProps) {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="animate-fade-in">
      <span className="sr-only">Loading</span>
      {variant === 'grid' ? (
        <div className="px-4 md:px-10 py-8 md:py-12">
          <Bar className="h-3 w-24 mb-4" />
          <Bar className="h-7 w-64 max-w-full mb-8" />
          <div className="border-t border-hair pt-6 grid grid-cols-2 lg:grid-cols-4 gap-x-2 gap-y-8 md:gap-x-4">
            {Array.from({ length: tiles }, (_, i) => (
              <div key={i}>
                <Bar className="aspect-[4/5] w-full" />
                <Bar className="h-3 w-3/4 mt-3" />
                <Bar className="h-3 w-1/3 mt-2" />
              </div>
            ))}
          </div>
        </div>
      ) : variant === 'product' ? (
        <div className="grid md:grid-cols-[1fr_420px] gap-6 md:gap-10 px-0 md:px-10 py-0 md:py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
            <Bar className="aspect-[4/5] w-full" />
            <Bar className="aspect-[4/5] w-full hidden md:block" />
          </div>
          <div className="px-4 md:px-0">
            <Bar className="h-3 w-20 mb-3" />
            <Bar className="h-6 w-4/5 mb-3" />
            <Bar className="h-4 w-24 mb-8" />
            <div className="grid grid-cols-6 gap-1 mb-6">
              {Array.from({ length: 6 }, (_, i) => (
                <Bar key={i} className="h-11" />
              ))}
            </div>
            <Bar className="h-12 w-full" />
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto px-4 md:px-10 py-12">
          <Bar className="h-7 w-1/2 mb-8" />
          {Array.from({ length: 6 }, (_, i) => (
            <Bar key={i} className={`h-3 mb-3 ${i % 3 === 2 ? 'w-2/3' : 'w-full'}`} />
          ))}
        </div>
      )}
    </div>
  )
}
