/*
 * OVER IT — Seed pitch content (37 slides), verbatim from the deck.
 * Source of truth: over-it-brand-assets/investors/V3_FULL_PITCH_AUDIT.md (slide-by-slide inventory).
 * Never round, convert or rephrase a figure here: the strings are rendered exactly as written.
 */

/* ——— Slide 1 ——— */
export const HERO_KPIS = [
  { v: '104', c: 'colaborações no primeiro ano' },
  { v: '1.825', c: 'teto anual a partir do 6.º ano' },
  { v: '12 meses', c: 'para provar o modelo' },
]

/* ——— Slide 2 ——— */
export const FOUNDER_TIMELINE = [
  { y: '2012', t: 'Cria a OVER IT aos 15 anos.', kind: 'solid' as const },
  { y: '2013', t: 'A entrevista na RTP torna-se viral.', ref: 1, kind: 'solid' as const },
  { y: '2015', t: 'A marca para.', kind: 'stop' as const },
  { y: '2024', t: 'Um reel leva a história a mais de 1 M de pessoas.', kind: 'dotted' as const },
  { y: '2026', t: 'Relançamento como marca criativa global.', kind: 'now' as const },
]
export const RTP_VIDEOS = [
  { views: '3.230.401', label: 'Versão curta · 1:41' },
  { views: '3.643.056', label: 'Versão longa · 7:09' },
]

/* ——— Slide 3 ——— */
export const QUADRANT = {
  ownSingle: [{ name: 'Nude Project', mark: 'NP', desc: '2 fundadores + comunidade · marca própria', value: '≈26 M€', year: '2023', ref: 4 }],
  thirdSingle: [
    { name: 'Michael Jordan × Nike', mark: 'MJ', desc: '1 atleta · marca da Nike', value: '7,03 mil M$', year: 'AF2026', ref: 2 },
    { name: 'Kanye West × adidas', mark: 'KW', desc: '1 artista · marca da adidas', value: '1,2+ mil M€', year: '2022', ref: 3 },
  ],
  thirdMany: [{ name: 'Fanatics', mark: 'F', desc: 'Ligas e equipas · marcas licenciadas', value: '8,1 mil M$', year: '2024', ref: 8 }],
}
export const QUADRANT_FOOTNOTE =
  'Faturação anual na moeda de cada empresa, sem conversão; os anos diferem (último disponível). Nike: vendas Jordan Brand, ano fiscal até 31 mai. 2026. adidas: receitas Yeezy. Fanatics: grupo. Nude Project: valor comunicado pela empresa.'

/* ——— Slide 4 ——— */
export const MODEL_BAR = [
  { k: 'Fabrico', v: '25.000 €', n: 25000 },
  { k: 'Royalties do criador', v: '30.000 €', n: 30000 },
  { k: 'Margem OVER IT', v: '46.626 €', n: 46626 },
]
export const MODEL_EXAMPLES = [
  { p: 'Coffee book', c: 'Mendo Dornellas' },
  { p: 'Candeeiro', c: 'Artista de cerâmica' },
  { p: 'Calças de ganga com estampa', c: 'Gustavo Ribeiro' },
]

/* ——— Slide 5 ——— */
export const PHASES = [
  { n: 'Fase I', name: 'Prova de conceito', goal: 'Validar o modelo de negócio', v: '5–15 M€' },
  { n: 'Fase II', name: 'Expansão global', goal: 'Escalar a infraestrutura criativa', v: '100 M€+' },
  { n: 'Fase III', name: 'Ambição de longo prazo', goal: 'Construir uma marca global de consumo cultural', v: '1.000 M€+', pill: 'Ambição, não previsão' },
]

/* ——— Slide 6 (order kept: ends on the climax) ——— */
export const MANIFESTO = [
  'Mas a maioria não tem a infraestrutura para transformar a sua criatividade em negócios de consumo relevantes.',
  'A OVER IT está a construir essa infraestrutura sob uma marca global.',
  'Cada colaboração cria produtos, conteúdo original, novos clientes e valor de marca a longo prazo.',
]

