import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { assetUrl } from '../../utils/assetUrl'
import './investors.css'

/*
 * OVER IT — Relações com Investidores (/investors).
 * Every figure, name and claim below is taken from the Seed pitch deck brief
 * (over-it-brand-assets/investors/BRIEF.md). Portuguese copy and number formatting as in the deck.
 */

const IMG = {
  hero: assetUrl('/images/investors/investors-hero-cover.jpg'),
  founder: assetUrl('/images/investors/investors-founder-portrait.jpg'),
  fashion: assetUrl('/images/investors/investors-fashion-first.jpg'),
  leather: assetUrl('/images/investors/investors-leather-detail.jpg'),
  book: assetUrl('/images/overit-brand/book-open-coffee-table.jpg'),
  lamp: assetUrl('/images/overit-brand/ceramic-eye-table-lamp.jpg'),
}

const NAV = [
  { id: 'visao', label: 'Visão' },
  { id: 'numeros', label: 'Números-chave' },
  { id: 'estrategia', label: 'Estratégia' },
  { id: 'modelo', label: 'Modelo' },
  { id: 'financeiros', label: 'Financeiros' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'ronda', label: 'Ronda' },
  { id: 'fundador', label: 'Fundador' },
  { id: 'contacto', label: 'Contacto' },
]

/* ——— helpers ——— */

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(history.state, '', `#${id}`)
}

function Anchor({ to, className, children }: { to: string; className?: string; children: ReactNode }) {
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToId(to)
  }
  return (
    <a href={`#${to}`} className={className} onClick={onClick}>
      {children}
    </a>
  )
}

function Head({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="ir-head">
      <div>
        <p className="ir-label">{label}</p>
        <h2 className="ir-h2 ir-serif">{title}</h2>
      </div>
      {children ? <div className="ir-p">{children}</div> : null}
    </header>
  )
}

function BlockHead({ label, title, aside }: { label: string; title: ReactNode; aside?: ReactNode }) {
  return (
    <div className="ir-block-head">
      <div>
        <p className="ir-label">{label}</p>
        <h3 className="ir-h3 ir-serif">{title}</h3>
      </div>
      {aside}
    </div>
  )
}

interface BarRow {
  label: ReactNode
  sub?: ReactNode
  value: number
  display: string
  soft?: boolean
}

/** Minimal inline-SVG horizontal bars; labels are the deck's own strings. */
function Bars({ rows, max, label }: { rows: BarRow[]; max?: number; label: string }) {
  const m = max ?? Math.max(...rows.map((r) => r.value))
  return (
    <figure className="ir-bars" aria-label={label}>
      {rows.map((r, i) => {
        const pct = Math.max(0.6, (r.value / m) * 100)
        return (
          <div className="ir-bars-row" key={i}>
            <div className="ir-bars-top">
              <span>
                {r.label}
                {r.sub ? <span className="ir-bars-sub">{r.sub}</span> : null}
              </span>
              <span>{r.display}</span>
            </div>
            <svg viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true">
              <rect className="track" x="0" y="0" width="100" height="10" />
              <rect className={r.soft ? 'val val--soft' : 'val'} x="0" y="0" width={pct} height="10">
                <title>{r.display}</title>
              </rect>
            </svg>
          </div>
        )
      })}
    </figure>
  )
}

function Table({ children, min = true, stack = false }: { children: ReactNode; min?: boolean; stack?: boolean }) {
  return (
    <div className="ir-tablewrap" role="region" tabIndex={0} aria-label="Tabela">
      <table className={`ir-table${min ? ' ir-table--min' : ''}${stack ? ' ir-table--stack' : ''}`}>{children}</table>
    </div>
  )
}

/* ——— data (deck) ——— */

const KEY_FIGURES = [
  { n: '104', t: 'colaborações no primeiro ano', s: 'Dois lançamentos por semana' },
  { n: '1.825', t: 'teto anual de colaborações', s: 'a partir do 6.º ano (5/dia)' },
  { n: '5,98 M€', t: 'faturação do 1.º ano', s: 'cenário base · simulação antes de impostos' },
  { n: '30,4%', t: 'margem de contribuição', s: 'nos quatro cenários' },
  { n: '≥50%', t: 'da receita de produto', s: 'vem da coleção própria OVER IT' },
  { n: '600.000 €', t: 'ronda Seed por 40%', s: 'o fundador mantém 60%' },
  { n: '1,5 M€', t: 'valorização post-money', s: '1.500.000 € · termos propostos' },
  { n: '12 meses', t: 'para provar o modelo', s: 'horizonte da ronda Seed' },
]

const TIMELINE = [
  ['2012', 'Cria a OVER IT aos 15 anos'],
  ['2013', 'A entrevista na RTP torna-se viral [1]'],
  ['2015', 'A marca para'],
  ['2024', 'Um reel leva a história a mais de 1 M de pessoas'],
  ['2026', 'Relançamento como marca criativa global'],
]

const BENCHMARKS = [
  ['Nude Project', '≈26 M€', '2023', '2 fundadores + comunidade', 'Marca própria'],
  ['Michael Jordan × Nike', '7,03 mil M$', 'AF2026', '1 atleta', 'Marca da Nike'],
  ['Kanye West × adidas', '1,2+ mil M€', '2022', '1 artista', 'Marca da adidas'],
  ['Fanatics', '8,1 mil M$', '2024', 'Ligas e equipas', 'Marcas licenciadas'],
]

const PHASES = [
  { f: 'Fase I', t: 'Prova de conceito', d: 'Validar o modelo de negócio', v: '5–15 M€' },
  { f: 'Fase II', t: 'Expansão global', d: 'Escalar a infraestrutura criativa', v: '100 M€+' },
  { f: 'Fase III', t: 'Ambição de longo prazo', d: 'Construir uma marca global de consumo cultural', v: '1.000 M€+', note: 'ambição, não previsão' },
]

const ENGINE = [
  ['01', 'O criador', 'Pessoa, história, comunidade'],
  ['02', 'A ideia', 'Conceito criativo, cocriado'],
  ['03', 'O produto', 'Prototipagem e fabrico'],
  ['04', 'O documentário', 'Um filme sobre o processo criativo'],
  ['05', 'O lançamento', 'Mobilização orgânica da comunidade'],
  ['→', 'O catálogo', 'Continua a receber novas audiências'],
]

const WHY = [
  ['01', 'Zero investimento inicial', 'A OVER IT financia produto, produção e lançamento.'],
  ['02', 'Total liberdade criativa', 'A direção criativa aprova cada projeto.'],
  ['03', 'Um documentário original', 'Um filme sobre a sua história e processo.'],
  ['04', 'Royalties por cada unidade', 'Ganho real, alinhado com as vendas. +10% de royalties por referenciação (ex.: 3 × 30.000 € de royalties = 9.000 €).'],
]

const FIVE_ASSETS = [
  ['1', 'Documentário original', '1 por colaboração'],
  ['2', 'Dezenas de conteúdos digitais', '10 reels e Shorts · 5 peças de fotografia e grafismo · 3 posts collab · 10 stories'],
  ['3', 'Livro individual', ''],
  ['4', 'Edição coletiva', 'Livro de mesa · mínimo de 2.500 · 60 € PVP'],
  ['5', 'Coleção de vestuário', 'Casacos, sweatshirts, t-shirts'],
]

const AUDIENCE = [
  ['Documentários originais', '104'],
  ['Reels, TikToks e Shorts', '1.040'],
  ['Stories de lançamento', '1.040'],
  ['Fotografia e grafismo', '520'],
  ['Posts colaborativos', '312'],
]

