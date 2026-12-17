import { Banner, FilmGrid } from '../components/Section'
import { filmsInSeries, homeCuration, resolveFilms } from '../data'
import { useDocTitle } from '../state'

export default function PicksPage() {
  useDocTitle('Nowness Picks')
  const picks = filmsInSeries('nowness-picks')
  const editors = resolveFilms(homeCuration.picks).filter((f) => f.series !== 'nowness-picks')
  return (
    <>
      <Banner title="Nowness Picks" subtitle="The best short films from around the world, chosen by our editors." />
      <FilmGrid title="Nowness Picks" films={picks} cols={3} variant="medium" showDate />
      <FilmGrid title="Editors’ Choice" films={editors} cols={3} variant="medium" showSeries />
    </>
  )
}
