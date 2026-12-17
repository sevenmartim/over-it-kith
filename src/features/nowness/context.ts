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
  home: '/films',
  film: (slug: string, list?: string) => `/films/watch/${slug}${list ? `?list=${list}` : ''}`,
  seriesIndex: '/films/series',
  series: (slug: string) => `/films/series/${slug}`,
  topicsIndex: '/films/topics',
  topic: (slug: string) => `/films/topics/${slug}`,
  playlists: '/films/playlists',
  playlist: (slug: string) => `/films/playlists/${slug}`,
  picks: '/films/picks',
  tag: (tag: string) => `/films/topics?tag=${encodeURIComponent(tag)}`,
}
