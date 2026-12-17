import { Link } from 'react-router-dom'
import BoxLogo from '../components/BoxLogo'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-20">
      <BoxLogo className="!text-[22px] md:!text-[28px] !px-4 !py-1.5" />
      <p className="micro text-muted mt-10">Error 404</p>
      <h1 className="text-[28px] md:text-[40px] font-semibold mt-3">Page not found.</h1>
      <p className="text-[14px] text-muted mt-3 max-w-[420px]">The page you are looking for has moved, sold out, or never existed. Honestly, we are over it too.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-10">
        <Link to="/" className="btn-black">Return Home</Link>
        <Link to="/collections/new" className="btn-outline">Shop New Arrivals</Link>
      </div>
    </div>
  )
}
