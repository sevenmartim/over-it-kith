import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { assetUrl } from '../../utils/assetUrl'
import {
  CATEGORIES, CLOSING_POINTS, COLLECTION_PHOTOS, DISCLAIMER, FOUNDER_CV, FRONTS, HERO_KPIS, MODEL_BAR, MODEL_EXAMPLES,
  NAV_GROUPS, PARTNER, QUADRANT_FOOTNOTE, RISKS, RTP_VIDEOS, SOURCES, TEAM, TERMS, THEMES,
} from './data'
import { prefersReducedMotion, useRevealSystem, useScrollProgress } from './motion'
import {
  AudienceBars, BeyondRings, BreakoutBars, CadenceBars, CapBar, CollabDots, CreatorTiers, CumulativeChart, ExpansionSteps, FundsDonut,
  Funnel, GrowthCurve, HubNetwork, MarginWaterfall, MilestoneTrack, MoatRings, ScenarioSimulator, ScenarioTable, SeriesAChecklist,
  UnitStacks, UnitTable,
} from './schematics-data'
import {
  AssetsTree, Bookshelf, Compare, CreatorBenefits, CreatorMatrix, Flywheel, FounderSpine, Manifesto, ModelFlow, Phases, Quadrant, Spine,
} from './schematics-story'
import { Badge, Chapter, Count, Fold, Note, Ref, SlideHead, Star, scrollToId } from './ui'
import './investors.css'

/*
 * OVER IT — Apresentação a investidores · Seed (/investors), v3.
 * Covers all 37 slides of the Seed deck (each chapter lists its slides in data-slides).
 * Content: data.ts (verbatim). Motion: motion.ts (one shared scroll/rAF engine).
 */

const CONTACT = '/pages/contact'
const v = (o: Record<string, string | number>) => o as CSSProperties
const IMG = {
  founder: '/images/investors/investors-founder-portrait.jpg',
  fashion: '/images/investors/investors-fashion-first.jpg',
  cover: '/images/investors/investors-hero-cover.jpg',
  book: '/images/nowness/oi-coffee-table-book-portrait.jpg',
  lamp: '/images/nowness/oi-ceramic-lamp-sideboard.jpg',
  closing: '/images/nowness/oi-cream-tee-recording-studio.jpg',
}
const clip = (n: number) => ({ src: assetUrl(`/videos/overit/clip-0${n}.mp4`), poster: assetUrl(`/videos/overit/clip-0${n}-poster.jpg`) })

/* ——— cinema video ———
 * The clip is fetched once, whole, when it nears the viewport (no half-streamed requests left
 * dangling when a paused <video> is scrolled away), then played from a blob URL while on screen.
 * Reduced motion: never loaded, the poster frame stays. */
const clipCache = new Map<string, Promise<string>>()
function loadClip(src: string) {
  let p = clipCache.get(src)
  if (!p) {
    p = fetch(src)
      .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(String(r.status)))))
      .then((b) => URL.createObjectURL(b))
      .catch(() => src)
    clipCache.set(src, p)
  }
  return p
}

function Cine({ n, className = '' }: { n: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const c = clip(n)
  const [src, setSrc] = useState<string | undefined>(undefined)
  const visible = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    let alive = true
    const ob = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting
        if (e.isIntersecting) {
          void loadClip(c.src).then((u) => {
            if (alive) setSrc(u)
          })
          if (el.src) el.play().catch(() => undefined)
        } else if (!el.paused) el.pause()
      },
      { rootMargin: '40% 0px' },
    )
    ob.observe(el)
    return () => {
      alive = false
      ob.disconnect()
    }
  }, [c.src])
  useEffect(() => {
    if (src && visible.current) ref.current?.play().catch(() => undefined)
  }, [src])
  return <video ref={ref} className={`ir-cine ${className}`} src={src} poster={c.poster} muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
}

/* ——— Full-bleed interlude: scale-on-scroll media + pull-quote from the deck ——— */
function Interlude({ n, img, quote, cite, slides }: { n?: number; img?: string; quote: ReactNode; cite: string; slides: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'through')
  return (
    <div ref={ref} className="ir-inter" data-slides={slides} role="presentation">
      <div className="ir-inter-media">{n ? <Cine n={n} /> : <img src={assetUrl(img ?? '')} alt="" loading="lazy" />}</div>
      <blockquote className="ir-inter-q ir-wrap">
        <p data-reveal>{quote}</p>
        <cite data-reveal>{cite}</cite>
      </blockquote>
    </div>
  )
}