/* ——— Slide 7 (rows paired exactly as in the deck) ——— */
export const COMPARE = [
  ['As marcas pagam por atenção.', 'Criamos produtos com as pessoas que a comandam.'],
  ['As marcas alugam audiências.', 'Transformamos audiências numa base de clientes própria.'],
  ['As campanhas têm prazo de validade.', 'Cada colaboração constrói ativos duradouros.'],
  ['Crescer exige mais publicidade.', 'O crescimento expande-se por uma rede criativa interligada.'],
] as const

/* ——— Slide 9 ——— */
export const ENGINE = [
  { n: '01', t: 'O criador', d: 'pessoa, história, comunidade' },
  { n: '02', t: 'A ideia', d: 'conceito criativo, cocriado' },
  { n: '03', t: 'O produto', d: 'prototipagem e fabrico' },
  { n: '04', t: 'O documentário', d: 'um filme sobre o processo criativo' },
  { n: '05', t: 'O lançamento', d: 'mobilização orgânica da comunidade' },
  { n: '∞', t: 'O catálogo', d: 'continua a receber novas audiências' },
]

/* ——— Slide 10 ——— */
export const WHY = [
  { n: '01', t: 'Zero investimento inicial', d: 'A OVER IT financia produto, produção e lançamento.' },
  { n: '02', t: 'Royalties por cada unidade', d: 'Ganho real, alinhado com as vendas.' },
  { n: '03', t: 'Um documentário original', d: 'Um filme sobre a sua história e processo.' },
  { n: '04', t: '+10% de royalties por referenciação', d: 'Ex.: 3 × 30.000 € de royalties = 9.000 €.' },
]

/* ——— Slide 11 (captions as in the slide image) ——— */
export const ASSETS = [
  { n: '1', t: 'Documentário original', d: '1 por colaboração', out: 'aud' },
  { n: '2', t: 'Dezenas de conteúdos digitais', d: '10 reels e Shorts · 5 peças de fotografia e grafismo · 3 posts collab · 10 stories', out: 'aud' },
  { n: '3', t: 'Livro individual', d: 'Livro de mesa · mínimo de 2.500 · 60 € PVP', out: 'ed' },
  { n: '4', t: 'Edição coletiva', d: 'Cidades e Países · Fotógrafos · Fashion Nosso · Pessoas · Desportos · Artes', out: 'ed' },
  { n: '5', t: 'Coleção de vestuário', d: 'Casacos, sweatshirts, t-shirts', out: 'rev' },
] as const
export const OUTCOMES = [
  { id: 'aud', t: 'Audiência' },
  { id: 'ed', t: 'Património editorial' },
  { id: 'rev', t: 'Receita comercial' },
] as const

/* ——— Slide 12 ——— */
export const COLLECTION_PHOTOS = [
  { src: '/images/nowness/oi-striped-rugby-field.jpg', cap: 'Camisa listada com estampa' },
  { src: '/images/nowness/oi-cream-tee-recording-studio.jpg', cap: 'Camisa e calças' },
  { src: '/images/nowness/oi-denim-patch-closeup.jpg', cap: 'Bordado OVER IT' },
  { src: '/images/investors/investors-leather-detail.jpg', cap: 'Casaco · detalhe' },
]
export const CATEGORIES = 'Jeans · denim · casacos · malhas · camisas · calças · sweatshirts · t-shirts · acessórios'

/* ——— Slide 13 ——— */
export const BOOKS = [
  { t: 'Cidades / Países' },
  { t: 'Fotógrafos' },
  { t: 'Fashion Nosso', sub: 'edição anual' },
  { t: 'Pessoas' },
  { t: 'Desportos' },
  { t: 'Artes' },
]

/* ——— Slide 14 ——— */
export const MATRIX_ROWS = ['Artista visual', 'Músico', 'Escritor', 'Fotógrafo']
export const MATRIX_COLS = ['Candeeiro', 'Vestuário', 'Livro visual', 'Arquivo fotográfico']