const TIERS = [
  { t: 'Estrelas', p: '12,5%', n: '13', d: 'Grande alcance, trazem atenção e tráfego.' },
  { t: 'Ícones culturais', p: '25%', n: '26', d: 'Definiram uma geração: significado e legado.' },
  { t: 'Líderes de nicho', p: '62,5%', n: '65', d: 'Referências numa comunidade especializada: fidelidade.' },
]

const MOATS = [
  ['Processo', '1', 'processo: produto, conteúdo, distribuição e vendas internamente'],
  ['Catálogo', '5.356', 'ligações de promoção cruzada num ano de lançamentos'],
  ['Marca', '≥50%', 'da receita de produto vem da marca própria, não de licenças'],
  ['Rede', '1 → 3', 'cada criador pode convidar mais três; ≤15% peso máximo de um único criador'],
]

const THEMES = [
  'Literatura', 'Fashion Nosso', 'Underground Europeu', 'Movimento e Estilo de Vida', 'Berlim Industrial', 'O Regresso', 'Skate e Surf',
  'Identidade Portuguesa', 'Pessoas', 'Cultura Alternativa', 'Liberdade de Expressão', 'Gerações Portuguesas', 'Empreendedorismo', 'Desportos',
  'Berlim Underground', 'Comunidades Eletrónicas', 'Artes', 'Cidades e Países', 'Arte Contemporânea', 'Música', 'Portugal Criativo', 'Design',
  'Cultura Lusófona', 'Fotógrafos',
]

const COLLAB_ECON = [
  { p: 'Candeeiro de edição limitada', base: '1.000 unidades · 125 € PVP', rev: '101.626 €', fab: '25.000 €', cri: '30.000 €', mar: '46.626 €' },
  { p: 'Livro de mesa', base: 'mínimo 2.500 exemplares · 60 € PVP', rev: '125.000 €', fab: '37.500 €', cri: '25.000 €', mar: '62.500 €' },
  { p: 'Roupa de colaboração', base: 'mínimo 2.000 unidades · 50 € PVP · sweats, t-shirts, meias, chapéus', rev: '81.300 €', fab: '24.000 €', cri: '13.820 €', mar: '43.480 €' },
]

const BREAKOUT = [
  ['Líderes de nicho', '400', '65', '1.341.500 €'],
  ['Ícones culturais', '800', '26', '1.033.500 €'],
  ['Estrelas', '2.000', '13', '1.221.000 €'],
]

const SCENARIOS: { s: string; v: number; rev: string; ebitda: string; m: string }[] = [
  { s: 'Adverso¹', v: 2.99, rev: '2,99 M€', ebitda: '459 mil €', m: '15,3%' },
  { s: 'Base', v: 5.98, rev: '5,98 M€', ebitda: '1,27 M€', m: '21,2%' },
  { s: 'Aceleração', v: 11.96, rev: '11,96 M€', ebitda: '2,88 M€', m: '24,1%' },
  { s: 'Excecional', v: 14.95, rev: '14,95 M€', ebitda: '3,64 M€', m: '24,4%' },
]

const FIVE_YEARS: { y: string; c: string; v: number; d: string }[] = [
  { y: 'Ano 1', c: '104', v: 5.98, d: '5,98 M€' },
  { y: 'Ano 2', c: '208', v: 11.96, d: '11,96 M€' },
  { y: 'Ano 3', c: '416', v: 23.91, d: '23,91 M€' },
  { y: 'Ano 4', c: '832', v: 47.83, d: '47,83 M€' },
  { y: 'Ano 5', c: '1.664', v: 95.65, d: '95,65 M€' },
]

const TRAJECTORY: { y: string; v: number; d: string; r: string }[] = [
  { y: 'Ano 1', v: 104, d: '104', r: '≈0,3/dia' },
  { y: 'Ano 2', v: 208, d: '208', r: '≈0,6/dia' },
  { y: 'Ano 3', v: 416, d: '416', r: '≈1,1/dia' },
  { y: 'Ano 4', v: 832, d: '832', r: '≈2,3/dia' },
  { y: 'Ano 5', v: 1664, d: '1.664', r: '≈4,6/dia' },
  { y: 'Ano 6+', v: 1825, d: '1.825', r: '5/dia, teto' },
]

const UNIT = [
  ['T-shirt', '50 €', '34,55 €', '12 €', '6,91 €', '45,3%'],
  ['Sweatshirt', '65 €', '52,85 €', '22 €', '10,57 €', '38,4%'],
  ['Casaco', '100 €', '81,30 €', '40 €', '16,26 €', '30,8%'],
  ['Livro de mesa', '60 €', '50 €', '15 €', '10 €', '50,0%'],
  ['Candeeiro', '125 €', '101,63 €', '25 €', '30 €', '45,9%'],
]

const MARGIN: { l: string; v: number; d: string; strong?: boolean }[] = [
  { l: 'Fabrico e inbound', v: 41.1, d: '41,1%' },
  { l: 'Royalties', v: 10.0, d: '10,0%' },
  { l: 'Logística e distribuição', v: 8.0, d: '8,0%' },
  { l: 'Publicidade paga (coleção própria)', v: 5.0, d: '5,0%' },
  { l: 'Pagamentos', v: 3.0, d: '3,0%' },
  { l: 'Devoluções e perdas', v: 2.0, d: '2,0%' },
  { l: 'Comissões de referenciação', v: 0.5, d: '0,5%' },
  { l: 'Margem de contribuição', v: 30.4, d: '30,4%', strong: true },
]

const HUBS = {
  europa: [
    ['Lisboa', 'sede'],
    ['Amesterdão', 'eletrónica'],
    ['Paris', 'moda'],
    ['Berlim', 'techno'],
    ['Londres', 'música'],
  ],
  eua: [
    ['Nova Iorque', 'moda · arte · street'],
    ['Los Angeles', 'entretenimento'],
    ['Miami', 'cultura latina · arte'],
  ],
}

const MILESTONES = [
  ['Pré-lançamento', '16+', 'Preparar o motor', '16+ colaborações acumuladas; 16+ em preparação'],
  ['T1', '26', 'Provar a execução', ''],
  ['T2', '52', 'Provar o efeito cumulativo', ''],
  ['T3', '78', 'Provar a tração internacional', ''],
  ['T4', '104', 'Preparar a expansão', ''],
]

const KPIS = [
  ['Escala', '104', 'colaborações'],
  ['Finanças', '5–15 M€', 'intervalo de faturação da fase I'],
  ['Marca', '≥50%', 'da coleção própria'],
  ['Comunidade', '≥25%', 'clientes recorrentes'],
]

const TERMS = [
  ['Investimento', '600.000 €', 'esta ronda'],
  ['Participação', '40%', 'o fundador mantém 60%'],
  ['Valorização post-money', '1.500.000 €', ''],
  ['Valorização pre-money', '900.000 €', ''],
  ['Horizonte', '12 meses', ''],
]

const FUNDS: { l: string; v: number; d: string; p: string }[] = [
  { l: 'Equipa audiovisual e produções', v: 191200, d: '191.200 €', p: '31,9%' },
  { l: 'Stock inicial e fabrico', v: 180000, d: '180.000 €', p: '30,0%' },
  { l: 'Direção criativa', v: 70000, d: '70.000 €', p: '11,7%' },
  { l: 'Desenvolvimento de produto e operação', v: 55000, d: '55.000 €', p: '9,2%' },
  { l: 'Reserva de tesouraria', v: 50000, d: '50.000 €', p: '8,3%' },
  { l: 'E-commerce e marketing', v: 30000, d: '30.000 €', p: '5,0%' },
  { l: 'Equipamentos e preparação', v: 23800, d: '23.800 €', p: '4,0%' },
]

