import { productBySlug, type Product } from '../../data/products'
import { assetUrl } from '../../utils/assetUrl'

/** Real OVER IT brand photography (public/images/overit-brand). */
const L = (name: string) => assetUrl(`/images/overit-brand/${name}.jpg`)

/* ———————————————————————————————— LOOKBOOK ———————————————————————————————— */

export interface Look {
  id: string
  number: number
  title: string
  caption: string
  image: string
  /** Product slugs (from src/data/products.ts) that make up the look. */
  products: string[]
}

export interface LookbookChapter {
  slug: string
  season: string
  title: string
  intro: string
  hero: string
  heroMobile: string
  looks: Look[]
  /** Full-bleed landscape interludes, inserted after the look at `afterIndex`. */
  interludes: { image: string; afterIndex: number; eyebrow: string; title: string }[]
}

export const lookbook: LookbookChapter = {
  slug: 'over-it-core',
  season: 'Winter 2026 — Chapter Two',
  title: "I'm Over It",
  intro:
    "Shot between a Lisbon rehearsal room, a recording studio and a few living rooms we borrowed. I'm Over It is the core of the house: heavyweight tees, washed fleece, hand-washed leather and the objects we live with. It continues into After Dark, photographed across the Serra da Estrela. Every piece in every look is available to shop.",
  hero: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
  heroMobile: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
  looks: [
    {
      id: 'ws-01', number: 1, title: 'Stripes',
      caption: 'The Striped Chunky Zip Cardigan: black chunky knit, ribbed funnel neck and cream double stripes.',
      image: L('striped-chunky-zip-cardigan-black-editorial-1'),
      products: ['over-it-striped-chunky-zip-cardigan-black', 'eye-patch-selvedge-jean-indigo', 'over-it-canvas-field-backpack-olive'],
    },
    {
      id: 'ws-02', number: 2, title: 'Control Room',
      caption: 'The Striped Chunky Zip Cardigan zipped to the funnel neck over a white heavyweight tee, in a leather chair by the desk.',
      image: L('striped-chunky-zip-cardigan-black-editorial-2'),
      products: ['over-it-striped-chunky-zip-cardigan-black', 'im-over-it-heavyweight-tee-cream', 'wide-leg-vintage-denim-light'],
    },
    {
      id: 'ws-03', number: 3, title: 'Selvedge',
      caption: 'Indigo selvedge with the faded eye at the pocket and the burgundy OVER IT tab. Worn under everything.',
      image: L('denim-jeans-eye-patch-detail'),
      products: ['eye-patch-selvedge-jean-indigo', 'over-it-striped-chunky-zip-cardigan-black'],
    },
    {
      id: 'oi-01', number: 4, title: 'The Crew',
      caption: 'OVER IT × Plutónio. Collaboration tees, Built From Nothing in cream and wide-leg vintage denim.',
      image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
      products: ['over-it-x-plutonio-tee-black', 'built-from-nothing-tee-cream', 'wide-leg-vintage-denim-light', 'eye-patch-selvedge-jean-indigo'],
    },
    {
      id: 'oi-02', number: 5, title: 'Studio Hours',
      caption: "Washed burgundy fleece with the I'M OVER IT back print, selvedge denim and a faded eye cap.",
      image: assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'),
      products: ['im-over-it-hoodie-burgundy', 'eye-patch-selvedge-jean-indigo', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'oi-03', number: 6, title: 'Golden Hour',
      caption: 'Hand-washed lambskin over a black graphic tee. Message on the back, as always.',
      image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
      products: ['washed-leather-jacket-brown', 'nothing-was-given-tee-black', 'eye-patch-selvedge-jean-indigo'],
    },
    {
      id: 'oi-04', number: 7, title: 'Slow Sunday',
      caption: 'The eye intarsia knit on a leather sofa, with a lamp and a book worth keeping.',
      image: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'),
      products: ['eye-intarsia-knit-sweater-ecru', 'ceramic-eye-table-lamp', 'tokyo-after-hours-book'],
    },
    {
      id: 'oi-05', number: 8, title: 'Clubhouse',
      caption: "Chocolate and cream rugby stripes with \"I'm over it.\" stitched at the chest.",
      image: assetUrl('/images/overit-brand/rugby-stripe-polo-chocolate.jpg'),
      products: ['rugby-stripe-polo-chocolate', 'wide-leg-vintage-denim-light', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'oi-06', number: 9, title: 'Walk It Off',
      caption: "Ecru fleece, hand-lettered in rust. F*ck, I'm over it.",
      image: assetUrl('/images/overit-brand/im-over-it-hoodie-ecru-street.jpg'),
      products: ['im-over-it-hoodie-ecru', 'eye-patch-selvedge-jean-indigo', 'im-over-it-heavyweight-tee-black'],
    },
    {
      id: 'look-01', number: 10, title: 'The Night Shift',
      caption: 'The eye knit cardigan in black, worn open over selvedge denim. Field backpack for the walk home.',
      image: L('eye-knit-cardigan-black'),
      products: ['over-it-eye-knit-cardigan-black', 'eye-patch-selvedge-jean-indigo', 'over-it-canvas-field-backpack-olive', 'im-over-it-heavyweight-tee-black'],
    },
    {
      id: 'look-02', number: 11, title: 'Office Hours',
      caption: 'A blue striped oxford, cut loose, with wide-leg vintage denim and a faded eye cap.',
      image: L('striped-oxford-shirt-blue'),
      products: ['over-it-striped-oxford-shirt-blue', 'wide-leg-vintage-denim-light', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'look-03', number: 12, title: 'Ecru Morning',
      caption: 'The eye knit cardigan in ecru over a cream heavyweight tee. A darkroom monograph on the side.',
      image: L('eye-knit-cardigan-ecru'),
      products: ['over-it-eye-knit-cardigan-ecru', 'im-over-it-heavyweight-tee-cream', 'mendo-dornellas-darkroom-book'],
    },
    {
      id: 'look-04', number: 13, title: 'Field Day',
      caption: 'Waxed olive canvas, built to carry a camera, a book and a change of tee.',
      image: L('canvas-field-backpack-olive'),
      products: ['over-it-canvas-field-backpack-olive', 'after-hours-tee-green', 'wide-leg-vintage-denim-light'],
    },
    {
      id: 'look-05', number: 14, title: 'Soft Layers',
      caption: 'The OVER IT crewneck in ecru — washed loopback fleece, worn with light vintage denim.',
      image: L('over-it-crewneck-ecru'),
      products: ['over-it-crewneck-ecru', 'wide-leg-vintage-denim-light', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'look-06', number: 15, title: 'Concrete',
      caption: "The I'm Over It repeat tee against bare concrete. Selvedge denim, nothing else.",
      image: L('im-over-it-repeat-tee-concrete'),
      products: ['im-over-it-repeat-tee-white', 'eye-patch-selvedge-jean-indigo'],
    },
    {
      id: 'look-07', number: 16, title: 'Built From Nothing',
      caption: 'Cream heavyweight jersey with the Built From Nothing back print, shot in the studio.',
      image: L('built-from-nothing-tee-studio'),
      products: ['built-from-nothing-tee-cream', 'wide-leg-vintage-denim-light', 'washed-leather-jacket-brown'],
    },
    {
      id: 'look-08', number: 17, title: 'Chocolate',
      caption: 'The wavy OVER IT tee in chocolate, back print forward, with a burgundy eye cap.',
      image: L('over-it-tee-chocolate-back'),
      products: ['over-it-wavy-tee-chocolate', 'eye-patch-selvedge-jean-indigo', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'look-09', number: 18, title: 'Sit Down',
      caption: 'The eye box logo tee in cream, worn slouched on a studio stool.',
      image: L('eye-box-tee-cream-seated'),
      products: ['eye-box-logo-tee-cream', 'wide-leg-vintage-denim-light', 'over-it-striped-oxford-shirt-blue'],
    },
    {
      id: 'look-10', number: 19, title: 'Living Room',
      caption: "The I'm Over It heavyweight tee in cream on a leather sofa, the way it is meant to be worn.",
      image: L('im-over-it-tee-cream-sofa'),
      products: ['im-over-it-heavyweight-tee-cream', 'eye-patch-selvedge-jean-indigo', 'people-who-make-things-book'],
    },
  ],
  interludes: [
    { image: assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'), afterIndex: 5, eyebrow: 'Interlude I', title: 'OVER IT Home' },
    { image: assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg'), afterIndex: 8, eyebrow: 'Interlude II', title: 'After Dark — Chapter Two' },
    { image: L('book-coffee-table-living-room'), afterIndex: 12, eyebrow: 'Interlude III', title: 'The Reading Room' },
    { image: L('new-york-book-leather-sofa'), afterIndex: 17, eyebrow: 'Interlude IV', title: 'New York: The Art of Making It' },
  ],
}

/** Resolve a look's product slugs into Product objects, dropping any unknown slug. */
export function productsForLook(look: Pick<Look, 'products'>): Product[] {
  return look.products.map((s) => productBySlug(s)).filter((p): p is Product => p !== undefined)
}

export const lookById = (id: string) => lookbook.looks.find((l) => l.id === id)

/* ———————————————————————————————— JOURNAL ———————————————————————————————— */

export type JournalCategory = 'Campaign' | 'Culture' | 'Process' | 'Stores' | 'Interview'

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string; cite?: string }
  | { type: 'image'; src: string; alt: string; caption?: string; wide?: boolean }
  | { type: 'pair'; images: [{ src: string; alt: string }, { src: string; alt: string }]; caption?: string }
  | { type: 'look'; lookId: string }
  | { type: 'products'; title: string; slugs: string[] }

export interface JournalArticle {
  slug: string
  title: string
  dek: string
  category: JournalCategory
  date: string // ISO
  author: string
  readMinutes: number
  cover: string
  body: ArticleBlock[]
}

export const journalArticles: JournalArticle[] = [
  {
    slug: 'after-dark-winter-2026-chapter-two',
    title: 'After Dark: Inside Winter 2026, Chapter Two',
    dek: 'Three nights, two cities and one idea — the making of our most considered campaign yet.',
    category: 'Campaign',
    date: '2026-12-12',
    author: 'OVER IT Editorial',
    readMinutes: 6,
    cover: L('lookbook-crew-studio-sofa'),
    body: [
      { type: 'p', text: 'Winter 2026 began with a single photograph: a washed leather jacket, message on the back, half-lit by a shop window on Rua Garrett at two in the morning. Everything that followed — the fabrics, the palette, the cut — was built backwards from that image.' },
      { type: 'p', text: 'Chapter Two leans into that mood. Leather is hand-washed until it softens. Fleece is garment-dyed in burgundy and ecru. The eye returns as an intarsia on a heavy knit cardigan, in black and in ecru, cut with a dropped shoulder so it layers over a heavyweight tee without compromise.' },
      { type: 'look', lookId: 'look-01' },
      { type: 'h2', text: 'Weight as a Feeling' },
      { type: 'p', text: 'We talked a lot about weight. Not just grams per square metre, but the way a garment sits on the body when you walk out into the cold. The Washed Leather Jacket is cut from a single grade of lambskin and washed by hand so it moves with you from the first wear. The Eye Knit Cardigan is the opposite: dense, warm and quiet until you see the eye.' },
      { type: 'pair', images: [{ src: L('built-from-nothing-tee-studio'), alt: 'Built From Nothing tee in cream, photographed in the OVER IT studio' }, { src: L('nothing-was-given-tee-studio'), alt: 'Nothing Was Given tee in black, photographed in the OVER IT studio' }], caption: 'Studio day in Lisbon, October 2026.' },
      { type: 'quote', text: 'We wanted clothes that make the walk home feel like the best part of the night.', cite: 'OVER IT Design Studio' },
      { type: 'p', text: 'The full lookbook is live now, and every piece from every look can be shopped directly from the page.' },
      { type: 'look', lookId: 'look-02' },
    ],
  },
  {
    slug: 'the-making-of-the-im-over-it-hoodie',
    title: "The Making of the I'm Over It Hoodie",
    dek: "Fourteen steps, 480 grams and one hand-lettered back print. A close look at our best-selling fleece.",
    category: 'Process',
    date: '2026-11-28',
    author: 'Inês Moura',
    readMinutes: 5,
    cover: L('hoodie-burgundy-studio'),
    body: [
      { type: 'p', text: "The I'm Over It Hoodie has been in the OVER IT line since the very first drop. Every season we change something small: a rib a few millimetres taller, a hood lining that sits flatter against the neck. This winter it arrives in a 480gsm organic loopback fleece, garment dyed in burgundy and ecru in northern Portugal." },
      { type: 'image', src: L('im-over-it-hoodie-ecru-street'), alt: "The I'm Over It Hoodie in ecru, worn on the street with the rust hand-lettered print", caption: 'Ecru fleece, hand-lettered in rust.' },
      { type: 'h2', text: 'The Back Print' },
      { type: 'p', text: 'The lettering is drawn by hand, then screen printed in a single pass so it cracks and fades with wear. It is the detail customers write to us about most.' },
      { type: 'products', title: 'Shop OVER IT Fleece', slugs: ['im-over-it-hoodie-burgundy', 'im-over-it-hoodie-ecru', 'washed-burgundy-hoodie', 'over-it-crewneck-ecru'] },
      { type: 'p', text: 'It is finished by hand, steamed, folded and packed in the same workshop. From yarn to box, the hoodie never leaves a forty-kilometre radius.' },
    ],
  },
  {
    slug: 'a-new-home-in-chiado',
    title: 'A New Home in Chiado',
    dek: 'Our Lisbon flagship reopens on Rua Garrett with a reading room, an archive wall and the OVER IT Gallery.',
    category: 'Stores',
    date: '2026-11-14',
    author: 'OVER IT Editorial',
    readMinutes: 4,
    cover: L('ceramic-objects-interior'),
    body: [
      { type: 'p', text: 'After six months of renovation, OVER IT Lisbon reopens at Rua Garrett 74. The space keeps its original 1920s ironwork and adds a reading room upstairs, an archive wall of past collections and the OVER IT Gallery — a small room for rotating exhibitions, sculptural objects and photography monographs.' },
      { type: 'image', src: L('burgundy-stack-lamp-interior'), alt: 'Burgundy stacked ceramic lamp in the OVER IT Lisbon reading room', wide: true, caption: 'The reading room, lit by our Burgundy Stacked Ceramic Lamp.' },
      { type: 'quote', text: 'A store should be somewhere you can spend an afternoon without buying a thing.', cite: 'Store Director, Lisbon' },
      { type: 'p', text: 'Opening hours are Monday to Sunday, 10:00 to 20:00. New objects and books from OVER IT Home are available in store first.' },
    ],
  },
  {
    slug: 'notes-on-knit-the-eye-cardigan',
    title: 'Notes on Knit: The Eye Cardigan',
    dek: 'Black, ecru and one very particular eye — how the Winter 2026 knitwear came together.',
    category: 'Process',
    date: '2026-11-02',
    author: 'Marta Ribeiro',
    readMinutes: 5,
    cover: L('eye-knit-cardigan-ecru'),
    body: [
      { type: 'p', text: 'The knitwear this season started with the shoulder. We dropped it by two centimetres and widened the sleeve so the cardigan could be worn over a heavyweight tee without pulling. From there the colours arrived naturally: a deep black and an undyed ecru taken from the raw yarn itself.' },
      { type: 'look', lookId: 'look-03' },
      { type: 'h2', text: 'The Intarsia Eye' },
      { type: 'p', text: 'The eye is knitted in, not printed or embroidered, so it lives inside the fabric. Each panel is linked by hand at the shoulders — it is the most labour-intensive garment in the collection.' },
      { type: 'pair', images: [{ src: L('eye-knit-cardigan-black'), alt: 'OVER IT Eye Knit Cardigan in black' }, { src: L('eye-knit-sweater-ecru'), alt: 'Eye Intarsia Knit Sweater in ecru on a leather sofa' }] },
      { type: 'look', lookId: 'look-01' },
    ],
  },
  {
    slug: 'in-conversation-the-night-photographers',
    title: 'In Conversation: The Night Photographers',
    dek: 'The duo behind After Dark on long exposures, street light and shooting at minus four.',
    category: 'Interview',
    date: '2026-10-21',
    author: 'OVER IT Editorial',
    readMinutes: 7,
    cover: L('book-portrait-cover-coffee-table'),
    body: [
      { type: 'p', text: 'They have been photographing cities at night for over a decade. For Winter 2026 we asked them to shoot the entire campaign after sunset, using nothing but available light.' },
      { type: 'quote', text: 'Street light is the most honest light there is. It does not flatter anyone, so the clothes have to do the work.' },
      { type: 'image', src: L('washed-leather-jacket-back'), alt: 'Washed Leather Jacket photographed from the back at golden hour', caption: 'Washed leather, Bairro Alto.' },
      { type: 'h2', text: 'Minus Four in the Mountains' },
      { type: 'p', text: 'The final night was spent in the Serra da Estrela at almost two thousand metres. The Eye Knit Cardigan was the only thing anyone wanted to wear between takes — crew included.' },
      { type: 'look', lookId: 'look-05' },
    ],
  },
  {
    slug: 'the-uniform-five-essentials',
    title: 'The Uniform: Five Essentials for Winter',
    dek: 'The pieces our studio team actually wears, day in, day out.',
    category: 'Culture',
    date: '2026-10-05',
    author: 'OVER IT Studio',
    readMinutes: 3,
    cover: L('eye-box-tee-cream-seated'),
    body: [
      { type: 'p', text: 'Ask anyone in the OVER IT studio what they wear most and the answers are remarkably similar: a good tee, a heavy hoodie, selvedge denim, a cap and one serious jacket. Here is the edit.' },
      { type: 'products', title: 'The Edit', slugs: ['eye-box-logo-tee-cream', 'im-over-it-hoodie-burgundy', 'eye-patch-selvedge-jean-indigo', 'eye-logo-washed-cap-burgundy', 'washed-leather-jacket-brown'] },
      { type: 'p', text: 'None of it is complicated. All of it is built to last longer than the season it was released in.' },
      { type: 'look', lookId: 'look-08' },
    ],
  },
]

export const journalCategories: JournalCategory[] = ['Campaign', 'Process', 'Stores', 'Interview', 'Culture']

export const articleBySlug = (slug: string) => journalArticles.find((a) => a.slug === slug)

export function formatJournalDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })
}