/* ——— Slides 15 + 21 ——— */
export const TIERS = [
  { id: 'estrelas', n: 13, v: '13', name: 'Estrelas', pct: '12,5%', d: 'Grande alcance: trazem atenção e tráfego a todo o ecossistema.', units: '2.000', partners: '13 parcerias', potential: '1.221.000 €', pot: 1221000, u: 2000 },
  { id: 'icones', n: 26, v: '26', name: 'Ícones culturais', pct: '25%', d: 'Definiram uma geração: trazem significado e legado.', units: '800', partners: '26 parcerias', potential: '1.033.500 €', pot: 1033500, u: 800 },
  { id: 'nicho', n: 65, v: '65', name: 'Líderes de nicho', pct: '62,5%', d: 'Referências numa comunidade especializada: trazem fidelidade.', units: '400', partners: '65 parcerias', potential: '1.341.500 €', pot: 1341500, u: 400 },
]

/* ——— Slide 17 (image order) ——— */
export const AUDIENCE = [
  { k: 'Stories de lançamento', v: '1.040', n: 1040 },
  { k: 'Reels, TikToks e Shorts', v: '1.040', n: 1040 },
  { k: 'Fotografia e grafismo', v: '520', n: 520 },
  { k: 'Posts colaborativos', v: '312', n: 312 },
  { k: 'Documentários originais', v: '104', n: 104, hi: true },
]

/* ——— Slide 18 ——— */
export const MOAT_RINGS = ['Marca', 'Processo', 'Catálogo', 'Rede']
export const MOAT_STATS = [
  { v: '≥50%', d: 'da receita de produto vem da marca própria, não de licenças' },
  { v: '≤15%', d: 'peso máximo de um único criador' },
  { v: '1 processo', d: 'produto, conteúdo, distribuição e vendas internamente' },
  { v: '5.356', d: 'ligações de promoção cruzada num ano de lançamentos' },
  { v: '1 → 3', d: 'cada criador pode convidar mais três' },
]

/* ——— Slide 19 ——— */
export const YEAR_SPLIT = [
  { v: '65', d: 'moda e acessórios', n: 65 },
  { v: '26', d: 'livros de mesa', n: 26 },
  { v: '13', d: 'arte, decoração e design', n: 13 },
]
export const THEMES = [
  'O Regresso', 'Identidade Portuguesa', 'Berlim Underground', 'Portugal Criativo',
  'Berlim Industrial', 'Cultura Alternativa', 'Comunidades Eletrónicas', 'Cultura Lusófona',
  'Movimento e Estilo de Vida', 'Gerações Portuguesas', 'Arte Contemporânea',
  'Underground Europeu', 'Liberdade de Expressão', 'Cidades e Países', 'Fotógrafos',
  'Fashion Nosso', 'Pessoas', 'Desportos', 'Artes', 'Música', 'Design',
  'Literatura', 'Skate e Surf', 'Empreendedorismo',
]

/* ——— Slide 20 ——— */
export const UNIT_COLLABS = [
  { t: 'Candeeiro de edição limitada', rev: '101.626 €', base: '1.000 unidades · 125 € PVP', segs: [['25.000 €', 25000], ['30.000 €', 30000], ['46.626 €', 46626]] },
  { t: 'Livro de mesa', rev: '125.000 €', base: 'mínimo de 2.500 exemplares · 60 € PVP', segs: [['37.500 €', 37500], ['25.000 €', 25000], ['62.500 €', 62500]] },
  { t: 'Roupa de colaboração', rev: '81.300 €', base: 'mínimo de 2.000 unidades · 50 € PVP · sweats, t-shirts, meias, chapéus', segs: [['24.000 €', 24000], ['13.820 €', 13820], ['43.480 €', 43480]] },
] as const
export const UNIT_LEGEND = ['Fabrico', 'Criador', 'Margem OVER IT']

/* ——— Slide 22 ——— */
export const SENSITIVITY = [
  { r: '1,5%', v: '6,83 M', n: 6.83 },
  { r: '2,5% · base', v: '4,10 M', n: 4.1, base: true },
  { r: '3,5%', v: '2,93 M', n: 2.93 },
]

