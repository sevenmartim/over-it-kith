import { createContext, useContext } from 'react'

export interface NownessShell {
  openSearch: () => void
  openMenu: () => void
  closeMenu: () => void
}

export const NownessContext = createContext<NownessShell>({
  openSearch: () => {},
  openMenu: () => {},
  closeMenu: () => {},
})

export const useNowness = () => useContext(NownessContext)

/** Absolute app paths for the feature (react-router basename handles any deploy sub-path). */
export const NW = {
  home: '/nowness',
  film: (slug: string, list?: string) => `/nowness/watch/${slug}${list ? `?list=${list}` : ''}`,
  seriesIndex: '/nowness/series',
  series: (slug: string) => `/nowness/series/${slug}`,
  topicsIndex: '/nowness/topics',
  topic: (slug: string) => `/nowness/topics/${slug}`,
  playlists: '/nowness/playlists',
  playlist: (slug: string) => `/nowness/playlists/${slug}`,
  picks: '/nowness/picks',
  tag: (tag: string) => `/nowness/topics?tag=${encodeURIComponent(tag)}`,
}
