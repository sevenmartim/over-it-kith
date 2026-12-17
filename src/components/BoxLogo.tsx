import { brand } from '../config/brand'

interface Props {
  variant?: 'outline' | 'filled'
  className?: string
}

/** Rectangular box-logo wordmark. Inherits color via currentColor. */
export default function BoxLogo({ variant = 'outline', className = '' }: Props) {
  const filled = variant === 'filled'
  return (
    <span
      className={`inline-flex items-center justify-center border-[1.5px] border-current px-2.5 py-[3px] leading-none font-semibold tracking-[0.22em] text-[15px] md:text-[17px] whitespace-nowrap ${
        filled ? 'bg-current' : ''
      } ${className}`}
    >
      <span className={filled ? 'text-white mix-blend-normal' : ''} style={{ marginRight: '-0.22em' }}>
        {brand.logoText}
      </span>
    </span>
  )
}