/* ——— Slide 23 ——— */
export const SCENARIOS = [
  { id: 'adverso', name: 'Adverso', sup: '¹', rev: '2,99 M€', revN: 2.99, ebitda: '459 mil €', ebitdaN: 0.459, margin: '15,3%' },
  { id: 'base', name: 'Base', rev: '5,98 M€', revN: 5.98, ebitda: '1,27 M€', ebitdaN: 1.27, margin: '21,2%' },
  { id: 'aceleracao', name: 'Aceleração', rev: '11,96 M€', revN: 11.96, ebitda: '2,88 M€', ebitdaN: 2.88, margin: '24,1%' },
  { id: 'excecional', name: 'Excecional', rev: '14,95 M€', revN: 14.95, ebitda: '3,64 M€', ebitdaN: 3.64, margin: '24,4%' },
]

/* ——— Slide 24 ——— */
export interface Hub { id: string; name: string; tag: string; region: 'eu' | 'us'; x: number; y: number; hq?: boolean; s25?: string; lx: number; ly: number; anchor: 'start' | 'middle' | 'end' }
export const HUBS: Hub[] = [
  { id: 'lisboa', name: 'Lisboa', tag: 'sede', region: 'eu', x: 760, y: 430, hq: true, lx: 760, ly: 500, anchor: 'middle' },
  { id: 'amesterdao', name: 'Amesterdão', tag: 'eletrónica', region: 'eu', x: 990, y: 190, lx: 990, ly: 120, anchor: 'middle' },
  { id: 'paris', name: 'Paris', tag: 'moda', region: 'eu', x: 900, y: 320, lx: 880, ly: 372, anchor: 'end' },
  { id: 'berlim', name: 'Berlim', tag: 'techno', region: 'eu', x: 1100, y: 250, lx: 1100, ly: 314, anchor: 'middle' },
  { id: 'londres', name: 'Londres', tag: 'música', region: 'eu', x: 840, y: 200, lx: 816, ly: 176, anchor: 'end' },
  { id: 'nova-iorque', name: 'Nova Iorque', tag: 'moda · arte · street', region: 'us', x: 380, y: 250, s25: 'Moda · arte · hip-hop · street culture', lx: 380, ly: 182, anchor: 'middle' },
  { id: 'los-angeles', name: 'Los Angeles', tag: 'entretenimento', region: 'us', x: 120, y: 380, s25: 'Entretenimento · música · influência digital', lx: 120, ly: 450, anchor: 'start' },
  { id: 'miami', name: 'Miami', tag: 'cultura latina · arte', region: 'us', x: 360, y: 500, s25: 'Cultura latina · música · arte contemporânea', lx: 360, ly: 570, anchor: 'middle' },
]

/* ——— Slide 25 ——— */
export const EXPANSION = [
  { n: '1', t: 'Portugal', d: 'Construir e validar' },
  { n: '2', t: 'Europa', d: 'Provar tração internacional' },
  { n: '3', t: 'Estados Unidos', d: 'Escalar' },
]

/* ——— Slide 26 ——— */
export const CADENCE = [
  { y: 'Ano 1', v: '104', n: 104, r: '≈0,3/dia' },
  { y: 'Ano 2', v: '208', n: 208, r: '≈0,6/dia' },
  { y: 'Ano 3', v: '416', n: 416, r: '≈1,1/dia' },
  { y: 'Ano 4', v: '832', n: 832, r: '≈2,3/dia' },
  { y: 'Ano 5', v: '1.664', n: 1664, r: '≈4,6/dia', hi: true },
  { y: 'Ano 6+', v: '1.825', n: 1825, r: '5/dia', cap: true },
]

/* ——— Slide 27 ——— */
export const FIVE_YEAR = [
  { y: 'Ano 1', c: '104 colab.', v: '5,98 M€', n: 5.98 },
  { y: 'Ano 2', c: '208 colab.', v: '11,96 M€', n: 11.96 },
  { y: 'Ano 3', c: '416 colab.', v: '23,91 M€', n: 23.91 },
  { y: 'Ano 4', c: '832 colab.', v: '47,83 M€', n: 47.83 },
  { y: 'Ano 5', c: '1.664 colab.', v: '95,65 M€', n: 95.65 },
]

