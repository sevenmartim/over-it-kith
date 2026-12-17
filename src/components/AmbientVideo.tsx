import { useEffect, useRef, type CSSProperties } from 'react'
import type { OverItClip } from '../data/overitVideos'
import useReducedMotion from '../features/motion/useReducedMotion'
import { assetUrl } from '../utils/assetUrl'

interface Props {
  clip: OverItClip
  className?: string
  style?: CSSProperties
  /** Meaningful label; when omitted the frame is treated as decorative (aria-hidden). */
  label?: string
}

/**
 * Silent, looping motion frame. Plays only while on screen and never when the visitor prefers
 * reduced motion (then the poster is shown as a still). No controls, no sound.
 */
export default function AmbientVideo({ clip, className = '', style, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const a11y = label ? { role: 'img' as const, 'aria-label': label } : { 'aria-hidden': true as const }

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    v.muted = true
    if (typeof IntersectionObserver === 'undefined') {
      void v.play().catch(() => {})
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(v)
    return () => {
      io.disconnect()
      v.pause()
    }
  }, [reduced])

  if (reduced) {
    return <img src={assetUrl(clip.poster)} alt="" loading="lazy" decoding="async" className={`object-cover ${className}`} style={style} {...a11y} />
  }

  return (
    <video
      ref={ref}
      src={assetUrl(clip.src)}
      poster={assetUrl(clip.poster)}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      className={`object-cover ${className}`}
      style={style}
      {...a11y}
    />
  )
}
