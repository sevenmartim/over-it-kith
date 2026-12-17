import { brand } from '../config/brand'

interface Props {
  /** `filled` (default) = solid box with knocked-out letters (Kith). `outline` = legacy bordered box. */
  variant?: 'outline' | 'filled'
  /**
   * Colour of the letters in the filled variant. Defaults to `var(--logo-ink, #fff)` so a #333 box on
   * a white header reads as knocked out. Letters are painted solid (not masked) so the hero photo
   * never bleeds through them unevenly.
   */
  ink?: string
  className?: string
}

/**
 * Kith-style solid box logo: a crisp filled rectangle in currentColor with the wordmark painted
 * in `ink` (reads as knocked out on flat backgrounds, stays solid and even over photography).
 * Scales with font-size: 12px → 23px tall (Kith desktop 54×23).
 */
export default function BoxLogo({ variant = 'filled', ink = 'var(--logo-ink, #fff)', className = '' }: Props) {
  const filled = variant === 'filled'
  const text = (fill: string, weight: number, length: number) => (
    <text
      x="40"
      y="16.4"
      textAnchor="middle"
      textLength={length}
      lengthAdjust="spacingAndGlyphs"
      fontFamily="Inter, 'Helvetica Neue', Arial, sans-serif"
      fontWeight={weight}
      fontSize="15"
      fill={fill}
      style={{ fill }}
    >
      {brand.logoText}
    </text>
  )
  return (
    <span className={`inline-flex text-[12px] leading-none ${className}`}>
      <svg
        viewBox="0 0 80 23"
        style={{ height: '1.9167em', width: 'auto' }}
        role="img"
        aria-label={brand.logoText}
        textRendering="geometricPrecision"
      >
        {filled ? (
          <>
            <rect width="80" height="23" fill="currentColor" shapeRendering="crispEdges" />
            {text(ink, 700, 64)}
          </>
        ) : (
          <>
            <rect x="0.75" y="0.75" width="78.5" height="21.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            {text('currentColor', 700, 62)}
          </>
        )}
      </svg>
    </span>
  )
}