/* ——— Slide 29 ——— */
export const FOUNDER_CV = [
  { y: '2012', t: 'Fundador da OVER IT, aos 15 anos' },
  { y: '2015', t: 'A marca OVER IT para' },
  { y: 'FHP Group OFFSUIT', t: 'Cofundador e managing partner · 100+ clientes em 5 anos' },
]
export const TEAM = [
  { n: '1', r: 'diretor criativo', d: 'direção de marca' },
  { n: '6', r: 'editores', d: '≈17 documentários por ano cada' },
  { n: '2', r: 'videógrafos', d: '≈52 colaborações por ano cada' },
]

/* ——— Slide 30 ——— */
export const TERMS = [
  { k: 'Investimento', v: '600.000 €', note: 'esta ronda' },
  { k: 'Participação', v: '40%', note: 'o fundador mantém 60%' },
  { k: 'Valorização post-money', v: '1.500.000 €' },
  { k: 'Valorização pre-money', v: '900.000 €' },
  { k: 'Horizonte para provar o modelo', v: '12 meses', note: 'Anexo A1: utilização dos fundos', link: 'a1' },
]

/* ——— Slide 31 ——— */
export const MILESTONES = [
  { k: 'Pré-lançamento', v: '16+', n: 16, goal: 'Preparar o motor', pre: true },
  { k: 'T1', v: '26', n: 26, goal: 'Provar a execução' },
  { k: 'T2', v: '52', n: 52, goal: 'Provar o efeito cumulativo' },
  { k: 'T3', v: '78', n: 78, goal: 'Provar a tração internacional' },
  { k: 'T4', v: '104', n: 104, goal: 'Preparar a expansão', hi: true },
]
export const FRONTS = [
  { k: 'Escala', v: '104', d: 'colaborações' },
  { k: 'Finanças', v: '5–15 M€', d: 'intervalo de faturação da fase I' },
  { k: 'Marca', v: '≥50%', d: 'da coleção própria' },
  { k: 'Comunidade', v: '≥25%', d: 'clientes recorrentes' },
]

/* ——— Slide 32 ——— */
export const PARTNER = ['Acelerar a expansão para os EUA', 'Abrir portas a criadores e parceiros', 'Ajudar a construir o negócio à escala']
export const SERIES_A = ['104 colaborações entregues', '≥50% da coleção própria', '≥25% de clientes recorrentes', 'Procura validada nos EUA']

/* ——— Slide 33 ——— */
export const CLOSING_POINTS = ['A visão é global.', 'O modelo de negócio é escalável.', 'O fundador está obcecado em construí-lo.']

/* ——— Slide 34 (Anexo A1) ——— */
export const FUNDS = [
  { k: 'Equipa audiovisual e produções', v: '191.200 €', pct: '31,9%', n: 31.9 },
  { k: 'Stock inicial e fabrico', v: '180.000 €', pct: '30,0%', n: 30.0 },
  { k: 'Direção criativa', v: '70.000 €', pct: '11,7%', n: 11.7 },
  { k: 'Desenvolvimento de produto e operação', v: '55.000 €', pct: '9,2%', n: 9.2 },
  { k: 'Reserva de tesouraria', v: '50.000 €', pct: '8,3%', n: 8.3 },
  { k: 'E-commerce e marketing', v: '30.000 €', pct: '5,0%', n: 5.0 },
  { k: 'Equipamentos e preparação', v: '23.800 €', pct: '4,0%', n: 4.0 },
]

/* ——— Slide 35 (Anexo A2) ——— */
export const UNIT_TABLE = {
  head: ['Produto', 'PVP', 'Sem IVA', 'Fabrico', 'Royalties', 'Margem¹'],
  rows: [
    ['T-shirt', '50 €', '34,55 €', '12 €', '6,91 €', '45,3%'],
    ['Sweatshirt', '65 €', '52,85 €', '22 €', '10,57 €', '38,4%'],
    ['Casaco', '100 €', '81,30 €', '40 €', '16,26 €', '30,8%'],
    ['Livro de mesa', '60 €', '50 €', '15 €', '10 €', '50,0%'],
    ['Candeeiro', '125 €', '101,63 €', '25 €', '30 €', '45,9%'],
  ],
  marginN: [45.3, 38.4, 30.8, 50.0, 45.9],
}
export const MARGIN_STACK = [
  { k: 'Fabrico e inbound', v: '41,1%', n: 41.1 },
  { k: 'Royalties', v: '10,0%', n: 10.0 },
  { k: 'Logística e distribuição', v: '8,0%', n: 8.0 },
  { k: 'Publicidade paga (coleção própria)', v: '5,0%', n: 5.0 },
  { k: 'Pagamentos', v: '3,0%', n: 3.0 },
  { k: 'Devoluções e perdas', v: '2,0%', n: 2.0 },
  { k: 'Comissões de referenciação', v: '0,5%', n: 0.5 },
]
export const A2_FOOTNOTE = '¹ Após fabrico e royalties, antes de outros custos comerciais. T-shirt: metade das unidades com 30% de desconto. Custos sujeitos a orçamentos industriais.'

