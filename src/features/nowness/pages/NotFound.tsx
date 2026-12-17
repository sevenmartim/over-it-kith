import { Link } from 'react-router-dom'
import { NW } from '../context'
import { filmsByDate } from '../data'
import { FilmGrid } from '../components/Section'
import { useDocTitle } from '../state'

export default function NotFound() {
  useDocTitle('Page not found')
  return (
    <>
      <section className="nw-container nw-404">
        <h1 className="nw-404__title">This film has left the building</h1>
        <p>The page you were looking for doesn’t exist or has moved.</p>
        <Link to={NW.home} className="nw-btn-outline">Back to OVER IT Films</Link>
      </section>
      <FilmGrid title="Latest Films" films={filmsByDate.slice(0, 3)} />
    </>
  )
}
