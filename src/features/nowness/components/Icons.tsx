import type { SVGProps } from 'react'

type P = SVGProps<SVGSVGElement> & { size?: number }

function base({ size = 24, ...rest }: P) {
  return { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: false, ...rest } as const
}

export const IconMenu = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <rect x="1" y="4" width="22" height="2.6" />
    <rect x="1" y="10.7" width="22" height="2.6" />
    <rect x="1" y="17.4" width="22" height="2.6" />
  </svg>
)

export const IconClose = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
)

export const IconSearch = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="10.5" cy="10.5" r="8" />
    <path d="M16.5 16.5L22.5 22.5" />
  </svg>
)

export const IconPlay = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M5 2.5v19l16.5-9.5z" />
  </svg>
)

export const IconPause = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <rect x="5" y="3" width="4.5" height="18" />
    <rect x="14.5" y="3" width="4.5" height="18" />
  </svg>
)

export const IconAccount = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <circle cx="12" cy="6.5" r="5" />
    <path d="M2 23.5c0-6 4.5-10 10-10s10 4 10 10z" />
  </svg>
)

export const IconChevronLeft = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 4l-8 8 8 8" />
  </svg>
)

export const IconChevronRight = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 4l8 8-8 8" />
  </svg>
)

export const IconPlus = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M12 1v22M1 12h22" />
  </svg>
)

export const IconCheck = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M2 12.5l6.5 6.5L22 5" />
  </svg>
)

export const IconList = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <rect x="1" y="3.5" width="3" height="3" />
    <rect x="7" y="4.3" width="16" height="1.6" />
    <rect x="1" y="10.5" width="3" height="3" />
    <rect x="7" y="11.3" width="16" height="1.6" />
    <rect x="1" y="17.5" width="3" height="3" />
    <rect x="7" y="18.3" width="16" height="1.6" />
  </svg>
)

export const IconInfo = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.5">
    <circle cx="12" cy="12" r="10.5" />
    <path d="M12 10v8" strokeWidth="2" />
    <circle cx="12" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)

export const IconHeart = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.3">
    <path d="M12 21s-8.5-5.3-9.8-11.2C1.4 5.9 4 3 7.1 3c2.2 0 3.8 1.3 4.9 3 1.1-1.7 2.7-3 4.9-3 3.1 0 5.7 2.9 4.9 6.8C20.5 15.7 12 21 12 21z" />
  </svg>
)

export const IconVolume = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
    <path d="M16 8.5a5 5 0 010 7M18.5 5.5a9 9 0 010 13" />
  </svg>
)

export const IconMute = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor" />
    <path d="M16 9l6 6M22 9l-6 6" />
  </svg>
)

export const IconFullscreen = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M2 8V2h6M16 2h6v6M22 16v6h-6M8 22H2v-6" />
  </svg>
)

export const IconExitFullscreen = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M8 2v6H2M22 8h-6V2M16 22v-6h6M2 16h6v6" />
  </svg>
)

export const IconReplay = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8" />
    <path d="M3 3v5h5" />
  </svg>
)

export const IconArrowLeft = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M22 12H3M10 5l-7 7 7 7" />
  </svg>
)

export const IconInstagram = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="20" height="20" rx="5.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)

export const IconTikTok = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M16.6 1h-3.7v14.6a3.2 3.2 0 11-3.2-3.2c.3 0 .6 0 .9.1V8.7a7 7 0 00-.9-.1 7 7 0 107 7V8.4a8.6 8.6 0 005 1.6V6.3A5 5 0 0116.6 1z" />
  </svg>
)

export const IconYouTube = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M23.5 6.6a3 3 0 00-2.1-2.1C19.5 4 12 4 12 4s-7.5 0-9.4.5A3 3 0 00.5 6.6 31 31 0 000 12a31 31 0 00.5 5.4 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.4zM9.6 15.6V8.4l6.3 3.6z" />
  </svg>
)