/* ——— sticky chapter bar: deck sections, live tracking, progress hairline ——— */
function ChapterBar() {
  const [active, setActive] = useState<string>('visao')
  const listRef = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>('.ir3 [data-nav]'))
    const ob = new IntersectionObserver(
      (es) => {
        for (const e of es) if (e.isIntersecting) setActive((e.target as HTMLElement).dataset.nav ?? 'visao')
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    chapters.forEach((c) => ob.observe(c))
    return () => ob.disconnect()
  }, [])
  // Edge fades: data-fl / data-fr only while there is more content in that direction.
  useEffect(() => {
    const ul = listRef.current
    if (!ul) return
    let raf = 0
    const update = () => {
      raf = 0
      const max = ul.scrollWidth - ul.clientWidth
      ul.toggleAttribute('data-fl', max > 1 && ul.scrollLeft > 1)
      ul.toggleAttribute('data-fr', max > 1 && ul.scrollLeft < max - 1)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    ul.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on, { passive: true })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(on) : null
    ro?.observe(ul)
    return () => {
      cancelAnimationFrame(raf)
      ul.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      ro?.disconnect()
    }
  }, [])
  // Keep the active chapter fully in view — scrolls the nav strip only (never the window).
  useEffect(() => {
    const ul = listRef.current
    const a = ul?.querySelector<HTMLElement>(`[data-group="${active}"]`)
    if (!ul || !a) return
    const max = ul.scrollWidth - ul.clientWidth
    if (max <= 1) return
    const ur = ul.getBoundingClientRect()
    const ar = a.getBoundingClientRect()
    const target = ul.scrollLeft + (ar.left - ur.left) - (ul.clientWidth - ar.width) / 2
    ul.scrollTo({ left: Math.max(0, Math.min(max, Math.round(target))), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [active])
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    scrollToId(id)
  }
  const first: Record<string, string> = { visao: 'fundador', oportunidade: 'quadrante', motor: 'moda', economia: 'primeiro-ano', escala: 'hubs', investimento: 'equipa', anexos: 'anexos' }
  return (
    <nav className="ir-bar" aria-label="Capítulos da apresentação">
      <div className="ir-bar-in">
        <a href="#abertura" className="ir-bar-brand" onClick={(e) => go(e, 'abertura')}>
          OVER IT <span>· Seed</span>
        </a>
        <ul ref={listRef}>
          {NAV_GROUPS.map((g) => (
            <li key={g.id}>
              <a href={`#${first[g.id]}`} data-group={g.id} aria-current={active === g.id ? 'true' : undefined} className={active === g.id ? 'is-on' : ''} onClick={(e) => go(e, first[g.id])}>
                <span className="ir-bar-n">{g.n}</span>
                {g.label}
              </a>
            </li>
          ))}
        </ul>
        <Link to={CONTACT} className="ir-bar-cta">
          Contactar
        </Link>
      </div>
      <span className="ir-bar-progress" aria-hidden="true" />
    </nav>
  )
}

function Photo({ src, alt, cap, className = '' }: { src: string; alt: string; cap?: string; className?: string }) {
  return (
    <figure className={`ir-photo ${className}`} data-reveal>
      <img src={assetUrl(src)} alt={alt} loading="lazy" />
      {cap ? <figcaption>{cap}</figcaption> : null}
    </figure>
  )
}

export default function InvestorsPage() {
  const root = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLElement>(null)
  useRevealSystem(root)
  useScrollProgress(root, 'sticky', undefined, 0, '--page-p')
  useScrollProgress(hero, 'exit', undefined, 64)

  return (
    <div ref={root} className="ir3">
      {/* ═════════ 00 · Abertura (slide 1) ═════════ */}
      <section ref={hero} id="abertura" className="ir-hero ir-t-ink" data-slides="1" data-nav="visao" aria-labelledby="ir-h1">
        <div className="ir-hero-media">
          <Cine n={1} />
        </div>
        <div className="ir-hero-shade" aria-hidden="true" />
        <div className="ir-wrap ir-hero-in">
          <p className="ir-hustle">HUSTLEWEAR</p>
          <p className="ir-hero-over">OVER IT · Apresentação a investidores · Seed</p>
          <h1 id="ir-h1" className="ir-hero-h1">
            <span className="ir-line">Dare to be</span>
            <span className="ir-line">
              <em>OVER IT.</em>
            </span>
          </h1>
          <dl className="ir-hero-kpis">
            {HERO_KPIS.map((k) => (
              <div key={k.v}>
                <dt className="ir-sr">{k.c}</dt>
                <dd>
                  <Count value={k.v} className="ir-hero-kpi" />
                  <span aria-hidden="true">{k.c}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <a href="#fundador" className="ir-scrollcue" onClick={(e) => (e.preventDefault(), scrollToId('fundador'))}>
          <span>Descer</span>
          <i aria-hidden="true" />
        </a>
      </section>

      <ChapterBar />

      {/* ═════════ 01 · Visão · O fundador (slide 2) ═════════ */}
      <Chapter id="fundador" slides="2" nav="visao" theme="ink" num="01" label="Visão · O fundador">
        <div className="ir-wrap ir-founder">
          <div className="ir-founder-photo">
            <Photo src={IMG.founder} alt="Martim, aos 15 anos, na entrevista da RTP em 2013" cap="RTP, 2013" className="is-bw" />
          </div>
          <div className="ir-founder-copy">
            <SlideHead n="02" kicker="O fundador." title={<>O Martim criou a OVER IT aos <em>15 anos.</em> Catorze anos depois, regressa para a levar ao mundo.</>} />
            <FounderSpine />
            <div className="ir-rtp">
              {RTP_VIDEOS.map((r) => (
                <div key={r.label} className="ir-rtp-card" data-reveal>
                  <span className="ir-rtp-play" aria-hidden="true">▶</span>
                  <Count value={r.views} className="ir-rtp-v" />
                  <span className="ir-rtp-l">{r.label}</span>
                  <span className="ir-rtp-yt">▶ YouTube</span>
                </div>
              ))}
            </div>
            <div className="ir-founder-stats">
              <div data-reveal>
                <Count value="6,8 M+" className="ir-kpi-xl ir-gold" />
                <p>visualizações no YouTube do vídeo de 2013, em duas versões.</p>
              </div>
              <div data-reveal>
                <p className="ir-kpi-md">+1 M visualizações · 50 mil gostos</p>
                <p>Reel no Instagram, 2024 · viral várias vezes no Instagram e TikTok</p>
              </div>
            </div>
            <p className="ir-note" data-reveal>
              Os filmes da RTP estão no YouTube; os filmes OVER IT estão em <Link to="/watch">OVER IT Watch</Link>.
            </p>
            <blockquote className="ir-quote" data-reveal>
              <p>
                A primeira história foi a minha. <em>As próximas pertencem ao mundo.</em>
              </p>
              <p>
                Desta vez, a história <em>não será só minha.</em>
              </p>
              <footer>Martim Neves · cofundador do FHP Group</footer>
            </blockquote>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 02 · Visão · A tese (slides 6, 7) ═════════ */}
      <Chapter id="tese" slides="6,7" nav="visao" theme="deep" num="02" label="Visão · A tese">
        <Manifesto />
        <div className="ir-panel ir-t-white">
          <div className="ir-wrap">
            <SlideHead n="07" kicker="A diferença OVER IT." title="As marcas tradicionais alugam atenção." em="A OVER IT constrói ativos duradouros." />
            <Compare />
          </div>
        </div>
      </Chapter>

      {/* ═════════ 03 · Oportunidade · O quadrante em aberto (slide 3) ═════════ */}
      <Chapter id="quadrante" slides="3" nav="oportunidade" theme="white" num="03" label="Oportunidade · O quadrante em aberto">
        <div className="ir-wrap">
          <SlideHead n="03" kicker="O caso Michael Jordan e Kanye West." title="Uma personalidade já gera milhares de milhões em vendas." em="Milhares de criadores numa marca própria: o quadrante em aberto." />
          <Quadrant />
          <Note>
            {QUADRANT_FOOTNOTE} Fontes no Anexo A4: Nike <Ref n={2} />, adidas <Ref n={3} />, Nude Project <Ref n={4} />, Fanatics <Ref n={8} />.
          </Note>
        </div>
      </Chapter>

      {/* ═════════ 04 · Oportunidade · O modelo numa imagem (slide 4) ═════════ */}
      <Chapter id="modelo" slides="4" nav="oportunidade" theme="ink" num="04" label="Oportunidade · O modelo numa imagem">
        <div className="ir-wrap">
          <SlideHead n="04" kicker="O modelo de negócio numa imagem." title="Cocriamos produtos com as pessoas que a cultura segue." em="Elas recebem royalties. Nós ficamos com o cliente." />
          <ModelFlow />
          <ModelBar />
          <div className="ir-examples">
            <p className="ir-mini" data-reveal>
              Exemplos de colaboração · ilustrativos
            </p>
            <ul>
              {MODEL_EXAMPLES.map((e, i) => (
                <li key={e.p} data-reveal style={v({ '--d': i })}>
                  <span className="ir-ex-p">{e.p}</span>
                  <span className="ir-ex-c">{e.c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 05 · Oportunidade · Três fases (slide 5) ═════════ */}
      <Chapter id="fases" slides="5" nav="oportunidade" theme="stone" num="05" label="Oportunidade · Três fases">
        <div className="ir-wrap">
          <SlideHead n="05" kicker="As três fases." title="Da prova de conceito a uma" em="marca global de consumo cultural de mil milhões." />
          <Phases />
          <Note>Fases I–II: objetivos de negócio. Fase III: ambição de longo prazo, não uma previsão financeira.</Note>
        </div>
      </Chapter>

      <Interlude img={IMG.cover} slides="8" quote={<>Moda primeiro. <em>Cultura em todo o lado.</em></>} cite="OVER IT · Slide 08" />

      {/* ═════════ 06 · Motor · Moda primeiro (slides 8, 12) ═════════ */}
      <Chapter id="moda" slides="8,12" nav="motor" theme="stone" num="06" label="Motor · Moda primeiro">
        <div className="ir-fashion">
          <img className="ir-fashion-img" src={assetUrl(IMG.fashion)} alt="Detalhe editorial OVER IT: camisa de linho, colar e fio de telefone verde" loading="lazy" />
          <div className="ir-fashion-panel" data-reveal>
            <SlideHead n="08" kicker="Moda primeiro. Cultura em todo o lado." title="Uma marca global de moda" em="alimentada pelas comunidades criativas do mundo." />
            <p className="ir-lede">Construída em torno da liberdade de expressão individual, do empreendedorismo e do hustle.</p>
            <div className="ir-fashion-kpi">
              <Count value="≥50%" className="ir-kpi-xl" />
              <p>da receita de produto vem da coleção própria OVER IT</p>
            </div>
          </div>
        </div>
        <div className="ir-wrap ir-coll">
          <SlideHead n="12" kicker="Coleções próprias OVER IT." title="A coleção própria é o núcleo:" em="pelo menos metade da receita de produto." />
          <p className="ir-mini" data-reveal>
            Exemplos da nossa coleção
          </p>
          <div className="ir-coll-grid">
            {COLLECTION_PHOTOS.map((p) => (
              <Photo key={p.cap} src={p.src} alt={p.cap} cap={p.cap} />
            ))}
          </div>
          <div className="ir-coll-foot">
            <div data-reveal>
              <Count value="≥50%" className="ir-kpi-xl ir-accent" />
              <p>da receita líquida de produto vem da coleção própria</p>
            </div>
            <div data-reveal>
              <p className="ir-serif-lg">Acessível. Distinta. Desejável.</p>
              <ul className="ir-chips">
                {CATEGORIES.split(' · ').map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="ir-sr">{CATEGORIES}</p>
            </div>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 07 · Motor · O motor de comércio criativo (slides 9, 10) ═════════ */}
      <Chapter id="motor" slides="9,10" nav="motor" theme="ink" num="07" label="Motor · O motor de comércio criativo">
        <div className="ir-wrap ir-fw-head">
          <SlideHead n="09" kicker="O motor de comércio criativo." title="Seis passos transformam uma história humana num produto," em="numa só infraestrutura verticalmente integrada." />
          <div className="ir-fw-vi" data-reveal>
            <p className="ir-mini">Verticalmente integrado</p>
            <p>Desenvolvimento de produto, prototipagem, fabrico, audiovisual, distribuição e vendas: tudo internamente.</p>
          </div>
        </div>
        <Flywheel />
        <div className="ir-panel ir-t-white">
          <div className="ir-wrap">
            <SlideHead n="10" kicker="Porque é que os criadores escolhem a OVER IT." title="Os criadores entram com" em="zero custos à cabeça" after=" e ganham em cada venda." />
            <CreatorBenefits />
            <Note>Sem comissões multinível nem pagamentos pela simples adesão. A direção criativa aprova cada projeto.</Note>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 08 · Motor · Uma colaboração, cinco ativos (slides 11, 13, 14) ═════════ */}
      <Chapter id="ativos" slides="11,13,14" nav="motor" theme="stone" num="08" label="Motor · Uma colaboração, cinco ativos">
        <div className="ir-wrap">
          <SlideHead n="11" kicker="Uma colaboração, várias fontes de receita." title="Uma só captação gera" em="cinco ativos permanentes." />
          <AssetsTree />
          <p className="ir-formula" data-reveal>
            104 colaborações × 29 conteúdos = <Count value="3.016" className="ir-accent" /> conteúdos por ano · até 26 projetos editoriais por ano.
          </p>
        </div>
        <div className="ir-panel ir-t-deep ir-pub">
          <div className="ir-wrap ir-pub-grid">
            <div>
              <SlideHead n="13" kicker="OVER IT Publishing." title="As colaborações tornam-se um livro:" em="uma biblioteca de perspetivas humanas." />
              <Bookshelf />
            </div>
            <div className="ir-pub-side">
              <div data-reveal>
                <Count value="26" className="ir-kpi-xl ir-gold" />
                <p>projetos editoriais por ano, no máximo</p>
              </div>
              <div data-reveal>
                <Count value="60 €" className="ir-kpi-xl ir-gold" />
                <p>PVP por livro de mesa · tiragem mínima de 2.500 exemplares</p>
              </div>
              <p className="ir-mini" data-reveal>
                Livrarias · galerias · museus · concept stores · hotéis
              </p>
              <Photo src={IMG.book} alt="Livro de mesa OVER IT numa mesa de centro" />
            </div>
          </div>
        </div>
        <div className="ir-wrap ir-coll-art">
          <div>
            <SlideHead n="14" kicker="Colecionáveis, arte & design." title="O criador escolhe o produto;" em="o produto nunca limita o criador." />
            <CreatorMatrix />
          </div>
          <div className="ir-coll-art-side">
            <Photo src={IMG.lamp} alt="Candeeiro de cerâmica OVER IT sobre um aparador" />
            <div data-reveal>
              <Count value="8%" className="ir-kpi-xl ir-accent" />
              <p>
                da faturação do primeiro ano (cenário base): <strong>463.725 €</strong> em arte, decoração e design · edições limitadas e numeradas
              </p>
            </div>
            <Note>
              A Fanatics levou a sua comunidade para os colecionáveis (Topps, 2021) <Ref n={7} />.
            </Note>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 09 · Motor · Rede, efeito cumulativo e audiência (15–18) ═════════ */}
      <Chapter id="rede" slides="15,16,17,18" nav="motor" theme="ink" num="09" label="Motor · Rede, efeito cumulativo e audiência">
        <div className="ir-wrap">
          <SlideHead n="15" kicker="A rede de criadores." title="As estrelas trazem atenção," em="os nichos trazem comunidades, os ícones trazem significado." />
          <CreatorTiers />
          <Note>
            Exemplos na mesma área: hip-hop português. Exemplos de perfil para explicar os níveis, sem parceria acordada. A rede cobre seis áreas: música, moda, desporto, arte, design e empreendedorismo.
          </Note>
        </div>
        <div className="ir-wrap ir-split ir-mt">
          <div>
            <SlideHead n="16" kicker="O efeito cumulativo." title="Cada lançamento promove todos os anteriores." em="A rede cresce mais depressa do que o catálogo." as="h2" />
            <CumulativeChart />
            <Note>Ilustrativo: sem escala nem dados reais. Cada novo lançamento faz crescer as visualizações dos anteriores.</Note>
          </div>
          <aside className="ir-formula-card" data-reveal>
            <p className="ir-formula-f">n × (n − 1) ÷ 2</p>
            <p>ligações possíveis entre n lançamentos: cada novo lançamento pode promover todos os anteriores.</p>
            <Count value="5.356" className="ir-kpi-xl ir-gold" />
            <p>ligações possíveis com 104 lançamentos</p>
            <p className="ir-mini">Oportunidades teóricas de promoção cruzada, não impressões nem vendas.</p>
            <Badge>Ilustrativo</Badge>
          </aside>
        </div>
        <div className="ir-panel ir-t-stone">
          <div className="ir-wrap ir-split">
            <div>
              <SlideHead n="17" kicker="Construir uma audiência global própria." title="104 colaborações geram" em="3.016 conteúdos por ano," after=" sem publicidade paga." />
              <AudienceBars />
            </div>
            <aside className="ir-stat-col">
              <div data-reveal>
                <Count value="3.016" className="ir-kpi-xl ir-accent" />
                <p>conteúdos e ativações por ano</p>
              </div>
              <div data-reveal>
                <Count value="0 €" className="ir-kpi-xl" />
                <p>de publicidade paga nas colaborações; os meios pagos vão para a coleção própria</p>
              </div>
            </aside>
          </div>
        </div>
        <div className="ir-wrap ir-mt">
          <SlideHead n="18" kicker="Defensibilidade." title="A barreira é o sistema:" em="uma marca própria que nenhum criador controla sozinho." />
          <MoatRings />
        </div>
      </Chapter>

      <Interlude n={3} slides="16" quote={<>Cada lançamento promove <em>todos os anteriores.</em></>} cite="O efeito cumulativo · Slide 16" />

      {/* ═════════ 10 · Economia · O primeiro ano (19–22) ═════════ */}
      <Chapter id="primeiro-ano" slides="19,20,21,22" nav="economia" theme="white" num="10" label="Economia · O primeiro ano">
        <div className="ir-wrap">
          <SlideHead n="19" kicker="104 colaborações no primeiro ano." title="Dois lançamentos por semana:" em="104 colaborações, organizadas por temas." />
          <div className="ir-split ir-split--wide">
            <div>
              <div className="ir-big104" data-reveal>
                <Count value="104" className="ir-kpi-xxl ir-accent" />
                <p>colaborações em 52 semanas</p>
              </div>
              <CollabDots />
            </div>
            <div>
              <p className="ir-mini" data-reveal>
                Temas · lista aberta, sem ordem nem ciclo fixo
              </p>
              <ul className="ir-themes">
                {THEMES.map((t, i) => (
                  <li key={t} data-reveal style={v({ '--d': i % 8 })}>
                    {t}
                  </li>
                ))}
              </ul>
              <Note>Os temas combinam-se ao longo do ano e a lista cresce com a rede de criadores.</Note>
            </div>
          </div>
        </div>
        <div className="ir-panel ir-t-stone">
          <div className="ir-wrap">
            <SlideHead n="20" kicker="A economia de uma colaboração." title="Sem custos à cabeça para o criador," em="a OVER IT fica com a maior fatia." />
            <UnitStacks />
            <Note>
              Ilustrativo: receita sem IVA, venda total, sem outros custos. Detalhe:{' '}
              <a href="#a2" onClick={(e) => (e.preventDefault(), scrollToId('a2'))}>
                Anexo A2
              </a>
              .
            </Note>
          </div>
        </div>
        <div className="ir-wrap ir-split ir-mt">
          <div>
            <SlideHead n="21" kicker="O poder de uma colaboração de rutura." title="Uma colaboração com uma estrela move" em="cinco vezes o volume" after=" de um lançamento de nicho." />
            <BreakoutBars />
          </div>
          <aside className="ir-stat-col">
            <div data-reveal>
              <span className="ir-kpi-xxl ir-accent">5×</span>
              <p>o volume de um lançamento de nicho, com uma só colaboração de estrela (2.000 ÷ 400 unidades)</p>
            </div>
            <div data-reveal>
              <Count value="3.596.000 €" className="ir-kpi-lg" />
              <p>potencial do primeiro ano nos três níveis</p>
            </div>
          </aside>
        </div>
        <div className="ir-panel ir-t-ink">
          <div className="ir-wrap">
            <SlideHead n="22" kicker="Aquisição e retenção de clientes." title="A métrica decisiva:" em="transformar o fã de um criador num cliente recorrente da OVER IT." />
            <Funnel />
          </div>
        </div>
      </Chapter>

      {/* ═════════ 11 · Economia · Cenários e margens (23, 35) ═════════ */}
      <Chapter id="cenarios" slides="23,35" nav="economia" theme="deep" num="11" label="Economia · Cenários e margens">
        <div className="ir-wrap">
          <SlideHead n="23" kicker="Cenários financeiros." title="Em todos os cenários," em="a margem de contribuição mantém-se nos 30,4%." />
          <ScenarioSimulator />
          <div className="ir-sim-notes">
            <p className="ir-note">
              <strong className="ir-gold">30,4%</strong> de margem de contribuição nos quatro cenários. Faturação do primeiro ano, simulação antes de impostos.
            </p>
            <p className="ir-note">¹ Adverso: menos 50% de volume comercial. Aceleração e Excecional: 2× e 2,5× o volume base.</p>
          </div>
          <Fold summary="Tabela completa · Cenários financeiros do primeiro ano">
            <ScenarioTable />
          </Fold>
        </div>
        <div className="ir-panel ir-t-white" id="a2">
          <div className="ir-wrap">
            <SlideHead n="A2" kicker="Anexo A2 · Economia unitária" title="Produtos acessíveis. Margens disciplinadas." />
            <div className="ir-split ir-split--a2">
              <div>
                <p className="ir-mini" data-reveal>
                  Margem¹ por produto
                </p>
                <UnitTable />
              </div>
              <MarginWaterfall />
            </div>
            <Note>¹ Após fabrico e royalties, antes de outros custos comerciais. T-shirt: metade das unidades com 30% de desconto. Custos sujeitos a orçamentos industriais.</Note>
          </div>
        </div>
      </Chapter>

      <Interlude n={4} slides="18" quote={<>Uma marca própria que <em>nenhum criador controla sozinho.</em></>} cite="Defensibilidade · Slide 18" />

      {/* ═════════ 12 · Escala · Infraestrutura global (24, 25) ═════════ */}
      <Chapter id="hubs" slides="24,25" nav="escala" theme="ink" num="12" label="Escala · Infraestrutura global e expansão">
        <div className="ir-wrap">
          <SlideHead n="24" kicker="A infraestrutura criativa global." title="Oito Creative Hubs, geridos a partir de Lisboa," em="ligam a OVER IT às cenas criativas do mundo." />
          <HubNetwork />
          <Note>Cada hub pode começar com duas pessoas. Lisboa mantém a direção criativa, o produto, a tecnologia e as finanças.</Note>
        </div>
        <div className="ir-wrap ir-mt">
          <SlideHead n="25" kicker="Construir. Validar. Escalar." title="Construir em Portugal, validar na Europa," em="escalar nos Estados Unidos com três Creative Hubs." />
          <ExpansionSteps />
          <Note>Três Creative Hubs nos EUA. Primeiro ano, 3.º trimestre: testar a procura. Enquadramento qualitativo; sem dimensionamento de mercado de terceiros.</Note>
        </div>
      </Chapter>

      {/* ═════════ 13 · Escala · Trajetória e potencial (26, 27) ═════════ */}
      <Chapter id="trajetoria" slides="26,27" nav="escala" theme="white" num="13" label="Escala · Trajetória e potencial">
        <div className="ir-wrap ir-split ir-split--wide">
          <div>
            <SlideHead n="26" kicker="Trajetória de escala." title="Provado o motor, as colaborações duplicam todos os anos" em="até 1.664 no ano 5." />
            <CadenceBars />
          </div>
          <aside className="ir-stat-col">
            <div data-reveal>
              <Count value="3.224" className="ir-kpi-xl ir-accent" />
              <p>colaborações nos primeiros cinco anos</p>
            </div>
            <p className="ir-lede" data-reveal>
              As colaborações anuais seguem a curva do fundador: duplicar todos os anos até 5 por dia.
            </p>
          </aside>
        </div>
        <div className="ir-t-ink ir-curve-wrap">
          <GrowthCurve />
        </div>
      </Chapter>

      {/* ═════════ 14 · Escala · Para lá da moda (28) ═════════ */}
      <Chapter id="para-la" slides="28" nav="escala" theme="stone" num="14" label="Escala · Para lá da moda">
        <div className="ir-wrap ir-split ir-split--wide">
          <div>
            <SlideHead n="28" kicker="Para lá da moda." title="A moda é o núcleo;" em="a mesma comunidade pode estender-se a media, colecionáveis e experiências." />
            <BeyondRings />
          </div>
          <aside className="ir-stat-col">
            <div className="ir-refcard" data-reveal>
              <p className="ir-mini">Referência estratégica</p>
              <p>
                A Fanatics cresceu do e-commerce desportivo para colecionáveis (Topps, 2021), apostas &amp; gaming e eventos. <Ref n={7} />
              </p>
            </div>
            <Note>As opções de longo prazo não estão nas projeções a cinco anos.</Note>
          </aside>
        </div>
      </Chapter>

      {/* ═════════ 15 · Investimento · O fundador e a equipa (29) ═════════ */}
      <Chapter id="equipa" slides="29" nav="investimento" theme="white" num="15" label="Investimento · O fundador e a equipa">
        <div className="ir-wrap">
          <SlideHead n="29" kicker="O fundador e a equipa." title="Um fundador que constrói marcas desde os 15 anos," em="com uma equipa pequena desenhada para produção global." />
          <div className="ir-split ir-split--even">
            <div>
              <p className="ir-founder-name" data-reveal>
                Martim Neves
              </p>
              <Spine items={FOUNDER_CV} testid="cv-spine" />
            </div>
            <ul className="ir-team">
              {TEAM.map((t) => (
                <li key={t.r} data-reveal>
                  <Count value={t.n} className="ir-team-n" />
                  <div>
                    <p className="ir-team-r">{t.r}</p>
                    <p>{t.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <Note>Credenciais do fundador, não resultados da nova OVER IT.</Note>
        </div>
      </Chapter>

      {/* ═════════ 16 · Investimento · A ronda Seed (30, 34) ═════════ */}
      <Chapter id="ronda" slides="30,34" nav="investimento" theme="ink" num="16" label="Investimento · A ronda Seed">
        <div className="ir-wrap">
          <SlideHead n="30" kicker="A oportunidade de investimento." title="Procuramos" em={'600.000\u00A0€ por 40%'} after=" para provar o modelo em 12 meses." />
          <CapBar />
          <dl className="ir-terms">
            {TERMS.map((t) => (
              <div key={t.k} data-reveal>
                <dt>{t.k}</dt>
                <dd>
                  <Count value={t.v} className="ir-terms-v" />
                  {t.note ? (
                    t.link ? (
                      <a href={`#${t.link}`} onClick={(e) => (e.preventDefault(), scrollToId(t.link!))}>
                        {t.note}
                      </a>
                    ) : (
                      <span>{t.note}</span>
                    )
                  ) : null}
                </dd>
              </div>
            ))}
          </dl>
          <Note>Estrutura simplificada: fundador 60%, investidores Seed 40%. Termos propostos, sujeitos a negociação.</Note>
        </div>
        <div className="ir-panel ir-t-deep" id="a1">
          <div className="ir-wrap">
            <SlideHead n="A1" kicker="Anexo A1 · Utilização dos fundos" title="Quase dois terços do investimento financiam a produção audiovisual e o stock inicial." />
            <FundsDonut />
            <Note>Total de 600.000 €. Cenário base, simulação antes de impostos: tesouraria mínima 254.084 €; necessidade máxima de financiamento 345.916 €.</Note>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 17 · Investimento · Marcos e Série A (31, 32) ═════════ */}
      <Chapter id="marcos" slides="31,32" nav="investimento" theme="stone" num="17" label="Investimento · Marcos e Série A">
        <div className="ir-wrap">
          <SlideHead n="31" kicker="Marcos do primeiro ano." title="Em 12 meses validamos um negócio escalável," em="medido em quatro frentes." />
          <MilestoneTrack />
          <ul className="ir-fronts">
            {FRONTS.map((f, i) => (
              <li key={f.k} data-reveal style={v({ '--d': i })}>
                <p className="ir-mini">{f.k}</p>
                <Count value={f.v} className="ir-fronts-v" />
                <p>{f.d}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="ir-panel ir-t-deep">
          <div className="ir-wrap">
            <SlideHead n="32" kicker="Para lá do Seed." title="Procuramos um parceiro estratégico," em="não apenas capital." />
            <div className="ir-split ir-split--even">
              <div>
                <ol className="ir-partner">
                  {PARTNER.map((p) => (
                    <li key={p} data-reveal>
                      <Star />
                      {p}
                    </li>
                  ))}
                </ol>
                <p className="ir-lede" data-reveal>
                  Para o parceiro certo, o valor estratégico pode superar largamente o investimento inicial.
                </p>
              </div>
              <SeriesAChecklist />
            </div>
          </div>
        </div>
      </Chapter>

      {/* ═════════ 18 · Fecho (33) ═════════ */}
      <section id="fecho" className="ir-close ir-t-ink" data-slides="33" data-nav="investimento" aria-labelledby="ir-close-h">
        <div className="ir-close-media">
          <Cine n={5} />
        </div>
        <div className="ir-close-shade" aria-hidden="true" />
        <div className="ir-wrap ir-close-in">
          <h2 id="ir-close-h" className="ir-close-h" data-reveal>
            Uma marca. <em>Milhares de criadores.</em> Milhões de histórias.
          </h2>
          <ul className="ir-close-pts">
            {CLOSING_POINTS.map((p) => (
              <li key={p} data-reveal>
                <Star />
                {p}
              </li>
            ))}
          </ul>
          <p className="ir-close-sig" data-reveal>
            DARE TO BE OVER IT.
          </p>
          <div className="ir-close-ctas" data-reveal>
            <Link to={CONTACT} className="ir-btn ir-btn--solid">
              Pedir a apresentação completa
            </Link>
            <Link to={CONTACT} className="ir-btn ir-btn--line">
              Marcar reunião com o Martim
            </Link>
            <Link to="/watch" className="ir-btn-link">
              Ver os filmes em OVER IT Watch →
            </Link>
          </div>
          <img className="ir-close-still" src={assetUrl(IMG.closing)} alt="Criador OVER IT no estúdio de gravação" loading="lazy" data-reveal />
        </div>
      </section>

      {/* ═════════ 19 · Anexos · Riscos e Fontes (36, 37 + 34, 35) ═════════ */}
      <Chapter id="anexos" slides="36,37" nav="anexos" theme="white" num="19" label="Anexos">
        <div className="ir-wrap">
          <nav className="ir-annex-nav" aria-label="Anexos" data-reveal>
            {[
              ['a1', 'A1 · Utilização dos fundos'],
              ['a2', 'A2 · Economia unitária'],
              ['a3', 'A3 · Riscos e mitigação'],
              ['a4', 'A4 · Fontes e notas'],
            ].map(([id, l]) => (
              <a key={id} href={`#${id}`} onClick={(e) => (e.preventDefault(), scrollToId(id))}>
                {l}
              </a>
            ))}
          </nav>
          <div id="a3" className="ir-sub">
            <SlideHead n="A3" kicker="Anexo A3 · Riscos e mitigação" title="Riscos identificados e como os mitigamos." />
            <ol className="ir-risks">
              {RISKS.map(([r, m], i) => (
                <li key={r} data-reveal style={v({ '--d': i % 4 })}>
                  <span className="ir-risk-n">{String(i + 1).padStart(2, '0')}</span>
                  <p className="ir-risk-r">{r}</p>
                  <span className="ir-risk-arrow" aria-hidden="true" />
                  <p className="ir-risk-m">{m}</p>
                </li>
              ))}
            </ol>
          </div>
          <div id="a4" className="ir-sub ir-mt">
            <SlideHead n="A4" kicker="Anexo A4 · Fontes e notas" title="Fontes e notas." />
            <ol className="ir-sources">
              {SOURCES.map((s, i) => (
                <li key={i} id={`fonte-${i + 1}`} data-reveal>
                  <span className="ir-sources-n">[{i + 1}]</span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
            <p className="ir-disclaimer" data-reveal>
              {DISCLAIMER}
            </p>
          </div>
        </div>
      </Chapter>
    </div>
  )
}

/* Slide 4 · illustrative stacked bar (fills segment by segment) */
function ModelBar() {
  const ref = useRef<HTMLDivElement>(null)
  useScrollProgress(ref, 'enter')
  const total = MODEL_BAR.reduce((a, b) => a + b.n, 0)
  return (
    <div ref={ref} className="ir-mbar3" data-testid="model-bar">
      <p className="ir-mini">
        <Badge>Ilustrativo</Badge> candeeiro de edição limitada, 1.000 unidades a 125 €, receita sem IVA
      </p>
      <div className="ir-mbar3-bar">
        {MODEL_BAR.map((m, i) => (
          <span key={m.k} className={`ir-mbar3-seg ir-u${i}`} style={v({ '--w': m.n / total, '--j': i })} />
        ))}
      </div>
      <dl className="ir-mbar3-vals">
        {MODEL_BAR.map((m, i) => (
          <div key={m.k}>
            <dt>
              <span className={`ir-sw ir-u${i}`} />
              {m.k}
            </dt>
            <dd>
              <Count value={m.v} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