const RISKS = [
  ['Dependência de personalidades', 'Mínimo de 50% da receita na coleção própria'],
  ['Atraso na Série A', 'Crescimento financiado pelas vendas ou ronda intermédia'],
  ['Custos de produção internacional', 'Agrupamento de deslocações e captação local'],
  ['Baixa conversão de alcance em vendas', 'Medição por colaborador, produto e comunidade'],
  ['Complexidade industrial', 'Desenvolvimento antecipado e fornecedores especializados'],
  ['Insuficiência de tesouraria', 'Controlo semanal, reserva mínima e financiamento de produção'],
  ['Dificuldade de contratação de criadores', 'Carteira alargada de nomes-alvo e programa de referenciação'],
  ['Excesso de inventário', 'Tiragens faseadas e reposições orientadas pela procura'],
  ['Complexidade editorial', 'Edições individuais ou coletivas e reaproveitamento das captações'],
  ['Propriedade intelectual', 'Contratos e licenciamento de obras, arquivos e imagem'],
  ['Dispersão da gestão', 'Liderança executiva dedicada e responsabilidades claras'],
  ['Risco reputacional', 'Seleção criteriosa, cláusulas contratuais e diversificação'],
  ['Saturação das audiências', 'Diversificação de nichos, mercados e disciplinas'],
]

const DOCS = [
  ['01', 'Visão', 'visao'],
  ['02', 'Oportunidade', 'oportunidade'],
  ['03', 'Motor', 'motor'],
  ['04', 'Economia', 'financeiros'],
  ['05', 'Escala', 'escala'],
  ['06', 'Investimento', 'ronda'],
  ['A1', 'Anexo · Utilização dos fundos', 'fundos'],
  ['A2', 'Anexo · Economia unitária', 'unitaria'],
  ['A3', 'Anexo · Riscos', 'riscos'],
  ['A4', 'Anexo · Fontes', 'fontes'],
]

const SOURCES = [
  '[1] Correio da Manhã, 23 mai 2013',
  '[2] NIKE FY2026 results, 30 jun 2026 (Jordan Brand 7.034 M$)',
  '[3] adidas 2023 results (Yeezy 2022 1.200+ M€)',
  '[4] Forbes España, 25 jan 2024 (Nude Project 26+ M€ em 2023)',
  '[5] adidas terminates partnership with Ye, 25 out 2022',
  '[6] Fanatics financiamento (700 M$ a 31 mil M$, dez 2022)',
  '[7] Fanatics — Our history',
  '[8] Sportico, 23 jan 2025 (Fanatics 8,1 mil M$ 2024)',
]

/* ——— page ——— */

