import { img } from '../assets'

/**
 * Official OVER IT eye logo (790×501 transparent PNG). `tone="white"` for dark surfaces.
 * Pass `decorative` when an adjacent label already says "OVER IT" so screen readers don't repeat it.
 */
export function EyeMark({
  tone = 'black',
  className = '',
  decorative = false,
}: {
  tone?: 'black' | 'white'
  className?: string
  decorative?: boolean
}) {
  return (
    <img
      src={img(`logo/over-it-eye-${tone}.png`)}
      alt={decorative ? '' : 'OVER IT'}
      aria-hidden={decorative || undefined}
      className={`nw-eye ${className}`.trim()}
      width={790}
      height={501}
      draggable={false}
      decoding="async"
    />
  )
}