/* ——— Slide 36 (Anexo A3, deck order: left column then right column) ——— */
export const RISKS = [
  ['Dificuldade de contratação de criadores', 'Carteira alargada de nomes-alvo e programa de referenciação'],
  ['Insuficiência de tesouraria', 'Controlo semanal, reserva mínima e financiamento de produção'],
  ['Complexidade industrial', 'Desenvolvimento antecipado e fornecedores especializados'],
  ['Baixa conversão de alcance em vendas', 'Medição por colaborador, produto e comunidade'],
  ['Dependência de personalidades', 'Mínimo de 50% da receita na coleção própria'],
  ['Atraso na Série A', 'Crescimento financiado pelas vendas ou ronda intermédia'],
  ['Custos de produção internacional', 'Agrupamento de deslocações e captação local'],
  ['Saturação das audiências', 'Diversificação de nichos, mercados e disciplinas'],
  ['Risco reputacional', 'Seleção criteriosa, cláusulas contratuais e diversificação'],
  ['Dispersão da gestão', 'Liderança executiva dedicada e responsabilidades claras'],
  ['Propriedade intelectual', 'Contratos e licenciamento de obras, arquivos e imagem'],
  ['Complexidade editorial', 'Edições individuais ou coletivas e reaproveitamento das captações'],
  ['Excesso de inventário', 'Tiragens faseadas e reposições orientadas pela procura'],
] as const

/* ——— Slide 37 (Anexo A4) ——— */
export const SOURCES = [
  'Correio da Manhã, 23 de maio de 2013 — Vídeo de jovem empreendedor torna-se viral',
  'NIKE, Inc. — Fiscal 2026 Fourth Quarter and Full Year Results, 30 de junho de 2026 (vendas Jordan Brand: 7.034 milhões de dólares)',
  'adidas — 2023 results, 31 de janeiro de 2024 (receitas Yeezy de 2022: mais de 1.200 milhões de euros)',
  'Forbes España, 25 de janeiro de 2024 — Nude Project: mais de 26 milhões de euros em 2023 (valor da empresa)',
  'adidas — terminates partnership with Ye immediately, 25 de outubro de 2022',
  'Financiamento da Fanatics: Tracxn e CB Insights (ronda de 700 milhões de dólares a uma valorização de 31 mil milhões, dez. 2022)',
  'Fanatics — Our history (colecionáveis, Topps, 2021; apostas & gaming; eventos)',
  'Sportico, 23 de janeiro de 2025 — Fanatics 2024 sales rise (receitas de 8,1 mil milhões de dólares, segundo o CFO)',
]
export const DISCLAIMER =
  'As projeções são ilustrativas e não estão validadas comercialmente. Os benchmarks mostram a oportunidade, não a faturação futura da OVER IT.'

/* ——— Chapters + deck-section navigation ——— */
export const NAV_GROUPS = [
  { id: 'visao', label: 'Visão', n: '01' },
  { id: 'oportunidade', label: 'Oportunidade', n: '02' },
  { id: 'motor', label: 'Motor', n: '03' },
  { id: 'economia', label: 'Economia', n: '04' },
  { id: 'escala', label: 'Escala', n: '05' },
  { id: 'investimento', label: 'Investimento', n: '06' },
  { id: 'anexos', label: 'Anexos', n: 'A' },
] as const
export type NavGroup = (typeof NAV_GROUPS)[number]['id']
