/**
 * OVER IT motion clips (public/videos/overit). Low-res sources (~640px wide): only ever show them
 * in modest frames (≤ ~50% of the viewport on desktop), never full-bleed.
 * URLs are built from BASE_URL so they resolve under the GitHub Pages sub-path too.
 */

export type OverItClipId = 'clip-01' | 'clip-02' | 'clip-03' | 'clip-04' | 'clip-05'

export interface OverItClip {
  id: OverItClipId
  src: string
  poster: string
  /** Intrinsic width / height. */
  width: number
  height: number
  /** "m:ss" */
  duration: string
  /** Short description, used as the accessible label. */
  description: string
}

const base = `${import.meta.env.BASE_URL}videos/overit/`

const clip = (id: OverItClipId, width: number, height: number, duration: string, description: string): OverItClip => ({
  id,
  src: `${base}${id}.mp4`,
  poster: `${base}${id}-poster.jpg`,
  width,
  height,
  duration,
  description,
})

export const overitClips: Record<OverItClipId, OverItClip> = {
  'clip-01': clip('clip-01', 640, 368, '0:38', 'Night street portraits in cool blue light'),
  'clip-02': clip('clip-02', 640, 360, '0:58', 'A camcorder night shoot with the OVER IT crew'),
  'clip-03': clip('clip-03', 574, 300, '0:57', 'Natalia Andrade in OVER IT Essentials, walking by the river'),
  'clip-04': clip('clip-04', 640, 368, '0:29', 'Black-and-white behind-the-scenes footage'),
  'clip-05': clip('clip-05', 640, 300, '0:45', 'Eva Rebello in a pink OVER IT hoodie in a parking garage'),
}