export default function InvestorsPage() {
  const [active, setActive] = useState<string>('')
  const barRef = useRef<HTMLUListElement>(null)
  const { hash } = useLocation()

  // Deep link to a section (/investors#ronda) once the page has rendered.
  useEffect(() => {
    const id = hash.replace(/^#/, '')
    if (!id) return
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 60)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Highlight the section currently in view.
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (vis[0]) setActive(vis[0].target.id)
      },
      { rootMargin: '-120px 0px -55% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [])

  // Keep the active tab visible inside the horizontally-scrolling bar (mobile).
  useEffect(() => {
    const ul = barRef.current
    const a = ul?.querySelector<HTMLElement>(`a[href="#${active}"]`)
    if (!ul || !a) return
    const left = a.offsetLeft - ul.clientWidth / 2 + a.clientWidth / 2
    ul.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
  }, [active])

  return (
    <div className="ir" id="top">
      {/* ——— HERO ——— */}
      <section className="ir-hero" aria-labelledby="ir-title">
        <img src={IMG.hero} alt="" fetchPriority="high" />
        <div className="ir-wrap ir-hero-inner">
          <p className="ir-label">OVER IT · Relações com Investidores · Seed</p>
          <h1 id="ir-title" className="ir-serif">Dare to be OVER IT.</h1>
          <p className="ir-hero-thesis">Uma marca. Milhares de criadores. Milhões de histórias.</p>
          <div className="ir-hero-figs">
            <div>
              <span className="ir-serif">104</span>
              <span className="ir-cap">colaborações no primeiro ano</span>
            </div>
            <div>
              <span className="ir-serif">1.825</span>
              <span className="ir-cap">teto anual a partir do 6.º ano</span>
            </div>
            <div>
              <span className="ir-serif">12 meses</span>
              <span className="ir-cap">para provar o modelo</span>
            </div>
          </div>
          <div className="ir-ctas">
            <Anchor to="numeros" className="ir-btn ir-btn--light">Ver números-chave</Anchor>
            <Anchor to="ronda" className="ir-btn ir-btn--ghost">A ronda Seed</Anchor>
          </div>
        </div>
      </section>

      {/* ——— ANCHOR BAR ——— */}
      <nav className="ir-bar" aria-label="Secções da página de investidores">
        <div className="ir-wrap">
          <ul ref={barRef}>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault()
                    setActive(n.id)
                    scrollToId(n.id)
                  }}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ——— KEY FIGURES ——— */}
      <section id="numeros" className="ir-sec" aria-labelledby="h-numeros">
        <div className="ir-wrap">
          <header className="ir-head">
            <div>
              <p className="ir-label">Números-chave</p>
              <h2 id="h-numeros" className="ir-h2 ir-serif">Provar o modelo em 12 meses.</h2>
            </div>
            <p className="ir-p ir-muted">
              Simulação antes de impostos. As projeções são ilustrativas e não estão validadas comercialmente.
            </p>
          </header>
          <div className="ir-figs">
            {KEY_FIGURES.map((f) => (
              <div className="ir-fig" key={f.t}>
                <span className="ir-serif">{f.n}</span>
                <p>{f.t}</p>
                <small>{f.s}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ——— VISION & FOUNDER STORY ——— */}
      <section id="visao" className="ir-sec ir-sec--soft" aria-labelledby="h-visao">
        <div className="ir-wrap">
          <Head label="Visão · A tese" title={<span id="h-visao">O Martim criou a OVER IT aos 15 anos. Catorze anos depois, regressa para a levar ao mundo.</span>} />

          <div className="ir-split ir-split--wide">
            <figure style={{ margin: 0 }}>
              <img className="ir-img ir-img--portrait" src={IMG.founder} alt="Martim Neves, fundador da OVER IT, retrato a preto e branco" loading="lazy" />
              <figcaption className="ir-cap">Martim Neves · cofundador do FHP Group</figcaption>
            </figure>
            <div>
              <ol className="ir-tl">
                {TIMELINE.map(([y, t]) => (
                  <li key={y}>
                    <b>{y}</b>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
              <div className="ir-cols ir-cols--2" style={{ marginTop: 40 }}>
                <div>
                  <span className="ir-big">6,8 M+</span>
                  <p className="ir-note" style={{ marginTop: 8 }}>
                    visualizações em duas versões · vídeo YouTube 2013: 3.230.401 (versão curta 1:41) + 3.643.056 (versão longa 7:09)
                  </p>
                </div>
                <div>
                  <span className="ir-big">+1 M · 50 mil</span>
                  <p className="ir-note" style={{ marginTop: 8 }}>
                    visualizações · gostos — reel Instagram 2024, viral várias vezes no Instagram e TikTok
                  </p>
                </div>
              </div>
              <blockquote className="ir-quote" style={{ marginTop: 48 }}>
                “A primeira história foi a minha. As próximas pertencem ao mundo. Desta vez, a história não será só minha.”
                <footer>Martim Neves · cofundador do FHP Group</footer>
              </blockquote>
            </div>
          </div>

          {/* Opportunity (s3) */}
          <div id="oportunidade" className="ir-block ir-sub">
            <BlockHead label="Oportunidade" title="Uma personalidade já gera milhares de milhões em vendas." />
            <p className="ir-p" style={{ margin: '20px 0 24px' }}>
              Milhares de criadores numa marca própria: o quadrante em aberto.
            </p>
            <Table>
              <thead>
                <tr>
                  <th scope="col">Referência</th>
                  <th scope="col" className="r">Receita anual</th>
                  <th scope="col">Ano</th>
                  <th scope="col">Quem</th>
                  <th scope="col">Marca</th>
                </tr>
              </thead>
              <tbody>
                {BENCHMARKS.map((b) => (
                  <tr key={b[0]}>
                    <th scope="row">{b[0]}</th>
                    <td className="r ir-serif" style={{ fontSize: 17 }}>{b[1]}</td>
                    <td>{b[2]}</td>
                    <td>{b[3]}</td>
                    <td>{b[4]}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="ir-note" style={{ marginTop: 12 }}>Receita anual, moeda original, último ano disponível. Valores na moeda de cada empresa, não convertidos; os anos diferem. Fontes no anexo A4.</p>
          </div>

          {/* Three phases (s5) */}
          <div className="ir-block">
            <BlockHead label="Três fases" title="Da prova de conceito a uma marca global de consumo cultural de mil milhões." />
            <div className="ir-cols ir-cols--3" style={{ borderTop: 0 }}>
              {PHASES.map((p) => (
                <div key={p.f}>
                  <p className="ir-label">{p.f}</p>
                  <p className="ir-item-title">{p.t}</p>
                  <p className="ir-muted" style={{ margin: 0 }}>{p.d}</p>
                  <span className="ir-big" style={{ marginTop: 20 }}>{p.v}</span>
                  {p.note ? <p className="ir-note" style={{ marginTop: 6 }}><span className="ir-tag">{p.note}</span></p> : null}
                </div>
              ))}
            </div>
          </div>

          {/* Vision (s6) */}
          <div className="ir-block ir-split">
            <p className="ir-lede">
              As pessoas mais influentes do mundo construíram comunidades extraordinárias. Mas a maioria não tem a infraestrutura para transformar a sua criatividade em negócios de consumo relevantes.
            </p>
            <div className="ir-p">
              <p style={{ marginTop: 0 }}>
                Não estamos a construir uma marca que depende da influência. Estamos a construir uma marca que a multiplica.
              </p>
              <p>Cada colaboração cria produtos, conteúdo original, novos clientes e valor de marca a longo prazo.</p>
              <p style={{ marginBottom: 0 }}>A OVER IT está a construir essa infraestrutura sob uma marca global.</p>
            </div>
          </div>

          {/* Difference (s7) */}
          <div className="ir-block">
            <BlockHead label="A diferença" title="As marcas tradicionais alugam atenção. A OVER IT constrói ativos duradouros." />
            <div className="ir-compare" style={{ borderTop: 0 }}>
              <div>
                <p className="ir-label">Marcas tradicionais</p>
                <ul>
                  <li>As marcas pagam por atenção</li>
                  <li>Alugam audiências</li>
                  <li>As campanhas têm prazo de validade</li>
                  <li>Crescer exige mais publicidade</li>
                </ul>
              </div>
              <div>
                <p className="ir-label" style={{ color: '#111' }}>OVER IT</p>
                <ul>
                  <li>Criamos produtos com as pessoas que a comandam</li>
                  <li>Cada colaboração constrói ativos duradouros</li>
                  <li>Transformamos audiências numa base de clientes própria</li>
                  <li>O crescimento expande-se por uma rede criativa interligada</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— STRATEGY ——— */}
      <section id="estrategia" className="ir-sec" aria-labelledby="h-estrategia">
        <div className="ir-wrap">
          <Head label="Estratégia" title={<span id="h-estrategia">Moda primeiro. Cultura em todo o lado.</span>}>
            Uma marca global de moda alimentada pelas comunidades criativas do mundo. Construída em torno da liberdade de expressão individual, do empreendedorismo e do hustle.
          </Head>

          <div className="ir-split">
            <img className="ir-img ir-img--cover" src={IMG.fashion} alt="OVER IT — camisa de linho e telefone de disco verde, editorial da marca" loading="lazy" />
            <div>
              <span className="ir-big" style={{ fontSize: 'clamp(48px, 6vw, 88px)' }}>≥50%</span>
              <p className="ir-item-title" style={{ marginTop: 12 }}>A coleção própria é o núcleo: pelo menos metade da receita de produto.</p>
              <p className="ir-p ir-muted">
                ≥50% da receita líquida de produto vem da coleção própria. Acessível. Distinta. Desejável.
              </p>
              <ul className="ir-chips" style={{ marginTop: 20 }}>
                {['Jeans', 'Denim', 'Casacos', 'Malhas', 'Camisas', 'Calças', 'Sweatshirts', 'T-shirts', 'Acessórios'].map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Engine (s9) */}
          <div id="motor" className="ir-block ir-sub">
            <BlockHead label="O motor de comércio criativo" title="Seis passos transformam uma história humana num produto." aside={<p className="ir-note" style={{ margin: 0 }}>Cada lançamento alimenta o catálogo.</p>} />
            <p className="ir-p ir-muted" style={{ margin: '20px 0 24px' }}>
              Verticalmente integrado: desenvolvimento de produto, prototipagem, fabrico, audiovisual, distribuição e vendas, tudo internamente.
            </p>
            <ol className="ir-steps">
              {ENGINE.map(([n, t, d]) => (
                <li key={t}>
                  <span className="ir-num">{n}</span>
                  <p className="ir-item-title">{t}</p>
                  <p className="ir-note" style={{ margin: 0 }}>{d}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Why creators (s10) */}
          <div className="ir-block">
            <BlockHead label="Porque os criadores escolhem a OVER IT" title="Sem custos à cabeça. Royalties por cada unidade." />
            <div className="ir-cols ir-cols--4" style={{ borderTop: 0 }}>
              {WHY.map(([n, t, d]) => (
                <div key={n}>
                  <span className="ir-num">{n}</span>
                  <p className="ir-item-title">{t}</p>
                  <p className="ir-note" style={{ margin: 0 }}>{d}</p>
                </div>
              ))}
            </div>
            <p className="ir-note" style={{ marginTop: 16 }}>Sem comissões multinível nem pagamentos pela simples adesão.</p>
          </div>

          {/* Creator network (s15) */}
          <div className="ir-block">
            <BlockHead label="Rede de criadores" title="As estrelas trazem atenção, os nichos trazem comunidades, os ícones trazem significado." />
            <p className="ir-p ir-muted" style={{ margin: '20px 0 24px' }}>Seis áreas: música, moda, desporto, arte, design e empreendedorismo.</p>
            <div className="ir-cols ir-cols--3" style={{ borderTop: 0 }}>
              {TIERS.map((t) => (
                <div key={t.t}>
                  <p className="ir-label">{t.t} · {t.p}</p>
                  <span className="ir-big" style={{ marginTop: 12 }}>{t.n}</span>
                  <p className="ir-note" style={{ marginTop: 8 }}>{t.d}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Defensibility (s18) */}
          <div className="ir-block">
            <BlockHead label="Defensibilidade" title="A barreira é o sistema: uma marca própria que nenhum criador controla sozinho." />
            <div className="ir-cols ir-cols--4" style={{ borderTop: 0 }}>
              {MOATS.map(([t, n, d]) => (
                <div key={t}>
                  <p className="ir-label">{t}</p>
                  <span className="ir-big" style={{ marginTop: 12 }}>{n}</span>
                  <p className="ir-note" style={{ marginTop: 8 }}>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ——— BUSINESS MODEL ——— */}
      <section id="modelo" className="ir-sec ir-sec--soft" aria-labelledby="h-modelo">
        <div className="ir-wrap">
          <Head label="Modelo de negócio" title={<span id="h-modelo">Cocriamos produtos com as pessoas que a cultura segue.</span>}>
            Elas recebem royalties. Nós ficamos com o cliente.
          </Head>

          <div className="ir-flow" role="group" aria-label="Criador, OVER IT, Cliente">
            <div className="ir-flow-node">
              <p className="ir-label">Criador</p>
              <p className="ir-item-title">História + comunidade</p>
              <ul>
                <li>Zero custos à cabeça</li>
                <li>Recebe € royalties por unidade</li>
              </ul>
            </div>
            <div className="ir-flow-arrow" aria-hidden="true">→</div>
            <div className="ir-flow-node ir-flow-node--core">
              <p className="ir-label">OVER IT</p>
              <p className="ir-item-title">Desenha, fabrica, filma e vende internamente</p>
              <ul>
                <li>Financia tudo à cabeça</li>
                <li>Fica com a margem, o cliente e os dados</li>
              </ul>
            </div>
            <div className="ir-flow-arrow" aria-hidden="true">→</div>
            <div className="ir-flow-node">
              <p className="ir-label">Cliente</p>
              <p className="ir-item-title">Compra nos canais próprios da OVER IT</p>
            </div>
          </div>

          <div className="ir-block" style={{ marginTop: 48 }}>
            <BlockHead
              label="Exemplo ilustrativo"
              title="Candeeiro edição limitada · 1.000 unidades a 125 €"
              aside={<span className="ir-tag">Ilustrativo</span>}
            />
            <p className="ir-note" style={{ margin: '16px 0 16px' }}>Receita sem IVA: 101.626 €</p>
            <div className="ir-stack" role="img" aria-label="Fabrico 25.000 €, Royalties do criador 30.000 €, Margem OVER IT 46.626 €">
              <span style={{ width: `${(25000 / 101626) * 100}%`, background: '#c9c9c9' }} />
              <span style={{ width: `${(30000 / 101626) * 100}%`, background: '#7a7a7a' }} />
              <span style={{ width: `${(46626 / 101626) * 100}%`, background: '#111' }} />
            </div>
            <div className="ir-legend">
              <div><i style={{ background: '#c9c9c9' }} />Fabrico <b className="ir-serif" style={{ fontSize: 18, marginLeft: 6 }}>25.000 €</b></div>
              <div><i style={{ background: '#7a7a7a' }} />Royalties do criador <b className="ir-serif" style={{ fontSize: 18, marginLeft: 6 }}>30.000 €</b></div>
              <div><i style={{ background: '#111' }} />Margem OVER IT <b className="ir-serif" style={{ fontSize: 18, marginLeft: 6 }}>46.626 €</b></div>
            </div>
            <p className="ir-note" style={{ marginTop: 16 }}>
              Exemplos ilustrativos (sem parceria acordada): Coffee book — Mendo Dornellas; Candeeiro — Artista de cerâmica; Calças de ganga com estampa — Gustavo Ribeiro.
            </p>
          </div>

          {/* One collaboration → five assets (s11) */}
          <div className="ir-block">
            <BlockHead label="Fontes de receita" title="Uma só captação gera cinco ativos permanentes." />
            <p className="ir-p ir-muted" style={{ margin: '20px 0 24px' }}>Uma colaboração: pessoa · história · criatividade.</p>
            <ol className="ir-steps">
              {FIVE_ASSETS.map(([n, t, d]) => (
                <li key={n}>
                  <span className="ir-num">{n}</span>
                  <p className="ir-item-title">{t}</p>
                  {d ? <p className="ir-note" style={{ margin: 0 }}>{d}</p> : null}
                </li>
              ))}
              <li>
                <span className="ir-num">=</span>
                <p className="ir-item-title">Audiência · Receita comercial · Património editorial</p>
                <p className="ir-note" style={{ margin: 0 }}>Valor de marca permanente.</p>
              </li>
            </ol>
            <p className="ir-note" style={{ marginTop: 16 }}>
              104 colaborações × 29 conteúdos = 3.016 conteúdos por ano · até 26 projetos editoriais por ano.
            </p>
          </div>

          {/* Audience (s17) + cumulative effect (s16) */}
          <div className="ir-block ir-split">
            <div>
              <BlockHead label="Audiência" title="104 colaborações geram 3.016 conteúdos por ano, sem publicidade paga." />
              <Table min={false}>
                <tbody>
                  {AUDIENCE.map(([l, v]) => (
                    <tr key={l}>
                      <th scope="row">{l}</th>
                      <td className="r ir-serif" style={{ fontSize: 17 }}>{v}</td>
                    </tr>
                  ))}
                  <tr className="ir-strong">
                    <th scope="row">Conteúdos e ativações por ano</th>
                    <td className="r ir-serif" style={{ fontSize: 17 }}>3.016</td>
                  </tr>
                </tbody>
              </Table>
              <p className="ir-note" style={{ marginTop: 12 }}>0 € de publicidade paga nas colaborações; os meios pagos vão para a coleção própria.</p>
            </div>
            <div>
              <BlockHead label="Efeito cumulativo" title="A rede cresce mais depressa do que o catálogo." aside={<span className="ir-tag">Ilustrativo</span>} />
              <span className="ir-big" style={{ fontSize: 'clamp(48px, 6vw, 88px)', marginTop: 24 }}>5.356</span>
              <p className="ir-p" style={{ marginTop: 8 }}>ligações possíveis com 104 lançamentos; n × (n − 1) ÷ 2.</p>
              <p className="ir-note">
                Cada novo lançamento faz crescer as visualizações dos anteriores. Oportunidades teóricas de promoção cruzada, não impressões nem vendas.
              </p>
            </div>
          </div>

          {/* Publishing (s13) + Art & design (s14) */}
          <div className="ir-block ir-split">
            <div>
              <img className="ir-img ir-img--cover" src={IMG.book} alt="Livro OVER IT aberto numa mesa de centro" loading="lazy" />
              <p className="ir-label" style={{ marginTop: 24 }}>OVER IT Publishing</p>
              <p className="ir-item-title">As colaborações tornam-se um livro: uma biblioteca de perspetivas humanas.</p>
              <p className="ir-note">
                Cidades/Países, Fotógrafos, Fashion Nosso, Pessoas, Desportos, Artes; edição anual. 60 € PVP por livro de mesa · tiragem mínima de 2.500 exemplares · 26 projetos editoriais por ano, no máximo. Livrarias · galerias · museus · concept stores · hotéis.
              </p>
            </div>
            <div>
              <img className="ir-img ir-img--cover" src={IMG.lamp} alt="Candeeiro de cerâmica com o olho OVER IT" loading="lazy" />
              <p className="ir-label" style={{ marginTop: 24 }}>Colecionáveis, arte &amp; design</p>
              <p className="ir-item-title">O criador escolhe o produto; o produto nunca limita o criador.</p>
              <p className="ir-note">
                <b className="ir-serif" style={{ fontSize: 20, color: '#111' }}>8%</b> da faturação do primeiro ano (cenário base): 463.725 € em arte, decoração e design · edições limitadas e numeradas. Fotógrafo, escritor, músico, artista visual. Fanatics levou a sua comunidade para os colecionáveis (Topps, 2021) [7].
              </p>
            </div>
          </div>

          {/* 104 collaborations (s19) */}
          <div className="ir-block">
            <BlockHead label="104 colaborações" title="Dois lançamentos por semana, organizados por temas." />
            <div className="ir-cols ir-cols--4" style={{ borderTop: 0 }}>
              {[
                ['13', 'arte, decoração e design'],
                ['26', 'livros de mesa'],
                ['65', 'moda e acessórios'],
                ['2', 'colaborações por semana, em 52 semanas'],
              ].map(([n, t]) => (
                <div key={t}>
                  <span className="ir-big">{n}</span>
                  <p className="ir-note" style={{ marginTop: 8 }}>{t}</p>
                </div>
              ))}
            </div>
            <p className="ir-label" style={{ margin: '28px 0 12px' }}>Temas (lista aberta)</p>
            <ul className="ir-chips">
              {THEMES.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ——— FINANCIALS ——— */}
      <section id="financeiros" className="ir-sec" aria-labelledby="h-financeiros">
        <div className="ir-wrap">
          <Head label="Destaques financeiros" title={<span id="h-financeiros">Sem custos à cabeça para o criador, a OVER IT fica com a maior fatia.</span>}>
            Simulações ilustrativas do pitch Seed. As projeções não estão validadas comercialmente.
          </Head>

          {/* s20 */}
          <BlockHead label="Economia por colaboração" title="Receita sem IVA, venda total, sem outros custos" aside={<span className="ir-tag">Ilustrativo</span>} />
          <Table>
            <thead>
              <tr>
                <th scope="col">Colaboração</th>
                <th scope="col" className="r">Receita</th>
                <th scope="col" className="r">Fabrico</th>
                <th scope="col" className="r">Criador</th>
                <th scope="col" className="r">Margem OVER IT</th>
              </tr>
            </thead>
            <tbody>
              {COLLAB_ECON.map((r) => (
                <tr key={r.p}>
                  <th scope="row">
                    {r.p}
                    <span className="ir-bars-sub" style={{ fontWeight: 400, maxWidth: 280 }}>{r.base}</span>
                  </th>
                  <td className="r">{r.rev}</td>
                  <td className="r">{r.fab}</td>
                  <td className="r">{r.cri}</td>
                  <td className="r" style={{ fontWeight: 600 }}>{r.mar}</td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* s21 */}
          <div className="ir-block">
            <BlockHead label="Breakout" title="3.596.000 € potencial do primeiro ano nos três níveis" />
            <Table>
              <thead>
                <tr>
                  <th scope="col">Nível</th>
                  <th scope="col" className="r">Unidades / parceria</th>
                  <th scope="col" className="r">Parcerias</th>
                  <th scope="col" className="r">Potencial</th>
                </tr>
              </thead>
              <tbody>
                {BREAKOUT.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td className="r">{r[1]}</td>
                    <td className="r">{r[2]}</td>
                    <td className="r">{r[3]}</td>
                  </tr>
                ))}
                <tr className="ir-strong">
                  <th scope="row">Total</th>
                  <td className="r" />
                  <td className="r">104</td>
                  <td className="r">3.596.000 €</td>
                </tr>
              </tbody>
            </Table>
            <p className="ir-note" style={{ marginTop: 12 }}>5× o volume de um lançamento de nicho com uma colaboração de estrela (2.000 ÷ 400).</p>
          </div>

          {/* s22 */}
          <div className="ir-block">
            <BlockHead label="Aquisição e retenção" title="A métrica decisiva: transformar o fã de um criador num cliente recorrente da OVER IT." />
            <div className="ir-cols ir-cols--4" style={{ borderTop: 0 }}>
              <div>
                <p className="ir-label">Visitas · cenário base</p>
                <span className="ir-big" style={{ marginTop: 10 }}>4,10 M</span>
                <p className="ir-note" style={{ marginTop: 8 }}>com 2,5% de conversão (base). 1,5% → 6,83 M visitas · 3,5% → 2,93 M.</p>
              </div>
              <div>
                <p className="ir-label">Encomendas por ano</p>
                <span className="ir-big" style={{ marginTop: 10 }}>102.457</span>
                <p className="ir-note" style={{ marginTop: 8 }}>4,10 M visitas × 2,5% conversão</p>
              </div>
              <div>
                <p className="ir-label">Produtos vendidos</p>
                <span className="ir-big" style={{ marginTop: 10 }}>122.948</span>
                <p className="ir-note" style={{ marginTop: 8 }}>× 1,2 por encomenda</p>
              </div>
              <div>
                <p className="ir-label">Clientes recorrentes</p>
                <span className="ir-big" style={{ marginTop: 10 }}>≥25%</span>
                <p className="ir-note" style={{ marginTop: 8 }}>objetivo de retenção do primeiro ano</p>
              </div>
            </div>
          </div>

          {/* s23 */}
          <div className="ir-block">
            <BlockHead label="Cenários do 1.º ano" title="Simulação antes de impostos" aside={<span className="ir-tag">30,4% margem de contribuição nos quatro cenários</span>} />
            <div className="ir-split" style={{ marginTop: 24 }}>
              <Table min={false}>
                <thead>
                  <tr>
                    <th scope="col">Cenário</th>
                    <th scope="col" className="r">Faturação</th>
                    <th scope="col" className="r">EBITDA</th>
                    <th scope="col" className="r">Margem</th>
                  </tr>
                </thead>
                <tbody>
                  {SCENARIOS.map((r) => (
                    <tr key={r.s} className={r.s === 'Base' ? 'ir-strong' : undefined}>
                      <th scope="row">{r.s}</th>
                      <td className="r">{r.rev}</td>
                      <td className="r">{r.ebitda}</td>
                      <td className="r">{r.m}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <p className="ir-note" style={{ marginTop: 12 }}>¹ Adverso: menos 50% de volume comercial. Aceleração e Excecional: 2× e 2,5× o volume base.</p>
              <Bars
                label="Faturação do primeiro ano por cenário"
                rows={SCENARIOS.map((r) => ({ label: r.s, sub: `EBITDA ${r.ebitda} (${r.m})`, value: r.v, display: r.rev, soft: r.s !== 'Base' }))}
              />
            </div>
          </div>

          {/* s27 */}
          <div className="ir-block">
            <BlockHead label="Potencial a cinco anos" title="16× faturação do 5.º ano face ao 1.º" aside={<span className="ir-tag">Ilustrativo</span>} />
            <div className="ir-split" style={{ marginTop: 24 }}>
              <Table min={false}>
                <thead>
                  <tr>
                    <th scope="col">Ano</th>
                    <th scope="col" className="r">Colaborações</th>
                    <th scope="col" className="r">Faturação</th>
                  </tr>
                </thead>
                <tbody>
                  {FIVE_YEARS.map((r) => (
                    <tr key={r.y}>
                      <th scope="row">{r.y}</th>
                      <td className="r">{r.c}</td>
                      <td className="r">{r.d}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <p className="ir-note" style={{ marginTop: 12 }}>Nota: produtividade comercial constante por colaboração, incl. coleção própria; efeito de catálogo não modelado separadamente; não validado comercialmente.</p>
              <Bars
                label="Potencial de faturação a cinco anos (ilustrativo)"
                rows={FIVE_YEARS.map((r) => ({ label: r.y, sub: `${r.c} colab.`, value: r.v, display: r.d }))}
              />
            </div>
          </div>

          {/* A2 */}
          <div id="unitaria" className="ir-block ir-sub">
            <BlockHead label="Anexo A2 · Economia unitária" title="Margem por produto" />
            <Table>
              <thead>
                <tr>
                  <th scope="col">Produto</th>
                  <th scope="col" className="r">PVP</th>
                  <th scope="col" className="r">Sem IVA</th>
                  <th scope="col" className="r">Fabrico</th>
                  <th scope="col" className="r">Royalties</th>
                  <th scope="col" className="r">Margem¹</th>
                </tr>
              </thead>
              <tbody>
                {UNIT.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    {r.slice(1).map((c, i) => (
                      <td key={i} className="r" style={i === 4 ? { fontWeight: 600 } : undefined}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </Table>
            <p className="ir-note" style={{ marginTop: 12 }}>¹ Após fabrico e royalties, antes de outros custos comerciais. T-shirt: metade das unidades com 30% de desconto. Custos sujeitos a orçamentos industriais.</p>
            <div style={{ marginTop: 48 }}>
              <p className="ir-label" style={{ marginBottom: 12 }}>Estrutura de margem consolidada</p>
              <Bars label="Estrutura de margem consolidada" max={100} rows={MARGIN.map((m) => ({ label: m.strong ? <b>{m.l}</b> : m.l, value: m.v, display: m.d, soft: !m.strong }))} />
            </div>
          </div>

          {/* s26 */}
          <div id="escala" className="ir-block ir-sub">
            <BlockHead label="Trajetória de escala" title="Provado o motor, as colaborações duplicam todos os anos até 1.664 no ano 5." />
            <div className="ir-split" style={{ marginTop: 24 }}>
              <Bars label="Colaborações por ano" rows={TRAJECTORY.map((r) => ({ label: r.y, sub: r.r, value: r.v, display: r.d, soft: r.y === 'Ano 6+' }))} />
              <div>
                <span className="ir-big" style={{ fontSize: 'clamp(48px, 6vw, 88px)' }}>3.224</span>
                <p className="ir-p" style={{ marginTop: 8 }}>colaborações nos primeiros cinco anos.</p>
                <p className="ir-note">Ano 6+: 1.825 colaborações (5/dia, teto).</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— Interlude ——— */}
      <div aria-hidden="true">
        <img className="ir-img" src={IMG.leather} alt="" loading="lazy" style={{ aspectRatio: '21 / 7', objectFit: 'cover' }} />
      </div>

      {/* ——— ROADMAP ——— */}
      <section id="roadmap" className="ir-sec" aria-labelledby="h-roadmap">
        <div className="ir-wrap">
          <Head label="Roadmap" title={<span id="h-roadmap">Construir em Portugal, validar na Europa, escalar nos Estados Unidos.</span>} />

          <div className="ir-cols ir-cols--3">
            <div>
              <span className="ir-num">1</span>
              <p className="ir-item-title">Portugal — Construir e validar</p>
              <p className="ir-note" style={{ margin: 0 }}>Moda · arte · hip-hop · street culture</p>
            </div>
            <div>
              <span className="ir-num">2</span>
              <p className="ir-item-title">Europa — Provar tração internacional</p>
            </div>
            <div>
              <span className="ir-num">3</span>
              <p className="ir-item-title">Estados Unidos — Escalar</p>
              <p className="ir-note" style={{ margin: 0 }}>Três Creative Hubs: Nova Iorque, Los Angeles, Miami (primeiro ano, 3.º trimestre: testar a procura).</p>
            </div>
          </div>

          {/* s24 */}
          <div className="ir-block">
            <BlockHead label="Infraestrutura global" title="Oito Creative Hubs, geridos a partir de Lisboa" />
            <div className="ir-split" style={{ marginTop: 8 }}>
              <div>
                <p className="ir-label" style={{ margin: '16px 0 0' }}>Europa · a base</p>
                <Table min={false}>
                  <tbody>
                    {HUBS.europa.map(([c, d]) => (
                      <tr key={c}>
                        <th scope="row" className="ir-serif" style={{ fontSize: 18 }}>{c}</th>
                        <td className="r ir-muted">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </div>
              <div>
                <p className="ir-label" style={{ margin: '16px 0 0' }}>Estados Unidos · a expansão</p>
                <Table min={false}>
                  <tbody>
                    {HUBS.eua.map(([c, d]) => (
                      <tr key={c}>
                        <th scope="row" className="ir-serif" style={{ fontSize: 18 }}>{c}</th>
                        <td className="r ir-muted">{d}</td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
                <p className="ir-note" style={{ marginTop: 16 }}>
                  Cada hub pode começar com duas pessoas. Lisboa mantém a direção criativa, o produto, a tecnologia e as finanças.
                </p>
              </div>
            </div>
          </div>

          {/* s31 */}
          <div className="ir-block">
            <BlockHead label="Marcos do primeiro ano" title="Colaborações acumuladas por trimestre" />
            <ol className="ir-steps ir-steps--5" style={{ marginBottom: 32 }}>
              {MILESTONES.map(([q, n, t, d]) => (
                <li key={q}>
                  <p className="ir-label">{q}</p>
                  <span className="ir-big" style={{ marginTop: 8 }}>{n}</span>
                  <p className="ir-item-title" style={{ fontSize: 17 }}>{t}</p>
                  {d ? <p className="ir-note" style={{ margin: 0 }}>{d}</p> : null}
                </li>
              ))}
            </ol>
            <p className="ir-label" style={{ marginBottom: 12 }}>Quatro frentes</p>
            <div className="ir-kpis">
              {KPIS.map(([l, n, t]) => (
                <div key={l}>
                  <p className="ir-label">{l}</p>
                  <span className="ir-serif">{n}</span>
                  <p className="ir-note" style={{ marginTop: 8, marginBottom: 0 }}>{t}</p>
                </div>
              ))}
            </div>
          </div>

          {/* s28 */}
          <div className="ir-block">
            <BlockHead label="Para além da moda" title="Moda: o núcleo, no plano." />
            <div className="ir-cols ir-cols--3" style={{ borderTop: 0 }}>
              <div>
                <p className="ir-label">Núcleo · no plano</p>
                <p className="ir-item-title">Moda</p>
              </div>
              <div>
                <p className="ir-label">Extensões</p>
                <p className="ir-item-title">Edição · Arte &amp; design</p>
              </div>
              <div>
                <p className="ir-label">Opções de longo prazo</p>
                <p className="ir-item-title">Media · Colecionáveis · Experiências</p>
                <p className="ir-note" style={{ margin: 0 }}>Não estão nas projeções a cinco anos.</p>
              </div>
            </div>
            <p className="ir-note" style={{ marginTop: 16 }}>
              Referência: Fanatics cresceu do e-commerce desportivo para colecionáveis (Topps, 2021), apostas &amp; gaming e eventos [7].
            </p>
          </div>

          {/* s32 */}
          <div className="ir-block ir-split">
            <div>
              <BlockHead label="Para além da Seed" title="Procuramos um parceiro estratégico, não apenas capital." />
              <ul className="ir-tl" style={{ borderTop: 0 }}>
                {['Acelerar a expansão para os EUA', 'Abrir portas a criadores e parceiros', 'Ajudar a construir o negócio à escala'].map((t) => (
                  <li key={t} style={{ gridTemplateColumns: '24px 1fr' }}>
                    <b>—</b>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <BlockHead label="Série A condicionada ao desempenho" title="Dimensão e calendário definidos pelos resultados." />
              <ul className="ir-tl" style={{ borderTop: 0 }}>
                {['104 colaborações entregues', '≥50% da coleção própria', '≥25% de clientes recorrentes', 'Procura validada nos EUA'].map((t) => (
                  <li key={t} style={{ gridTemplateColumns: '24px 1fr' }}>
                    <b>✓</b>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ——— SEED ROUND ——— */}
      <section id="ronda" className="ir-sec ir-sec--soft" aria-labelledby="h-ronda">
        <div className="ir-wrap">
          <Head label="A ronda Seed" title={<span id="h-ronda">Procuramos 600.000 € por 40% para provar o modelo em 12 meses.</span>}>
            Estrutura simplificada: fundador 60%, investidores Seed 40%.
          </Head>

          <div className="ir-split">
            <div>
              <BlockHead label="Termos" title="Termos propostos, sujeitos a negociação" />
              <Table min={false}>
                <tbody>
                  {TERMS.map(([l, v, n]) => (
                    <tr key={l}>
                      <th scope="row">
                        {l}
                        {n ? <span className="ir-bars-sub" style={{ fontWeight: 400 }}>{n}</span> : null}
                      </th>
                      <td className="r ir-serif" style={{ fontSize: 22 }}>{v}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              <div style={{ marginTop: 24 }}>
                <p className="ir-label" style={{ marginBottom: 8 }}>Estrutura do capital</p>
                <div className="ir-stack" role="img" aria-label="Fundador 60%, investidores Seed 40%">
                  <span style={{ width: '60%', background: '#111' }} />
                  <span style={{ width: '40%', background: '#9a9a9a' }} />
                </div>
                <div className="ir-legend" style={{ gridTemplateColumns: '1fr 1fr' }}>
                  <div><i style={{ background: '#111' }} />Fundador 60%</div>
                  <div><i style={{ background: '#9a9a9a' }} />Investidores Seed 40%</div>
                </div>
              </div>
            </div>
            <div id="fundos" className="ir-sub">
              <BlockHead label="Anexo A1 · Utilização dos fundos" title="Total 600.000 €" />
              <Bars label="Utilização dos fundos" rows={FUNDS.map((f) => ({ label: f.l, value: f.v, display: f.d, sub: f.p }))} />
              <p className="ir-p" style={{ marginTop: 20 }}>Quase dois terços do investimento financiam a produção audiovisual e o stock inicial.</p>
              <p className="ir-note">Cenário base: tesouraria mínima 254.084 €; necessidade máxima de financiamento 345.916 €.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ——— FOUNDER & TEAM ——— */}
      <section id="fundador" className="ir-sec" aria-labelledby="h-fundador">
        <div className="ir-wrap">
          <Head label="Fundador e equipa" title={<span id="h-fundador">Um fundador que constrói marcas desde os 15 anos, com uma equipa pequena desenhada para produção global.</span>} />
          <div className="ir-split">
            <div>
              <BlockHead label="Fundador" title="Martim Neves" />
              <ol className="ir-tl" style={{ borderTop: 0 }}>
                <li><b>2012</b><span>Fundador da OVER IT, aos 15 anos</span></li>
                <li><b>2015</b><span>A marca OVER IT para</span></li>
                <li style={{ gridTemplateColumns: '1fr' }}>
                  <span>
                    <span className="ir-serif" style={{ fontSize: 20 }}>FHP Group / OFFSUIT</span>
                    <br />Cofundador e managing partner · 100+ clientes em 5 anos
                  </span>
                </li>
              </ol>
            </div>
            <div>
              <BlockHead label="Equipa" title="Composição" />
              <Table min={false}>
                <tbody>
                  <tr><th scope="row" className="ir-serif" style={{ fontSize: 22 }}>1</th><td>diretor criativo <span className="ir-bars-sub">direção de marca</span></td></tr>
                  <tr><th scope="row" className="ir-serif" style={{ fontSize: 22 }}>6</th><td>editores <span className="ir-bars-sub">≈17 documentários por ano cada</span></td></tr>
                  <tr><th scope="row" className="ir-serif" style={{ fontSize: 22 }}>2</th><td>videógrafos <span className="ir-bars-sub">≈52 colaborações por ano cada</span></td></tr>
                </tbody>
              </Table>
            </div>
          </div>
          <p className="ir-note" style={{ marginTop: 24 }}>Nota: credenciais do fundador, não resultados da nova OVER IT.</p>
        </div>
      </section>

      {/* ——— RISKS (A3) ——— */}
      <section id="riscos" className="ir-sec ir-sec--soft" aria-labelledby="h-riscos">
        <div className="ir-wrap">
          <Head label="Anexo A3 · Riscos" title={<span id="h-riscos">Riscos e mitigação</span>} />
          <Table min={false} stack>
            <thead>
              <tr>
                <th scope="col" style={{ width: '40%' }}>Risco</th>
                <th scope="col">Mitigação</th>
              </tr>
            </thead>
            <tbody>
              {RISKS.map(([r, m]) => (
                <tr key={r}>
                  <th scope="row">{r}</th>
                  <td>{m}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </section>

      {/* ——— DOCUMENTS & CONTACT ——— */}
      <section id="contacto" className="ir-sec" aria-labelledby="h-contacto">
        <div className="ir-wrap">
          <Head label="Documentos e contacto" title={<span id="h-contacto">Apresentação a investidores · Seed</span>}>
            Índice das secções e anexos da apresentação.
          </Head>
          <div className="ir-split">
            <div>
              <p className="ir-label" style={{ marginBottom: 12 }}>Índice</p>
              <ul className="ir-docs">
                {DOCS.map(([n, t, id]) => (
                  <li key={n}>
                    <Anchor to={id}>
                      <span className="ir-num">{n}</span>
                      <span className="ir-docs-t">{t}</span>
                      <span className="ir-label" aria-hidden="true">Ver ↓</span>
                    </Anchor>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="ir-label" style={{ marginBottom: 12 }}>Contacto com investidores</p>
              <div className="ir-links">
                <Link to="/pages/contact">Contactar a OVER IT <span aria-hidden="true">→</span></Link>
                <Link to="/watch">OVER IT Watch <span aria-hidden="true">→</span></Link>
                <Link to="/hospitality">OVER IT Gallery <span aria-hidden="true">→</span></Link>
              </div>
              <div id="fontes" className="ir-sub" style={{ marginTop: 48 }}>
                <p className="ir-label" style={{ marginBottom: 12 }}>Anexo A4 · Fontes</p>
                <p className="ir-p" style={{ marginTop: 0 }}>
                  As projeções são ilustrativas e não estão validadas comercialmente. Os benchmarks mostram a oportunidade, não a faturação futura da OVER IT.
                </p>
                <ol className="ir-ol">
                  {SOURCES.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— CLOSING (s33) ——— */}
      <section className="ir-band" aria-labelledby="h-close">
        <img src={IMG.hero} alt="" loading="lazy" />
        <div className="ir-wrap ir-band-inner">
          <h2 id="h-close" className="ir-serif">Uma marca. Milhares de criadores. Milhões de histórias.</h2>
          <ul>
            <li>A visão é global.</li>
            <li>O modelo de negócio é escalável.</li>
            <li>O fundador está obcecado em construí-lo.</li>
          </ul>
          <p className="ir-final">DARE TO BE OVER IT.</p>
        </div>
      </section>
    </div>
  )
}
