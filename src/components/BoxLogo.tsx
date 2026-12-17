import { useId } from 'react'
import { brand } from '../config/brand'

interface Props {
  /** `filled` (default) = solid box with knocked-out letters (Kith). `outline` = legacy bordered box. */
  variant?: 'outline' | 'filled'
  className?: string
}

/**
 * Kith-style solid box logo: a filled rectangle in currentColor with the wordmark knocked out,
 * so whatever sits behind (hero image / white header) shows through the letters.
 * Scales with font-size: 12px → 23px tall (Kith desktop 54×23).
 */
export default function BoxLogo({ variant = 'filled', className = '' }: Props) {
  const id = useId().replace(/:/g, '')
  const filled = variant === 'filled'
  return (
    <span className={`inline-flex text-[12px] leading-none ${className}`}>
      <svg viewBox="0 0 80 23" style={{ height: '1.9167em', width: 'auto' }} role="img" aria-label={brand.logoText} fill="currentColor">
        {filled ? (
          <>
            <mask id={`bl-${id}`} maskUnits="userSpaceOnUse" x="0" y="0" width="80" height="23">
              <rect width="80" height="23" fill="#fff" />
              <text
                x="40"
                y="16.6"
                textAnchor="middle"
                textLength="64"
                lengthAdjust="spacingAndGlyphs"
                fontFamily="Inter, 'Helvetica Neue', Arial, sans-serif"
                fontWeight="800"
                fontSize="15.5"
                fill="#000"
              >
                {brand.logoText}
              </text>
            </mask>
            <rect width="80" height="23" mask={`url(#bl-${id})`} />
          </>
        ) : (
          <>
            <rect x="0.75" y="0.75" width="78.5" height="21.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <text
              x="40"
              y="16.6"
              textAnchor="middle"
              textLength="62"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="Inter, 'Helvetica Neue', Arial, sans-serif"
              fontWeight="700"
              fontSize="15"
            >
              {brand.logoText}
            </text>
          </>
        )}
      </svg>
    </span>
  )
}
