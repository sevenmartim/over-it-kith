import { Link, useParams } from 'react-router-dom'
import { infoPages } from '../data/pages'
import NotFound from './NotFound'

export default function InfoPageView() {
  const { slug = '' } = useParams()
  const page = infoPages[slug]
  if (!page) return <NotFound />
  return (
    <div className="mx-auto max-w-[760px] px-5 md:px-10 py-14 md:py-20">
      <nav aria-label="Breadcrumb" className="text-[11px] text-muted mb-6">
        <Link to="/" className="hover:text-black">Home</Link> <span className="mx-1.5">/</span> <span className="text-black">{page.title}</span>
      </nav>
      <h1 className="text-[28px] md:text-[38px] font-semibold tracking-[-0.01em]">{page.title}</h1>
      <div className="mt-10 space-y-10">
        {page.sections.map((s, i) => (
          <section key={s.heading ?? i}>
            {s.heading ? <h2 className="micro font-semibold mb-3">{s.heading}</h2> : null}
            {s.body.map((p) => <p key={p} className="text-[14px] leading-relaxed text-neutral-700 mb-3">{p}</p>)}
          </section>
        ))}
      </div>
    </div>
  )
}
