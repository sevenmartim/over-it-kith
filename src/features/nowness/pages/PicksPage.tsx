import { Banner, FilmGrid } from '../components/Section'
import { filmsInSeries, homeCuration, resolveFilms } from '../data'
import { useDocTitle } from '../state'

export default function PicksPage() {
  useDocTitle('OVER IT Picks')
  const picks = filmsInSeries('over-it-picks')
  const editors = resolveFilms(homeCuration.picks).filter((f) => f.series !== 'over-it-picks')
  return (
    <>
      <Banner title="OVER IT Picks" subtitle="The best short films from around the world, chosen by our editors." />
      <FilmGrid title="OVER IT Picks" films={picks} cols={3} variant="medium" showDate />
      <FilmGrid title="Editors’ Choice" films={editors} cols={3} variant="medium" showSeries />
    </>
  )
}
