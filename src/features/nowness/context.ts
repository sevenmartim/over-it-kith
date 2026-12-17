import { createContext, useContext } from 'react'

export interface NownessShell {
  openSearch: () => void
}

export const NownessContext = createContext<NownessShell>({
  openSearch: () => {},
})

export const useNowness = () => useContext(NownessContext)

/** Absolute app paths for the feature (react-router basename handles any deploy sub-path). */
export const NW = {
  home: '/watch',
  film: (slug: string, list?: string) => `/watch/film/${slug}${list ? `?list=${list}` : ''}`,
  seriesIndex: '/watch/series',
  series: (slug: string) => `/watch/series/${slug}`,
  topicsIndex: '/watch/topics',
  topic: (slug: string) => `/watch/topics/${slug}`,
  playlists: '/watch/playlists',
  playlist: (slug: string) => `/watch/playlists/${slug}`,
  picks: '/watch/picks',
  tag: (tag: string) => `/watch/topics?tag=${encodeURIComponent(tag)}`,
}
