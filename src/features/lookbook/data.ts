import { productBySlug, type Product } from '../../data/products'

const L = (name: string) => `/images/lookbook/${name}.jpg`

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
  hero: '/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg',
  heroMobile: '/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg',
  looks: [
    {
      id: 'oi-01', number: 1, title: 'The Crew',
      caption: 'OVER IT × Plutónio. Collaboration tees, Built From Nothing in cream and wide-leg vintage denim.',
      image: '/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg',
      products: ['over-it-x-plutonio-tee-black', 'built-from-nothing-tee-cream', 'wide-leg-vintage-denim-light', 'eye-patch-selvedge-jean-indigo'],
    },
    {
      id: 'oi-02', number: 2, title: 'Studio Hours',
      caption: "Washed burgundy fleece with the I'M OVER IT back print, selvedge denim and a faded eye cap.",
      image: '/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg',
      products: ['im-over-it-hoodie-burgundy', 'eye-patch-selvedge-jean-indigo', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'oi-03', number: 3, title: 'Golden Hour',
      caption: 'Hand-washed lambskin over a black graphic tee. Message on the back, as always.',
      image: '/images/overit-brand/washed-leather-jacket-back.jpg',
      products: ['washed-leather-jacket-brown', 'nothing-was-given-tee-black', 'eye-patch-selvedge-jean-indigo'],
    },
    {
      id: 'oi-04', number: 4, title: 'Slow Sunday',
      caption: 'The eye intarsia knit on a leather sofa, with a lamp and a book worth keeping.',
      image: '/images/overit-brand/eye-knit-sweater-ecru.jpg',
      products: ['eye-intarsia-knit-sweater-ecru', 'ceramic-eye-table-lamp', 'tokyo-after-hours-book'],
    },
    {
      id: 'oi-05', number: 5, title: 'Clubhouse',
      caption: "Chocolate and cream rugby stripes with \"I'm over it.\" stitched at the chest.",
      image: '/images/overit-brand/rugby-stripe-polo-chocolate.jpg',
      products: ['rugby-stripe-polo-chocolate', 'wide-leg-vintage-denim-light', 'eye-logo-washed-cap-burgundy'],
    },
    {
      id: 'oi-06', number: 6, title: 'Walk It Off',
      caption: "Ecru fleece, hand-lettered in rust. F*ck, I'm over it.",
      image: '/images/overit-brand/im-over-it-hoodie-ecru-street.jpg',
      products: ['im-over-it-hoodie-ecru', 'eye-patch-selvedge-jean-indigo', 'im-over-it-heavyweight-tee-black'],
    },
    {
      id: 'look-01', number: 7, title: 'The Night Shift',
      caption: 'Lambskin moto over a heavyweight logo tee. Finished with knit trainers.',
      image: L('look-01'),
      products: ['moto-leather-jacket-black', 'classic-logo-tee-black', 'raw-selvedge-denim-indigo', 'aero-knit-trainer-black'],
    },
    {
      id: 'look-02', number: 8, title: 'Powder & Steel',
      caption: 'An oversized wool overcoat, softened with a satin jogger and a studded shoulder bag.',
      image: L('look-02'),
      products: ['womens-overcoat-powder-blue', 'womens-satin-jogger-blush', 'studded-shoulder-bag-silver'],
    },
    {
      id: 'look-03', number: 9, title: 'Lined For Weather',
      caption: 'Sherpa-lined denim with a tapered chino and a washed dad cap.',
      image: L('look-03'),
      products: ['sherpa-denim-jacket-indigo', 'tapered-chino-khaki', 'washed-dad-cap-charcoal'],
    },
    {
      id: 'look-04', number: 10, title: 'Blush Hour',
      caption: 'Soft-shouldered tailoring over a hand-finished chevron knit.',
      image: L('look-04'),
      products: ['womens-overcoat-blush', 'womens-chevron-knit-rust', 'womens-relaxed-trouser-blue', 'structured-crossbody-khaki'],
    },
    {
      id: 'look-05', number: 11, title: 'Altitude',
      caption: 'Seam-sealed parka, city daypack and a field watch — built for the climb home.',
      image: L('look-05'),
      products: ['technical-shell-parka-olive', 'city-daypack-navy', 'field-watch-black', 'williams-hoodie-heather-grey'],
    },
    {
      id: 'look-06', number: 12, title: 'Burgundy Line',
      caption: 'Double-face wool in burgundy, worn with a high-rise jean and floral pumps.',
      image: L('look-06'),
      products: ['womens-wool-coat-burgundy', 'womens-skinny-jean-light', 'womens-floral-pump'],
    },
    {
      id: 'look-07', number: 13, title: 'Cognac Hours',
      caption: 'Field leather in cognac over an oxford button down. Leather derbies, always.',
      image: L('look-07'),
      products: ['field-leather-jacket-cognac', 'oxford-button-down-chambray', 'tapered-chino-khaki', 'leather-derby-brown'],
    },
    {
      id: 'look-08', number: 14, title: 'Slow Sunday',
      caption: 'A shawl collar cardigan in charcoal with washed straight denim.',
      image: L('look-08'),
      products: ['shawl-collar-cardigan-charcoal', 'essential-crew-tee-white', 'washed-straight-jean-light', 'court-runner-burgundy'],
    },
    {
      id: 'look-09', number: 15, title: 'Rooftop',
      caption: 'Denim trucker, pocket tee and round metal sunglasses.',
      image: L('look-09'),
      products: ['denim-trucker-jacket-indigo', 'heavyweight-pocket-tee-grey', 'round-metal-sunglasses-gold'],
    },
    {
      id: 'look-10', number: 16, title: 'Grey Matter',
      caption: 'Brushed-back fleece and high-rise denim — the uniform, refined.',
      image: L('look-10'),
      products: ['womens-hooded-sweatshirt-grey', 'womens-skinny-jean-light', 'foam-trucker-cap-white'],
    },
  ],
  interludes: [
    { image: '/images/overit-brand/ceramic-objects-interior.jpg', afterIndex: 2, eyebrow: 'Interlude I', title: 'OVER IT Home' },
    { image: '/images/overit-brand/burgundy-stack-lamp-interior.jpg', afterIndex: 5, eyebrow: 'Interlude II', title: 'After Dark — Chapter Two' },
    { image: L('spread-01'), afterIndex: 9, eyebrow: 'Interlude III', title: 'The City, Unlit' },
    { image: L('spread-02'), afterIndex: 14, eyebrow: 'Interlude IV', title: 'Serra da Estrela, 1,993m' },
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
    cover: L('journal-01'),
    body: [
      { type: 'p', text: 'Winter 2026 began with a single photograph: a figure in a heavy leather jacket, half-lit by a shop window on Rua Garrett at two in the morning. Everything that followed — the fabrics, the palette, the cut — was built backwards from that image.' },
      { type: 'p', text: 'Chapter Two leans into that mood. Leathers are heavier and softer. Fleece is brushed on both faces. Tailoring for womens arrives in powder, blush and burgundy, each coat cut with a dropped shoulder so it can be layered over knitwear without compromise.' },
      { type: 'look', lookId: 'look-01' },
      { type: 'h2', text: 'Weight as a Feeling' },
      { type: 'p', text: 'We talked a lot about weight. Not just grams per square metre, but the way a garment sits on the body when you walk out into the cold. The Moto Leather Jacket is cut from a single grade of lambskin and lined in cupro so it moves with you. The Technical Shell Parka is the opposite: a three-layer membrane that feels like nothing until the weather turns.' },
      { type: 'pair', images: [{ src: L('inline-01'), alt: 'Rails of Winter 2026 samples' }, { src: L('inline-02'), alt: 'Model in tailored outerwear' }], caption: 'Sampling in Porto, October 2026.' },
      { type: 'quote', text: 'We wanted clothes that make the walk home feel like the best part of the night.', cite: 'OVER IT Design Studio' },
      { type: 'p', text: 'The full lookbook is live now, and every piece from every look can be shopped directly from the page.' },
      { type: 'look', lookId: 'look-02' },
    ],
  },
  {
    slug: 'the-making-of-the-williams-hoodie',
    title: 'The Making of the Williams Hoodie',
    dek: 'Fourteen steps, 450 grams and one very particular hood. A close look at our best-selling fleece.',
    category: 'Process',
    date: '2026-11-28',
    author: 'Inês Moura',
    readMinutes: 5,
    cover: L('journal-05'),
    body: [
      { type: 'p', text: 'The Williams Hoodie has been in the OVER IT line since the very first drop. Every season we change something small: a rib a few millimetres taller, a hood lining that sits flatter against the neck. This winter it arrives in a 450gsm brushed-back fleece, milled for us in northern Portugal.' },
      { type: 'image', src: L('inline-04'), alt: 'Knit swatch on a wooden hanger', caption: 'Every fabric is tested on the hanger for a week before it is approved.' },
      { type: 'h2', text: 'The Double-Layer Hood' },
      { type: 'p', text: 'The hood is cut in two layers and joined without a visible seam at the crown. It holds its shape when it is down and frames the face when it is up — the detail customers write to us about most.' },
      { type: 'products', title: 'Shop Atelier Fleece', slugs: ['williams-hoodie-heather-grey', 'nelson-crewneck-white', 'garment-dyed-crewneck-blush', 'womens-hooded-sweatshirt-grey'] },
      { type: 'p', text: 'It is finished by hand, steamed, folded and packed in the same workshop. From yarn to box, the hoodie never leaves a forty-kilometre radius.' },
    ],
  },
  {
    slug: 'a-new-home-in-chiado',
    title: 'A New Home in Chiado',
    dek: 'Our Lisbon flagship reopens on Rua Garrett with a reading room, an archive wall and a coffee bar.',
    category: 'Stores',
    date: '2026-11-14',
    author: 'OVER IT Editorial',
    readMinutes: 4,
    cover: L('journal-03'),
    body: [
      { type: 'p', text: 'After six months of renovation, OVER IT Lisbon reopens at Rua Garrett 74. The space keeps its original 1920s ironwork and adds a reading room upstairs, an archive wall of past collections and a small coffee bar run by friends of the brand.' },
      { type: 'image', src: L('inline-03'), alt: 'OVER IT Lisbon interior', wide: true, caption: 'The ground floor, rebuilt around the original shopfront.' },
      { type: 'quote', text: 'A store should be somewhere you can spend an afternoon without buying a thing.', cite: 'Store Director, Lisbon' },
      { type: 'p', text: 'Opening hours are Monday to Sunday, 10:00 to 20:00. Exclusive pieces from the Atelier line are available in store first.' },
    ],
  },
  {
    slug: 'notes-on-tailoring-womens-winter',
    title: 'Notes on Tailoring: Womens Winter 2026',
    dek: 'Powder, blush and burgundy — how the womens outerwear came together.',
    category: 'Process',
    date: '2026-11-02',
    author: 'Marta Ribeiro',
    readMinutes: 5,
    cover: L('journal-04'),
    body: [
      { type: 'p', text: 'The womens outerwear this season started with the shoulder. We dropped it by two centimetres and widened the sleeve head so every coat could be worn over a chunky knit without pulling. From there the colours arrived naturally: powder blue, blush and a deep burgundy taken from an old leather notebook in the studio.' },
      { type: 'look', lookId: 'look-04' },
      { type: 'h2', text: 'Double-Face Wool' },
      { type: 'p', text: 'The Double-Face Wool Coat is made from two layers of wool woven together and then separated by hand at the edges, so there is no lining and no facing — just cloth. It is the most labour-intensive garment in the collection.' },
      { type: 'pair', images: [{ src: L('look-06'), alt: 'Burgundy wool coat' }, { src: L('inline-05'), alt: 'Detail of tailoring' }] },
      { type: 'look', lookId: 'look-06' },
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
    cover: L('journal-02'),
    body: [
      { type: 'p', text: 'They have been photographing cities at night for over a decade. For Winter 2026 we asked them to shoot the entire campaign after sunset, using nothing but available light.' },
      { type: 'quote', text: 'Street light is the most honest light there is. It does not flatter anyone, so the clothes have to do the work.' },
      { type: 'image', src: L('inline-06'), alt: 'Portrait from the After Dark shoot', caption: 'Portrait, Bairro Alto, 01:40.' },
      { type: 'h2', text: 'Minus Four in the Mountains' },
      { type: 'p', text: 'The final night was spent in the Serra da Estrela at almost two thousand metres. The Technical Shell Parka was the only thing anyone wanted to wear between takes — crew included.' },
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
    cover: L('journal-06'),
    body: [
      { type: 'p', text: 'Ask anyone in the OVER IT studio what they wear most and the answers are remarkably similar: a good tee, a heavy hoodie, raw denim, a cap and one serious coat. Here is the edit.' },
      { type: 'products', title: 'The Edit', slugs: ['vintage-box-logo-tee-white', 'williams-hoodie-heather-grey', 'raw-selvedge-denim-indigo', 'washed-dad-cap-charcoal', 'technical-shell-parka-olive'] },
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
