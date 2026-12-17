/**
 * OVER IT Watch — editorial catalog.
 *
 * Image fields are paths relative to /public/images (e.g. 'nowness/oi-ceramics-sideboard.jpg') and
 * must be rendered through `img()` from ./assets, with `focusOf()` as the CSS object-position.
 * `node scripts/verify-nowness-images.mjs` asserts every image exists and every `shopProducts` slug is a real catalog product.
 */

import { overitClips } from '../../data/overitVideos'

export type TopicSlug = 'art-and-design' | 'culture-and-lifestyles' | 'fashion-and-beauty' | 'food-and-travel' | 'music-and-dance'

export type SeriesSlug =
  | 'in-residence'
  | 'define-beauty'
  | 'in-motion'
  | 'sound-and-vision'
  | 'portrait-of-a-place'
  | 'over-it-shorts'
  | 'over-it-picks'
  | 'raw-materials'
  | 'photostream'
  | 'after-hours'

export interface Credit {
  role: string
  name: string
}

export interface Film {
  slug: string
  title: string
  series: SeriesSlug
  topic: TopicSlug
  director: string
  /** "m:ss" */
  duration: string
  /**
   * Real film file (mp4, BASE_URL-resolved). When set, the cinema player plays it and cards show a
   * silent preview on hover; otherwise the still plays as an ambient "video".
   */
  videoSrc?: string
  /** ISO date, YYYY-MM-DD */
  date: string
  location: string
  dek: string
  essay: string[]
  credits: Credit[]
  tags: string[]
  image: string
  /** Optional object-position override for `image` (defaults to `imageFocus[image]`). */
  focus?: string
  /** Product slugs from src/data/products.ts (rendered as "Shop the Story"). */
  shopProducts?: string[]
  /**
   * Optional brand image per product slug, showing the garment as worn in the film. The card
   * keeps the real product name, colour, price and /products/:slug link.
   */
  shopImages?: Record<string, string>
}

export interface Series {
  slug: SeriesSlug
  title: string
  tagline: string
  description: string
  cover: string
}

export interface Topic {
  slug: TopicSlug
  title: string
  /** Uppercase label used on film pages ("CULTURE AND LIFESTYLES"). */
  label: string
  description: string
  cover: string
}

export interface Playlist {
  slug: string
  title: string
  curator: string
  description: string
  films: string[]
  /** Cover image (falls back to the first film's image). */
  cover?: string
}

export interface Contributor {
  slug: string
  name: string
  city: string
  bio: string
}

export interface MoreToLoveItem {
  title: string
  kicker: string
  body: string
  image: string
  to: string
}

export interface TopicRow {
  title: string
  films: string[]
}

/* ------------------------------------------------------------------ */
/* Brand imagery + focal points                                        */
/* ------------------------------------------------------------------ */

/**
 * The OVER IT brand photographs are square (1024×1024). Every crop in the hub is landscape
 * (16:9 thumbs, 3.2:1 hero, ~4.4:1 banners, 3:4 topic tiles), so each image carries a focal point
 * used as CSS `object-position` — chosen so faces, slogans and logos survive the crop.
 */
export const imageFocus: Record<string, string> = {
  'nowness/oi-analogue-campaign-group.jpg': 'center 32%',
  'nowness/oi-built-from-nothing-tee-studio.jpg': 'center 38%',
  'nowness/oi-burgundy-cap-still-life.jpg': 'center 52%',
  'nowness/oi-burgundy-hoodie-studio.jpg': 'center 34%',
  'nowness/oi-ceramic-lamp-sideboard.jpg': 'center 52%',
  'nowness/oi-ceramics-sideboard.jpg': 'center 44%',
  'nowness/oi-chocolate-over-it-tee-loft.jpg': 'center 30%',
  'nowness/oi-coffee-table-book-living-room.jpg': 'center 62%',
  'nowness/oi-coffee-table-book-portrait.jpg': 'center 56%',
  'nowness/oi-coffee-table-book-sofa.jpg': 'center 56%',
  'nowness/oi-collectible-photo-book.jpg': 'center 55%',
  'nowness/oi-cream-tee-recording-studio.jpg': 'center 34%',
  'nowness/oi-denim-patch-closeup.jpg': 'center 50%',
  'nowness/oi-designer-lamp-reading-corner.jpg': 'center 42%',
  'nowness/oi-editorial-photo-book-leather.jpg': 'center 50%',
  'nowness/oi-eye-crewneck-sofa.jpg': 'center 38%',
  'nowness/oi-eye-tee-burgundy-print.jpg': 'center 26%',
  'nowness/oi-eye-tee-gallery-sofa.jpg': 'center 40%',
  'nowness/oi-hardcover-book-burgundy.jpg': 'center 55%',
  'nowness/oi-im-over-it-black-tee-gallery.jpg': 'center 28%',
  'nowness/oi-im-over-it-hoodie-back.jpg': 'center 40%',
  'nowness/oi-im-over-it-tee-concrete.jpg': 'center 42%',
  'nowness/oi-im-over-it-tee-leather-sofa.jpg': 'center 30%',
  'nowness/oi-im-over-it-tee-model.jpg': 'center 24%',
  'nowness/oi-limited-edition-box-set.jpg': 'center 50%',
  'nowness/oi-luxury-editorial-book-table.jpg': 'center 55%',
  'nowness/oi-mushroom-lamp-olive-ceramic.jpg': 'center 42%',
  'nowness/oi-new-york-book-leather-sofa.jpg': 'center 52%',
  'nowness/oi-nobody-saw-the-work-tee-still.jpg': 'center 42%',
  'nowness/oi-nothing-was-given-tee-studio.jpg': 'center 34%',
  'nowness/oi-over-it-crewneck-sofa.jpg': 'center 40%',
  'nowness/oi-over-it-hoodie-street.jpg': 'center 34%',
  'nowness/oi-sculptural-lamp-bookshelf.jpg': 'center 50%',
  'nowness/oi-striped-rugby-field.jpg': 'center 24%',
  'nowness/oi-studio-portrait-green-tee.jpg': 'center 30%',
  'nowness/oi-vintage-leather-jacket-car.jpg': 'center 36%',
  'nowness/oi-wide-leg-denim-workshop.jpg': 'center 62%',
}

/** CSS object-position for an image path (explicit override wins, then the per-image map). */
export function focusOf(image: string | undefined, override?: string): string {
  return override ?? (image ? imageFocus[image] : undefined) ?? 'center center'
}

/* ------------------------------------------------------------------ */
/* Topics                                                              */
/* ------------------------------------------------------------------ */

export const topics: Topic[] = [
  {
    slug: 'art-and-design',
    title: 'Art & Design',
    label: 'Art and Design',
    description: 'Ceramics, lamps, photo books and the people who make objects worth keeping — from the kiln to the coffee table.',
    cover: 'nowness/oi-sculptural-lamp-bookshelf.jpg',
  },
  {
    slug: 'culture-and-lifestyles',
    title: 'Culture & Lifestyles',
    label: 'Culture and Lifestyles',
    description: 'Living rooms, galleries and the small daily rituals that end up defining a generation.',
    cover: 'nowness/oi-eye-tee-gallery-sofa.jpg',
  },
  {
    slug: 'fashion-and-beauty',
    title: 'Fashion & Beauty',
    label: 'Fashion and Beauty',
    description: 'Cloth, print and silhouette: portraits of dressing as a form of authorship.',
    cover: 'nowness/oi-im-over-it-tee-concrete.jpg',
  },
  {
    slug: 'food-and-travel',
    title: 'Food & Travel',
    label: 'Food and Travel',
    description: 'Lofts, porches, back roads and cities after hours — slow travel through the places that shape us.',
    cover: 'nowness/oi-striped-rugby-field.jpg',
  },
  {
    slug: 'music-and-dance',
    title: 'Music & Dance',
    label: 'Music and Dance',
    description: 'Recording studios, synth rooms and the late sessions where a sound finally arrives.',
    cover: 'nowness/oi-cream-tee-recording-studio.jpg',
  },
]

/* ------------------------------------------------------------------ */
/* Series                                                              */
/* ------------------------------------------------------------------ */

export const series: Series[] = [
  {
    slug: 'in-residence',
    title: 'In Residence',
    tagline: 'Inside the rooms where OVER IT lives',
    description:
      'A slow-looking series that moves into a room for a week and stays until the camera disappears. Leather sofas, gallery apartments and sunlit studios, filmed in natural light.',
    cover: 'nowness/oi-im-over-it-tee-leather-sofa.jpg',
  },
  {
    slug: 'define-beauty',
    title: 'Define Beauty',
    tagline: 'Personal definitions of beauty, in clay, cloth and light',
    description:
      'Our long-running portrait series asks one question — what is beautiful to you? — and lets the answer take whatever shape it needs. This season: ceramicists, lamp-makers and the eye.',
    cover: 'nowness/oi-ceramics-sideboard.jpg',
  },
  {
    slug: 'in-motion',
    title: 'In Motion',
    tagline: 'Clothes, bodies and the road',
    description:
      'Short, physical films about what happens when a garment leaves the studio — industrial streets, autumn back roads and the walk home.',
    cover: 'nowness/oi-vintage-leather-jacket-car.jpg',
  },
  {
    slug: 'sound-and-vision',
    title: 'Sound & Vision',
    tagline: 'Sessions, recorded where the music lives',
    description:
      'One take, one room, one artist. Sound & Vision records musicians and producers in the studios that shaped them — patch bays, tape machines and synths stacked to the ceiling.',
    cover: 'nowness/oi-nothing-was-given-tee-studio.jpg',
  },
  {
    slug: 'portrait-of-a-place',
    title: 'Portrait of a Place',
    tagline: 'Rooms and places, filmed slowly',
    description:
      'Studies of the places OVER IT calls home. No narration, no guides — just the rhythm of a loft, a gallery or a porch from first light to last.',
    cover: 'nowness/oi-chocolate-over-it-tee-loft.jpg',
  },
  {
    slug: 'over-it-shorts',
    title: 'OVER IT Shorts',
    tagline: 'Under two minutes, made in-house',
    description:
      'Quick, playful films made by the OVER IT studio team — the fitting, the print, the cap and the jokes in between.',
    cover: 'nowness/oi-im-over-it-tee-model.jpg',
  },
  {
    slug: 'over-it-picks',
    title: 'OVER IT Picks',
    tagline: 'The best short films from around the world, chosen by our editors',
    description:
      'Our editors’ selection of independent cinema: festival discoveries, documentary excerpts and singular voices that deserve a wider audience.',
    cover: 'nowness/oi-analogue-campaign-group.jpg',
  },
  {
    slug: 'raw-materials',
    title: 'Raw Materials',
    tagline: 'Where the clothes come from',
    description:
      'Heavyweight cotton, rigid denim and the leather patch. Raw Materials follows a single garment from its source to the finished piece — and the hands it passes through.',
    cover: 'nowness/oi-wide-leg-denim-workshop.jpg',
  },
  {
    slug: 'photostream',
    title: 'Photostream',
    tagline: 'Photo books, and the rooms they live in',
    description:
      'A series about the coffee-table book as an object: the photographers who make them, the collectors who keep them and the living rooms they quietly organise.',
    cover: 'nowness/oi-coffee-table-book-portrait.jpg',
  },
  {
    slug: 'after-hours',
    title: 'After Hours',
    tagline: 'What happens when the lights go down',
    description:
      'Limited editions, late printings and night cities. After Hours is the OVER IT studio after dark — and the things we make when no one is watching.',
    cover: 'nowness/oi-limited-edition-box-set.jpg',
  },
]

/* ------------------------------------------------------------------ */
/* Contributors                                                        */
/* ------------------------------------------------------------------ */

export const contributors: Contributor[] = [
  { slug: 'ines-valadares', name: 'Inês Valadares', city: 'Lisbon', bio: 'Documentary filmmaker and former textile student whose films linger on hands, tools and unfinished work.' },
  { slug: 'kenji-morooka', name: 'Kenji Morooka', city: 'Tokyo', bio: 'Cinematographer-turned-director known for night-time city studies shot entirely on long lenses.' },
  { slug: 'marguerite-okafor', name: 'Marguerite Okafor', city: 'London', bio: 'Fashion filmmaker whose portraits treat clothing as a character with its own point of view.' },
  { slug: 'tomas-reboredo', name: 'Tomás Reboredo', city: 'Porto', bio: 'Music video director and sound recordist who records every session live, in one take, with no overdubs.' },
  { slug: 'saskia-lindqvist', name: 'Saskia Lindqvist', city: 'Stockholm', bio: 'Choreographer and director exploring how streets, roads and ordinary architecture change the way a body moves.' },
  { slug: 'dev-arora', name: 'Dev Arora', city: 'New York', bio: 'Editor and director making deadpan documentaries about artists, collectors and their obsessions.' },
  { slug: 'clemence-duval', name: 'Clémence Duval', city: 'Paris', bio: 'Photographer and filmmaker drawn to morning light, quiet interiors and the routines of the people who live in them.' },
  { slug: 'rafa-mendes', name: 'Rafa Mendes', city: 'Lisbon', bio: 'Member of the OVER IT studio team; writes, shoots and edits the OVER IT Shorts on a phone and a tripod.' },
  { slug: 'aiko-hayashida', name: 'Aiko Hayashida', city: 'Tokyo', bio: 'Writer and director whose films about objects and interiors are built around a single gesture.' },
  { slug: 'jonah-whitlock', name: 'Jonah Whitlock', city: 'London', bio: 'Night-time image-maker capturing studios, bars and late sessions in grainy 16mm.' },
]

/* ------------------------------------------------------------------ */
/* Films                                                               */
/* ------------------------------------------------------------------ */

function crew(director: string, dop: string, editor: string, music: string, extra: Credit[] = []): Credit[] {
  return [
    { role: 'Director', name: director },
    { role: 'Producer', name: 'OVER IT Studio' },
    { role: 'Director of Photography', name: dop },
    { role: 'Editor', name: editor },
    { role: 'Music', name: music },
    ...extra,
    { role: 'Styling', name: 'OVER IT Studio' },
  ]
}

export const films: Film[] = [
  {
    slug: 'photostream-coffee-table-books',
    title: 'Photostream: Coffee Table Books',
    series: 'photostream',
    topic: 'art-and-design',
    director: 'Dev Arora',
    duration: '8:12',
    date: '2026-12-16',
    location: 'Lisbon',
    dek: 'Director Dev Arora opens the books that live on our coffee tables, in an exclusive preview of his festival-bound documentary about the photo book as a household object',
    essay: [
      'Premiered at this year’s DocLisboa, Dev Arora’s Coffee Table Books begins with a simple observation: the most-looked-at photographs in any home are rarely on the walls. They are on the table, open at a page someone left them on.',
      'Shot over a single winter in a bright Lisbon living room, the film watches a stack of OVER IT photo books come and go — opened over breakfast, rearranged before guests arrive, weighed down with a candle, a mug, a pair of reading glasses. Nobody speaks to camera. Nobody needs to.',
      'In an exclusive excerpt, Arora’s deadpan eye finds comedy and tenderness in the life of an object designed to be glanced at — and in the people who, page by page, end up living with it.',
    ],
    credits: crew('Dev Arora', 'Inês Valadares', 'Dev Arora', 'Ana Lua Caiano'),
    tags: ['Documentary', 'Photo Books', 'Interiors', 'Lisbon', 'Collecting', 'Humour'],
    image: 'nowness/oi-coffee-table-book-living-room.jpg',
  },
  {
    slug: 'raw-materials-built-from-nothing',
    title: 'Raw Materials: Built From Nothing',
    series: 'raw-materials',
    topic: 'fashion-and-beauty',
    director: 'Tomás Reboredo',
    duration: '4:08',
    date: '2026-12-14',
    location: 'Porto',
    dek: 'A heavyweight cream tee, a recording studio and a slogan that took three years to earn',
    essay: [
      'BUILT FROM NOTHING is printed across the back of the tee in letters you can read from the far side of a room. For Raw Materials, Tomás Reboredo followed the shirt from a 280gsm cotton jersey in northern Portugal to the back of a producer bent over a mixing desk in Porto.',
      'The camera rarely sees his face. It watches the cloth instead — the way it holds its shape across the shoulders after a fourteen-hour session, the way the print cracks, very slightly, where he leans into the faders.',
      '“We wanted a tee that looked like it had done the work,” says the OVER IT studio. “Not one that pretended to.”',
    ],
    credits: crew('Tomás Reboredo', 'Carla Pinho', 'Tomás Reboredo', 'Bruno Pernadas'),
    tags: ['Graphic Tees', 'Recording Studio', 'Cotton', 'Porto', 'Craft'],
    image: 'nowness/oi-built-from-nothing-tee-studio.jpg',
    shopProducts: ['built-from-nothing-tee-cream', 'eye-box-logo-tee-cream', 'eye-patch-selvedge-jean-indigo'],
    shopImages: { 'built-from-nothing-tee-cream': 'nowness/oi-built-from-nothing-tee-studio.jpg' },
  },
  {
    slug: 'in-residence-the-leather-sofa-sessions',
    title: 'In Residence: The Leather Sofa Sessions',
    series: 'in-residence',
    topic: 'culture-and-lifestyles',
    director: 'Marguerite Okafor',
    duration: '10:18',
    date: '2026-12-12',
    location: 'London',
    dek: 'One cognac leather sofa, one week, and everyone who sat on it — Marguerite Okafor on the furniture we tell our lives to',
    essay: [
      'The sofa is forty years old, cognac leather, cracked at the arms and impossible to get out of. For a week, Marguerite Okafor fixed her camera opposite it in a book-lined London flat and invited people to sit down.',
      'They came in I’M OVER IT tees and borrowed jumpers, with records, with bad news and good. Some talked for an hour; one young man said nothing at all and simply sat, arms spread along the back, looking at the window.',
      'The Leather Sofa Sessions is a portrait of a room as a confessional — warm, funny and full of the small, unguarded postures we only fall into when we feel at home.',
      'An extended cut screens at the OVER IT London store throughout January.',
    ],
    credits: crew('Marguerite Okafor', 'Jonah Whitlock', 'Marguerite Okafor', 'Kelly Lee Owens'),
    tags: ['Interiors', 'Portrait', 'London', 'Leather', 'Graphic Tees', 'Documentary'],
    image: 'nowness/oi-im-over-it-tee-leather-sofa.jpg',
    shopProducts: ['im-over-it-heavyweight-tee-cream', 'wide-leg-vintage-denim-light', 'washed-leather-jacket-brown'],
    shopImages: { 'im-over-it-heavyweight-tee-cream': 'nowness/oi-im-over-it-tee-leather-sofa.jpg' },
  },
  {
    slug: 'define-beauty-the-ceramicist',
    title: 'Define Beauty: The Ceramicist',
    series: 'define-beauty',
    topic: 'art-and-design',
    director: 'Inês Valadares',
    duration: '6:12',
    date: '2026-12-10',
    location: 'Lisbon',
    dek: 'Stacked forms, rust glazes and a walnut sideboard: a Lisbon ceramicist on why she makes vases nobody can put flowers in',
    essay: [
      'Every piece on the sideboard is a little too tall, a little too heavy or a little too strange to be useful. That, says the ceramicist at the centre of Inês Valadares’ film, is the point. “A vase that holds flowers is a container. A vase that holds the room is a sculpture.”',
      'Valadares films her at the wheel and at the kiln, but mostly at home, moving the same five objects along the same walnut sideboard until the afternoon light lands on them correctly.',
      'For this season of Define Beauty, the answer to the question is patience: a stacked terracotta form, a green glaze that took eleven firings, and a room arranged around them.',
    ],
    credits: crew('Inês Valadares', 'Inês Valadares', 'Pedro Saraiva', 'Field recording'),
    tags: ['Ceramics', 'Interiors', 'Lisbon', 'Craft', 'Collecting'],
    image: 'nowness/oi-ceramics-sideboard.jpg',
  },
  {
    slug: 'after-hours-the-box-set',
    title: 'After Hours: The Box Set',
    series: 'after-hours',
    topic: 'culture-and-lifestyles',
    director: 'Rafa Mendes',
    duration: '3:44',
    date: '2026-12-08',
    location: 'Lisbon',
    dek: 'Burgundy tissue, a folded olive tee and a numbered card: the making of the AFTER HOURS limited-edition box',
    essay: [
      'There are three hundred of them, each numbered by hand. Inside every AFTER HOURS box is a folded tee printed with a night-time city, a sheet of burgundy tissue and a card signed by the studio.',
      'Rafa Mendes filmed the packing on the last night before launch — the whole team around one table, folding, tucking and arguing about the angle of the tissue.',
      'It is a short, affectionate film about the strange pleasure of opening something, and about the people who stay late so that you can.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Limited Edition', 'Packaging', 'Behind the Scenes', 'Lisbon', 'Night'],
    image: 'nowness/oi-limited-edition-box-set.jpg',
    shopProducts: ['after-hours-tee-green', 'nothing-was-given-tee-black'],
  },
  {
    slug: 'portrait-of-a-place-the-loft',
    title: 'Portrait of a Place: The Loft',
    series: 'portrait-of-a-place',
    topic: 'food-and-travel',
    director: 'Dev Arora',
    duration: '9:30',
    date: '2026-12-06',
    location: 'New York',
    dek: 'Concrete columns, north light and a chocolate OVER IT tee: a day in an industrial loft that used to be a print works',
    essay: [
      'The loft was a print works until 1982. The columns still carry the ink stains; the floor still slopes towards the drains where the presses were washed down.',
      'Dev Arora spent a day there with one of its residents, filming mostly from behind as he walks the length of the room in a chocolate OVER IT tee — opening windows, moving chairs, standing in the light.',
      'There is no narration. The film lets the building speak, and what it says is that every space keeps a memory of the work that was once done inside it.',
    ],
    credits: crew('Dev Arora', 'Ellie Chen', 'Dev Arora', 'Arthur Russell (licensed)'),
    tags: ['New York', 'Architecture', 'Loft', 'Graphic Tees', 'Slow Cinema'],
    image: 'nowness/oi-chocolate-over-it-tee-loft.jpg',
    shopProducts: ['over-it-wavy-tee-chocolate', 'wide-leg-vintage-denim-light'],
  },
  {
    slug: 'sound-and-vision-nothing-was-given',
    title: 'Sound & Vision: Nothing Was Given',
    series: 'sound-and-vision',
    topic: 'music-and-dance',
    director: 'Jonah Whitlock',
    duration: '5:24',
    date: '2026-12-04',
    location: 'London',
    dek: 'A wall of synths, a black tee and one take: a London producer builds a track from scratch before sunrise',
    essay: [
      'NOTHING WAS GIVEN reads the back of his tee, and the film takes the slogan literally. Jonah Whitlock found the producer in a basement studio in Hackney at 3am, surrounded by modular synths, a tape machine and a single lamp.',
      'In one unbroken take, a track is built from nothing: a kick, a bass line coaxed out of a Juno, a vocal sample pulled from a cassette. Whitlock shoots on 16mm, so the whole session had to happen inside four rolls of film.',
      'The result is a document of focus — and of the kind of work that only ever happens when everyone else is asleep.',
    ],
    credits: crew('Jonah Whitlock', 'Jonah Whitlock', 'Marguerite Okafor', 'Ondas'),
    tags: ['Electronic', 'Recording Studio', 'Synths', 'London', 'Night', 'Live Session'],
    image: 'nowness/oi-nothing-was-given-tee-studio.jpg',
    shopProducts: ['nothing-was-given-tee-black', 'im-over-it-heavyweight-tee-black', 'eye-logo-washed-cap-burgundy'],
    shopImages: { 'nothing-was-given-tee-black': 'nowness/oi-nothing-was-given-tee-studio.jpg' },
  },
  {
    slug: 'sound-and-vision-sem-atalhos',
    title: 'Sound & Vision: Sem Atalhos',
    series: 'sound-and-vision',
    topic: 'music-and-dance',
    director: 'Tomás Reboredo',
    duration: '6:31',
    date: '2026-12-02',
    location: 'Porto',
    dek: '“No shortcuts”: a Porto songwriter records a live session at his desk, in a cream graphic tee and one long afternoon',
    essay: [
      'SEM ATALHOS — no shortcuts — is printed across his chest, and it is also the name of the song. For Sound & Vision, a young Porto songwriter let Tomás Reboredo record it at the desk where he wrote it, with the window open and the street audible.',
      'Reboredo recorded everything live, to tape, with two microphones. A tram passes during the second verse; a neighbour’s dog joins in at the bridge. He kept both.',
      'The film is less a music video than a portrait of a room and a voice — warm, imperfect and impossible to replicate.',
    ],
    credits: crew('Tomás Reboredo', 'Carla Pinho', 'Tomás Reboredo', 'Field recording'),
    tags: ['Live Session', 'Recording Studio', 'Porto', 'Songwriting', 'Graphic Tees'],
    image: 'nowness/oi-cream-tee-recording-studio.jpg',
    shopProducts: ['im-over-it-heavyweight-tee-cream', 'eye-patch-selvedge-jean-indigo'],
    shopImages: { 'im-over-it-heavyweight-tee-cream': 'nowness/oi-cream-tee-recording-studio.jpg' },
  },
  {
    slug: 'sound-and-vision-the-burgundy-hour',
    title: 'Sound & Vision: The Burgundy Hour',
    series: 'sound-and-vision',
    topic: 'music-and-dance',
    director: 'Jonah Whitlock',
    duration: '7:52',
    date: '2026-11-30',
    location: 'London',
    dek: 'Hood up, desk lamp on: the hour before a vocalist steps up to the microphone',
    essay: [
      'Every singer has a ritual. Hers is an hour in the control room, hood up, saying nothing, listening to the backing track on a loop until it disappears.',
      'Jonah Whitlock filmed that hour in full, cutting it down to eight minutes. She sits in a washed burgundy hoodie in a leather chair, the mixing desk glowing behind her, occasionally mouthing a line.',
      'When she finally stands up, the film ends. The song, Whitlock says, is hers. The waiting is everyone’s.',
    ],
    credits: crew('Jonah Whitlock', 'Jonah Whitlock', 'Mia Sørensen', 'Loraine James'),
    tags: ['Recording Studio', 'Vocals', 'London', 'Portrait', 'Hoodies'],
    image: 'nowness/oi-burgundy-hoodie-studio.jpg',
    shopProducts: ['washed-burgundy-hoodie', 'eye-logo-washed-cap-burgundy'],
    shopImages: { 'washed-burgundy-hoodie': 'nowness/oi-burgundy-hoodie-studio.jpg' },
  },
  {
    slug: 'over-it-shorts-im-over-it',
    title: 'OVER IT Shorts: I’m Over It',
    series: 'over-it-shorts',
    topic: 'music-and-dance',
    director: 'Rafa Mendes',
    duration: '1:51',
    date: '2026-11-28',
    location: 'Lisbon',
    dek: 'One burgundy hoodie, twelve musicians, one question: what are you over?',
    essay: [
      'Rafa Mendes passed a single burgundy I’M OVER IT hoodie around a Lisbon recording studio for a week and asked everyone who put it on the same question: what are you over?',
      'The answers ranged from the philosophical (“waiting for permission”) to the practical (“this chair”) to the brutally honest (“this question”).',
      'Cut together in under two minutes, it is a funny, affectionate snapshot of studio life — and of the brand laughing at itself.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Humour', 'Hoodies', 'Recording Studio', 'Lisbon', 'Street Interviews'],
    image: 'nowness/oi-im-over-it-hoodie-back.jpg',
    shopProducts: ['im-over-it-hoodie-burgundy', 'im-over-it-hoodie-ecru'],
    shopImages: { 'im-over-it-hoodie-burgundy': 'nowness/oi-im-over-it-hoodie-back.jpg' },
  },
  {
    slug: 'define-beauty-terracotta',
    title: 'Define Beauty: Terracotta',
    series: 'define-beauty',
    topic: 'art-and-design',
    director: 'Inês Valadares',
    duration: '5:16',
    date: '2026-11-26',
    location: 'Porto',
    dek: 'A sculptural terracotta lamp with a single carved eye, and the potter who spent a winter getting it to glow',
    essay: [
      'The lamp has one eye, carved into its belly before firing. Light comes from above, through a linen shade; the eye just watches. Its maker calls it “a lamp that looks back.”',
      'Inês Valadares films the long making of it in a Porto studio — the throwing, the carving, two cracked prototypes — and then the moment it is placed on a sideboard at home and switched on for the first time.',
      'The eye motif will be familiar to anyone who knows OVER IT; the potter designed it for the brand in 2024. Here it returns to clay, where it began.',
    ],
    credits: crew('Inês Valadares', 'Rui Teixeira', 'Pedro Saraiva', 'Bruno Pernadas'),
    tags: ['Ceramics', 'Lighting', 'Porto', 'Craft', 'Interiors'],
    image: 'nowness/oi-ceramic-lamp-sideboard.jpg',
  },
  {
    slug: 'in-residence-the-reading-corner',
    title: 'In Residence: The Reading Corner',
    series: 'in-residence',
    topic: 'art-and-design',
    director: 'Clémence Duval',
    duration: '7:24',
    date: '2026-11-24',
    location: 'Paris',
    dek: 'A linen shade, an oxblood base and a stack of books nobody has finished: Clémence Duval on the corner of a Paris apartment',
    essay: [
      'Clémence Duval has photographed reading corners for a decade. This is her first film about one, and it never leaves a single square metre of a Paris apartment.',
      'Over a week, the light changes, the stack of books grows and shrinks, and the lamp — a glossy oxblood base under a linen shade — is switched on a little earlier every evening.',
      'Duval calls it “a film about the furniture of attention”: the chair, the lamp and the pile of books that make it possible to sit still.',
    ],
    credits: crew('Clémence Duval', 'Clémence Duval', 'Léa Fontaine', 'Erik Satie (arr. Clara Ponty)'),
    tags: ['Interiors', 'Lighting', 'Paris', 'Books', 'Slow Cinema'],
    image: 'nowness/oi-designer-lamp-reading-corner.jpg',
  },
  {
    slug: 'photostream-behind-the-lens',
    title: 'Photostream: Behind the Lens',
    series: 'photostream',
    topic: 'art-and-design',
    director: 'Dev Arora',
    duration: overitClips['clip-04'].duration,
    videoSrc: overitClips['clip-04'].src,
    date: '2026-11-22',
    location: 'New York',
    dek: 'A portrait on the cover, a hundred portraits inside: the photographer behind OVER IT’s first monograph',
    essay: [
      'Behind the Lens is a cream clothbound book with a single black-and-white face on its cover. Inside are a hundred more — every portrait the photographer made for OVER IT over five years.',
      'Dev Arora filmed her as the first copies arrived, turning pages on a pale wood table, wincing at a crop, laughing at a face she had forgotten.',
      'It is a short, generous film about seeing your own work bound and finished — and letting it go.',
    ],
    credits: crew('Dev Arora', 'Ellie Chen', 'Dev Arora', 'Arthur Russell (licensed)'),
    tags: ['Photo Books', 'Photography', 'Portrait', 'New York', 'Publishing'],
    image: 'nowness/oi-coffee-table-book-portrait.jpg',
  },
  {
    slug: 'after-hours-tokyo-bound',
    title: 'After Hours: Tokyo, Bound',
    series: 'after-hours',
    topic: 'food-and-travel',
    director: 'Kenji Morooka',
    duration: '11:02',
    date: '2026-11-20',
    location: 'Tokyo',
    dek: 'Kenji Morooka’s long-lens study of Tokyo after midnight, and the dark, cinematic photo book that came out of it',
    essay: [
      'Kenji Morooka spent eleven nights photographing the backstreets of Shinjuku in the rain. The pictures became TOKYO AFTER HOURS, a heavy black photo book printed in an edition of five hundred.',
      'The film moves between the two: the city at 2am, umbrellas folding under neon, and the finished book on a dark wooden table, its pages turned slowly under a single lamp.',
      'There are no faces in close-up and no dialogue. Morooka calls it “a weather report for the soul.”',
    ],
    credits: crew('Kenji Morooka', 'Kenji Morooka', 'Aiko Hayashida', 'Chihei Hatakeyama'),
    tags: ['Tokyo', 'Night', 'Photo Books', 'City Life', 'Slow Cinema'],
    image: 'nowness/oi-collectible-photo-book.jpg',
  },
  {
    slug: 'raw-materials-the-leather-patch',
    title: 'Raw Materials: The Leather Patch',
    series: 'raw-materials',
    topic: 'fashion-and-beauty',
    director: 'Kenji Morooka',
    duration: '3:28',
    date: '2026-11-18',
    location: 'Okayama',
    dek: 'Copper rivets, rigid indigo and a debossed eye: the smallest piece of every pair of OVER IT jeans, in extreme close-up',
    essay: [
      'It measures five centimetres across and it is the last thing sewn onto every pair of OVER IT jeans: a vegetable-tanned leather patch, debossed with the eye and the words OVER IT.',
      'Kenji Morooka filmed its making in Okayama in extreme close-up — the hide cut, the brass die pressed, the patch stitched beside a copper rivet on rigid indigo denim.',
      'It is a short, hypnotic film about detail, and a reminder that the parts of a garment you notice last are often the ones that took the longest.',
    ],
    credits: crew('Kenji Morooka', 'Kenji Morooka', 'Aiko Hayashida', 'Field recording'),
    tags: ['Denim', 'Leather', 'Japan', 'Craft', 'Details'],
    image: 'nowness/oi-denim-patch-closeup.jpg',
    shopProducts: ['eye-patch-selvedge-jean-indigo', 'wide-leg-vintage-denim-light', 'washed-leather-jacket-brown'],
    shopImages: { 'eye-patch-selvedge-jean-indigo': 'nowness/oi-denim-patch-closeup.jpg' },
  },
  {
    slug: 'define-beauty-the-eye',
    title: 'Define Beauty: The Eye',
    series: 'define-beauty',
    topic: 'fashion-and-beauty',
    director: 'Marguerite Okafor',
    duration: '8:33',
    date: '2026-11-16',
    location: 'London',
    dek: 'A cream knit crewneck, a cognac sofa and the graphic that became OVER IT’s signature',
    essay: [
      'The eye started as a doodle in the margin of a sketchbook. Now it is knitted, oversized and dark brown, into the chest of a cream crewneck — and it is the closest thing OVER IT has to a face.',
      'For Define Beauty, Marguerite Okafor asked the designer who drew it, and the people who wear it, what they see when they look at it. Answers range from “an ending” to “someone paying attention.”',
      'Okafor films the crewneck almost as a portrait sitter, sunk into a leather sofa, its sleeves pushed up, the eye looking calmly back at the camera.',
    ],
    credits: crew('Marguerite Okafor', 'Léa Fontaine', 'Marguerite Okafor', 'Clara Ponty'),
    tags: ['Knitwear', 'Graphic Design', 'Portrait', 'London', 'Leather'],
    image: 'nowness/oi-eye-crewneck-sofa.jpg',
    shopProducts: ['eye-intarsia-knit-sweater-ecru', 'eye-patch-selvedge-jean-indigo'],
    shopImages: { 'eye-intarsia-knit-sweater-ecru': 'nowness/oi-eye-crewneck-sofa.jpg' },
  },
  {
    slug: 'photostream-mendo-dornellas',
    title: 'Photostream: Mendo Dornellas',
    series: 'photostream',
    topic: 'art-and-design',
    director: 'Clémence Duval',
    duration: '6:53',
    date: '2026-11-14',
    location: 'Paris',
    dek: 'The photographer’s monograph lands on a cognac leather sofa, and forty years of street pictures come home',
    essay: [
      'Mendo Dornellas has photographed the same three streets for forty years. His first monograph — a heavy black book with a street scene on the cover — arrived this autumn.',
      'Clémence Duval filmed him with the first copy at home, on a worn cognac leather sofa, telling the story behind each picture as if the people in them might walk in.',
      'It is a quiet film about patience and about the way a book can turn a lifetime of looking into something you can hold in your lap.',
    ],
    credits: crew('Clémence Duval', 'Clémence Duval', 'Léa Fontaine', 'Nils Frahm'),
    tags: ['Photo Books', 'Photography', 'Paris', 'Leather', 'Archive'],
    image: 'nowness/oi-editorial-photo-book-leather.jpg',
  },
  {
    slug: 'in-motion-the-street',
    title: 'In Motion: The Street',
    series: 'in-motion',
    topic: 'culture-and-lifestyles',
    director: 'Saskia Lindqvist',
    duration: overitClips['clip-01'].duration,
    videoSrc: overitClips['clip-01'].src,
    date: '2026-11-12',
    location: 'London',
    dek: 'A cream slogan hoodie walks the length of an industrial street — and says exactly what everyone is thinking',
    essay: [
      'Saskia Lindqvist has always been interested in the way people walk when they think no one is watching. For The Street, she followed a single figure in a cream slogan hoodie down a Hackney Wick backstreet, at walking pace, from behind.',
      'Ninety seconds, one take, no music but the street. The hoodie says what it says; the walk does the rest.',
      '“Clothes are a sentence you speak without opening your mouth,” says Lindqvist. “This one is very short.”',
    ],
    credits: crew('Saskia Lindqvist', 'Hugo Barros', 'Mia Sørensen', 'Field recording'),
    tags: ['Hoodies', 'Street', 'London', 'One Take', 'Short Film'],
    image: 'nowness/oi-over-it-hoodie-street.jpg',
    shopProducts: ['im-over-it-hoodie-ecru', 'wide-leg-vintage-denim-light'],
  },
  {
    slug: 'portrait-of-a-place-the-gallery',
    title: 'Portrait of a Place: The Gallery',
    series: 'portrait-of-a-place',
    topic: 'art-and-design',
    director: 'Dev Arora',
    duration: '7:52',
    date: '2026-11-10',
    location: 'New York',
    dek: 'White walls, a black I’M OVER IT tee and the day before a show opens in a Bushwick gallery',
    essay: [
      'The day before an opening, a gallery is a building site. Dev Arora spent it in a Bushwick space with the artist, two technicians and a young assistant in a black I’M OVER IT tee who never stopped moving.',
      'The film follows the hang from bare walls to the final label — a level held up, a painting moved six inches and moved back, a floor swept three times.',
      'Funny, poignant and occasionally exasperating, The Gallery is a portrait of the invisible work behind every white room.',
    ],
    credits: crew('Dev Arora', 'Ellie Chen', 'Dev Arora', 'Arthur Russell (licensed)'),
    tags: ['Art', 'New York', 'Gallery', 'Graphic Tees', 'Documentary'],
    image: 'nowness/oi-im-over-it-black-tee-gallery.jpg',
    shopProducts: ['im-over-it-heavyweight-tee-black', 'over-it-eye-knit-cardigan-black'],
    shopImages: { 'im-over-it-heavyweight-tee-black': 'nowness/oi-im-over-it-black-tee-gallery.jpg' },
  },
  {
    slug: 'define-beauty-the-mushroom-lamp',
    title: 'Define Beauty: The Mushroom Lamp',
    series: 'define-beauty',
    topic: 'art-and-design',
    director: 'Aiko Hayashida',
    duration: '3:15',
    date: '2026-11-08',
    location: 'Tokyo',
    dek: 'A white dome, an olive glaze and ninety seconds of switching on: a meditation on the perfect lamp',
    essay: [
      'The Mushroom Lamp is exactly what it says: a white dome shade on a heavy, hand-thrown base glazed the colour of olives.',
      'Aiko Hayashida films it switching on at dusk in a single unbroken shot, slowing the footage just enough that the light seems to spread across the room like water.',
      'Selected for Define Beauty for its total, uncompromising focus — a film about an object that rewards your full attention.',
    ],
    credits: crew('Aiko Hayashida', 'Kenji Morooka', 'Aiko Hayashida', 'Ryuichi Sakamoto (licensed)'),
    tags: ['Lighting', 'Ceramics', 'Tokyo', 'Interiors', 'One Take'],
    image: 'nowness/oi-mushroom-lamp-olive-ceramic.jpg',
  },
  {
    slug: 'raw-materials-wide-leg-denim',
    title: 'Raw Materials: Wide-Leg Denim',
    series: 'raw-materials',
    topic: 'fashion-and-beauty',
    director: 'Inês Valadares',
    duration: '7:25',
    date: '2026-11-06',
    location: 'Lisbon',
    dek: 'From the pattern table to the finished pair: inside the Lisbon workshop where OVER IT’s wide-leg jeans are cut by hand',
    essay: [
      'The workshop is all rolls of cloth, brown-paper patterns and one long table. This is where every pair of OVER IT wide-leg jeans begins — chalked, cut and sewn by four people in a converted Lisbon warehouse.',
      'Inês Valadares filmed a week inside, from the first pattern to the moment the pattern cutter himself pulls on a finished pair and walks the length of the room to see how they move.',
      '“You can’t rush a hem,” he tells her, half joking. “It remembers.”',
    ],
    credits: crew('Inês Valadares', 'Inês Valadares', 'Pedro Saraiva', 'Field recording'),
    tags: ['Denim', 'Craft', 'Lisbon', 'Workshop', 'Documentary'],
    image: 'nowness/oi-wide-leg-denim-workshop.jpg',
    shopProducts: ['wide-leg-vintage-denim-light', 'eye-patch-selvedge-jean-indigo', 'eye-box-logo-tee-cream'],
    shopImages: { 'wide-leg-vintage-denim-light': 'nowness/oi-wide-leg-denim-workshop.jpg' },
  },
  {
    slug: 'over-it-picks-analogue',
    title: 'OVER IT Picks: Analogue',
    series: 'over-it-picks',
    topic: 'fashion-and-beauty',
    director: 'Jonah Whitlock',
    duration: overitClips['clip-02'].duration,
    videoSrc: overitClips['clip-02'].src,
    date: '2026-11-04',
    location: 'London',
    dek: 'Three friends, one vintage room and forty rolls of film: Jonah Whitlock’s behind-the-scenes documentary of an OVER IT campaign shot entirely on analogue',
    essay: [
      'The campaign was shot in a single day in a vaulted London room full of record crates, posters and a sagging armchair. The three young men in it are not models; they are friends of the photographer, and it shows.',
      'Jonah Whitlock’s documentary follows the shoot on 16mm, catching everything between the frames — the jokes, the boredom, the moment the light finally arrives through the high window.',
      'Selected by our editors for its warmth and for the rare sight of a fashion image being made by people who are clearly having a good time.',
    ],
    credits: crew('Jonah Whitlock', 'Jonah Whitlock', 'Marguerite Okafor', 'Burial (licensed)'),
    tags: ['Fashion Film', 'Analogue', 'London', '16mm', 'Behind the Scenes', 'Graphic Tees'],
    image: 'nowness/oi-analogue-campaign-group.jpg',
    shopProducts: ['over-it-x-plutonio-tee-black', 'built-from-nothing-tee-cream', 'wide-leg-vintage-denim-light'],
    shopImages: { 'over-it-x-plutonio-tee-black': 'nowness/oi-analogue-campaign-group.jpg' },
  },
  {
    slug: 'in-residence-the-gallery-apartment',
    title: 'In Residence: The Gallery Apartment',
    series: 'in-residence',
    topic: 'culture-and-lifestyles',
    director: 'Clémence Duval',
    duration: '9:27',
    date: '2026-11-02',
    location: 'Paris',
    dek: 'A collector lives among the art he cannot afford to stop buying — a week in an apartment that is half home, half gallery',
    essay: [
      'Every wall in the apartment is hung, every shelf full. Its young owner, usually in an eye-print tee and jeans, sleeps on a mattress in the one room without paintings.',
      'Clémence Duval moved in for a week, filming the strange domestic life of a gallery: dinner eaten under a large canvas, records played between sculptures, a plant watered beside a print worth more than the rent.',
      'The result is a gentle, funny portrait of collecting as compulsion — and of a room that belongs as much to the art as to the man.',
    ],
    credits: crew('Clémence Duval', 'Clémence Duval', 'Léa Fontaine', 'Nils Frahm'),
    tags: ['Interiors', 'Collecting', 'Art', 'Paris', 'Graphic Tees'],
    image: 'nowness/oi-eye-tee-gallery-sofa.jpg',
    shopProducts: ['eye-box-logo-tee-cream', 'wide-leg-vintage-denim-light'],
    shopImages: { 'eye-box-logo-tee-cream': 'nowness/oi-eye-tee-gallery-sofa.jpg' },
  },
  {
    slug: 'photostream-the-green-book',
    title: 'Photostream: The Green Book',
    series: 'photostream',
    topic: 'culture-and-lifestyles',
    director: 'Aiko Hayashida',
    duration: '4:41',
    date: '2026-10-31',
    location: 'Lisbon',
    dek: 'A sage hardcover, a candle and a Sunday morning: the life of one book on one coffee table',
    essay: [
      'The Green Book is a sage clothbound volume of black-and-white photographs. Aiko Hayashida filmed one copy on one coffee table for a whole Sunday.',
      'It is opened over breakfast, closed when the phone rings, used as a coaster, moved for a vase of flowers, opened again at dusk by someone else entirely.',
      'Built around a single gesture — a page turning — the film is a love letter to the books that become part of the furniture.',
    ],
    credits: crew('Aiko Hayashida', 'Carla Pinho', 'Aiko Hayashida', 'Bruno Pernadas'),
    tags: ['Photo Books', 'Interiors', 'Lisbon', 'Ritual', 'Slow Cinema'],
    image: 'nowness/oi-coffee-table-book-sofa.jpg',
  },
  {
    slug: 'in-motion-autumn-drive',
    title: 'In Motion: Autumn Drive',
    series: 'in-motion',
    topic: 'food-and-travel',
    director: 'Saskia Lindqvist',
    duration: overitClips['clip-03'].duration,
    videoSrc: overitClips['clip-03'].src,
    date: '2026-10-29',
    location: 'Sintra',
    dek: 'A vintage brown leather jacket, an old coupé and the back roads of Sintra as the leaves turn',
    essay: [
      'Autumn Drive was filmed in a single afternoon on the forest roads above Sintra. One man, one old coupé and one vintage brown leather jacket, its shoulders worn pale by thirty years of someone else’s life.',
      'Saskia Lindqvist choreographed the film around pauses — the car pulling over, the jacket pulled tight against the wind, a long look back down the road.',
      'The leather is about weight and memory; the film makes you feel both.',
    ],
    credits: crew('Saskia Lindqvist', 'Rui Teixeira', 'Mia Sørensen', 'Ben Frost'),
    tags: ['Leather', 'Road Trip', 'Autumn', 'Portugal', 'Outerwear'],
    image: 'nowness/oi-vintage-leather-jacket-car.jpg',
    shopProducts: ['washed-leather-jacket-brown', 'over-it-canvas-field-backpack-olive', 'eye-patch-selvedge-jean-indigo'],
    shopImages: { 'washed-leather-jacket-brown': 'nowness/oi-vintage-leather-jacket-car.jpg' },
  },
  {
    slug: 'raw-materials-nobody-saw-the-work',
    title: 'Raw Materials: Nobody Saw the Work',
    series: 'raw-materials',
    topic: 'fashion-and-beauty',
    director: 'Rafa Mendes',
    duration: '2:58',
    date: '2026-10-27',
    location: 'Lisbon',
    dek: 'A brown tee folded on a leather sofa, and the slogan that sums up every studio’s year',
    essay: [
      'NOBODY SAW THE WORK is the line the studio kept coming back to this year, so it became a tee: heavyweight brown cotton, cream print, garment-washed until it felt borrowed.',
      'Rafa Mendes filmed it as a still life — folded, unfolded, laid across a cognac leather sofa next to a notebook — intercut with the sketches, test prints and rejected colours that came before.',
      'It is a two-minute film about everything that never makes it into the final frame.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Graphic Tees', 'Still Life', 'Behind the Scenes', 'Lisbon', 'Cotton'],
    image: 'nowness/oi-nobody-saw-the-work-tee-still.jpg',
    shopProducts: ['nobody-saw-the-work-tee-chocolate', 'over-it-wavy-tee-chocolate'],
  },
  {
    slug: 'over-it-picks-the-red-edition',
    title: 'OVER IT Picks: The Red Edition',
    series: 'over-it-picks',
    topic: 'art-and-design',
    director: 'Dev Arora',
    duration: '22:34',
    date: '2026-10-25',
    location: 'New York',
    dek: 'Inside the bindery that hand-finishes the red cloth edition of the Mendo Dornellas monograph — one hundred copies, one at a time',
    essay: [
      'The standard edition of the Mendo Dornellas monograph is black. One hundred copies are bound in brick-red cloth, by hand, in a Brooklyn bindery that has worked this way for three generations.',
      'Dev Arora filmed every stage — the sewing, the gluing, the stamping of the title in gold — and finally the finished book on a dark wooden table beside a leather armchair.',
      'At twenty-two minutes, it is the longest film in this season’s Picks — and one of the most absorbing.',
    ],
    credits: crew('Dev Arora', 'Ellie Chen', 'Dev Arora', 'Arthur Russell (licensed)'),
    tags: ['Photo Books', 'Bookbinding', 'New York', 'Craft', 'Limited Edition'],
    image: 'nowness/oi-luxury-editorial-book-table.jpg',
  },
  {
    slug: 'over-it-shorts-the-burgundy-eye',
    title: 'OVER IT Shorts: The Burgundy Eye',
    series: 'over-it-shorts',
    topic: 'fashion-and-beauty',
    director: 'Rafa Mendes',
    duration: '1:28',
    date: '2026-10-23',
    location: 'Lisbon',
    dek: 'Ninety seconds in the print room as the burgundy eye is pulled, one tee at a time',
    essay: [
      'The burgundy eye is the most-requested print in the OVER IT archive. Rafa Mendes filmed the latest run on his phone — ink mixed, screen lowered, squeegee pulled, tee lifted.',
      'Then he followed one shirt out of the print room and into a bookshelf-lined flat, where it was worn for the first time.',
      'It is quick, satisfying and deeply sincere — exactly what the Shorts are for.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Screen Printing', 'Graphic Tees', 'Behind the Scenes', 'Lisbon'],
    image: 'nowness/oi-eye-tee-burgundy-print.jpg',
    shopProducts: ['eye-box-logo-tee-cream', 'wide-leg-vintage-denim-light'],
    shopImages: { 'eye-box-logo-tee-cream': 'nowness/oi-eye-tee-burgundy-print.jpg' },
  },
  {
    slug: 'define-beauty-against-concrete',
    title: 'Define Beauty: Against Concrete',
    series: 'define-beauty',
    topic: 'fashion-and-beauty',
    director: 'Marguerite Okafor',
    duration: overitClips['clip-05'].duration,
    videoSrc: overitClips['clip-05'].src,
    date: '2026-10-21',
    location: 'Lisbon',
    dek: 'A white I’M OVER IT tee, a raw concrete wall and hard afternoon sun: Marguerite Okafor on the beauty of saying it plainly',
    essay: [
      'For this Define Beauty portrait, Marguerite Okafor stripped everything back: one model, one white tee printed with I’M OVER IT four times over, one concrete wall and the low winter sun.',
      'The face is barely in frame. The film is about posture instead — shoulders dropped, hands loose, the shirt moving in the wind off the river.',
      'Against the concrete, the slogan looks less like a complaint than a release. The film makes a quiet case for restraint.',
    ],
    credits: crew('Marguerite Okafor', 'Léa Fontaine', 'Marguerite Okafor', 'Clara Ponty'),
    tags: ['Portrait', 'Graphic Tees', 'Lisbon', 'Minimalism', 'Womenswear'],
    image: 'nowness/oi-im-over-it-tee-concrete.jpg',
    shopProducts: ['im-over-it-repeat-tee-white', 'wide-leg-vintage-denim-light'],
    shopImages: { 'im-over-it-repeat-tee-white': 'nowness/oi-im-over-it-tee-concrete.jpg' },
  },
  {
    slug: 'over-it-shorts-the-fitting',
    title: 'OVER IT Shorts: The Fitting',
    series: 'over-it-shorts',
    topic: 'fashion-and-beauty',
    director: 'Rafa Mendes',
    duration: '1:37',
    date: '2026-10-19',
    location: 'Lisbon',
    dek: 'Ninety seconds in the fitting room with one white tee and the studio’s most opinionated pattern cutter',
    essay: [
      'Senhor Abílio has been cutting patterns for OVER IT since the first shop opened. He has opinions about shoulders. He has opinions about everything.',
      'Rafa Mendes filmed a single fitting — one white I’M OVER IT tee on one patient model against a studio wall — and let Abílio talk.',
      'The result is ninety seconds of fit wisdom, delivered with the comic timing of a man who has seen every possible mistake.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio', [{ role: 'Pattern Cutter', name: 'Abílio Santos' }]),
    tags: ['Fit', 'Humour', 'Behind the Scenes', 'Graphic Tees'],
    image: 'nowness/oi-im-over-it-tee-model.jpg',
    shopProducts: ['im-over-it-repeat-tee-white', 'im-over-it-heavyweight-tee-cream'],
    shopImages: { 'im-over-it-repeat-tee-white': 'nowness/oi-im-over-it-tee-model.jpg' },
  },
  {
    slug: 'in-residence-sunday-crewneck',
    title: 'In Residence: Sunday Crewneck',
    series: 'in-residence',
    topic: 'culture-and-lifestyles',
    director: 'Clémence Duval',
    duration: '5:40',
    date: '2026-10-17',
    location: 'Porto',
    dek: 'A cream OVER IT sweatshirt, an old sofa and the slowest day of the week in a Porto apartment',
    essay: [
      'Sunday Crewneck does nothing in a hurry. Clémence Duval filmed a single Sunday in a Porto apartment full of plants and lamps, where the only plan was the sofa.',
      'The cream OVER IT crewneck is on from the first record to the last. It gets a fold of sunlight at noon, a spilled tea at four and a blanket over it by ten.',
      'It is a small film about comfort, and about the clothes that become part of how we rest.',
    ],
    credits: crew('Clémence Duval', 'Carla Pinho', 'Léa Fontaine', 'Erik Satie (arr. Clara Ponty)'),
    tags: ['Interiors', 'Sweatshirts', 'Porto', 'Ritual', 'Slow Cinema'],
    image: 'nowness/oi-over-it-crewneck-sofa.jpg',
    shopProducts: ['over-it-crewneck-ecru', 'wide-leg-vintage-denim-light', 'eye-intarsia-knit-sweater-ecru'],
    shopImages: { 'over-it-crewneck-ecru': 'nowness/oi-over-it-crewneck-sofa.jpg' },
  },
  {
    slug: 'photostream-new-york',
    title: 'Photostream: New York',
    series: 'photostream',
    topic: 'food-and-travel',
    director: 'Dev Arora',
    duration: '10:00',
    date: '2026-10-15',
    location: 'New York',
    dek: 'A city in a book, a book on a sofa: Dev Arora on the most-borrowed volume in a Brooklyn library room',
    essay: [
      'NEW YORK is a burgundy hardcover with a skyline on the cover, and in one Brooklyn apartment it is the book everyone borrows and nobody returns on time.',
      'Dev Arora filmed it on the leather sofa of the apartment’s library room and in the hands of the friends who have taken it home — each finding a different city inside.',
      'Chosen for Photostream for its patience and its unexpected humour.',
    ],
    credits: crew('Dev Arora', 'Ellie Chen', 'Dev Arora', 'Arthur Russell (licensed)'),
    tags: ['Photo Books', 'New York', 'City Life', 'Leather', 'Humour'],
    image: 'nowness/oi-new-york-book-leather-sofa.jpg',
  },
  {
    slug: 'define-beauty-lacquer-and-light',
    title: 'Define Beauty: Lacquer & Light',
    series: 'define-beauty',
    topic: 'art-and-design',
    director: 'Inês Valadares',
    duration: '6:05',
    date: '2026-10-13',
    location: 'Lisbon',
    dek: 'Thirty coats of burgundy lacquer, one bare bulb: the lamp-maker who treats light like a material',
    essay: [
      'The lamp is three stacked burgundy spheres, lacquered thirty times, topped with a single exposed bulb. Its maker spends more time on the finish than on anything else.',
      'Inês Valadares films the coats going on, one a day for a month, and the finished lamp at home on a wooden table between a stack of books and a gilt-framed painting.',
      'For Define Beauty, the answer is depth: the way a surface built slowly holds light differently from one made fast.',
    ],
    credits: crew('Inês Valadares', 'Rui Teixeira', 'Pedro Saraiva', 'Field recording'),
    tags: ['Lighting', 'Lacquer', 'Lisbon', 'Craft', 'Interiors'],
    image: 'nowness/oi-sculptural-lamp-bookshelf.jpg',
  },
  {
    slug: 'portrait-of-a-place-the-porch',
    title: 'Portrait of a Place: The Porch',
    series: 'portrait-of-a-place',
    topic: 'food-and-travel',
    director: 'Clémence Duval',
    duration: '8:20',
    date: '2026-10-11',
    location: 'Sintra',
    dek: 'A striped rugby shirt, a wooden porch and the playing field beyond it, from first light to the last game',
    essay: [
      'The porch looks out over a village playing field outside Sintra. Clémence Duval spent a day on it with the young man who lives there, in a brown-and-cream striped rugby shirt that once belonged to his father.',
      'She films the field as it fills and empties — a dog walker at dawn, a Sunday match at noon, two kids kicking a ball until it is too dark to see.',
      'Built around a field recording of the day, it is a film you hear as much as see.',
    ],
    credits: crew('Clémence Duval', 'Clémence Duval', 'Léa Fontaine', 'Field recording'),
    tags: ['Portugal', 'Countryside', 'Travel', 'Rugby', 'Field Recording'],
    image: 'nowness/oi-striped-rugby-field.jpg',
    shopProducts: ['rugby-stripe-polo-chocolate', 'over-it-striped-oxford-shirt-blue'],
  },
  {
    slug: 'in-residence-the-print-studio',
    title: 'In Residence: The Print Studio',
    series: 'in-residence',
    topic: 'art-and-design',
    director: 'Marguerite Okafor',
    duration: '7:10',
    date: '2026-10-09',
    location: 'London',
    dek: 'Sun through tall windows, prints on every surface: the illustrator who draws OVER IT’s graphics, at home in his studio',
    essay: [
      'Every graphic OVER IT has printed in the last three years started on a table in this room — a sunny first-floor studio in Peckham with tall windows and drawings pinned to every wall.',
      'Marguerite Okafor films the illustrator at work in a green OVER IT tee of his own design, sketching, scanning, redrawing the same letter twenty times until it sits right.',
      'It is a warm, tactile portrait of a working studio — and of the idea that a mass-produced object can still carry a human hand.',
    ],
    credits: crew('Marguerite Okafor', 'Jonah Whitlock', 'Marguerite Okafor', 'Kelly Lee Owens'),
    tags: ['Illustration', 'Graphic Design', 'London', 'Artist Studio', 'Graphic Tees'],
    image: 'nowness/oi-studio-portrait-green-tee.jpg',
    shopProducts: ['over-it-wavy-tee-green', 'after-hours-tee-green'],
  },
  {
    slug: 'over-it-picks-the-burgundy-circle',
    title: 'OVER IT Picks: The Burgundy Circle',
    series: 'over-it-picks',
    topic: 'art-and-design',
    director: 'Kenji Morooka',
    duration: '3:20',
    date: '2026-10-07',
    location: 'Tokyo',
    dek: 'A white hardcover with a single burgundy circle: a Tokyo designer on the hardest cover she ever made',
    essay: [
      'The cover is white, with one burgundy circle and one word in small type. It took the designer eight months and more than two hundred versions to arrive at it.',
      'Kenji Morooka films the finished book on a pale wooden table in her Tokyo studio, intercut with the pinned-up rejects that line the walls around it.',
      'Selected by our editors for its precision — a three-minute film about how much work it takes to make something look simple.',
    ],
    credits: crew('Kenji Morooka', 'Kenji Morooka', 'Aiko Hayashida', 'Chihei Hatakeyama'),
    tags: ['Graphic Design', 'Photo Books', 'Tokyo', 'Minimalism', 'Publishing'],
    image: 'nowness/oi-hardcover-book-burgundy.jpg',
  },
  {
    slug: 'over-it-shorts-the-washed-cap',
    title: 'OVER IT Shorts: The Washed Cap',
    series: 'over-it-shorts',
    topic: 'culture-and-lifestyles',
    director: 'Rafa Mendes',
    duration: '1:12',
    date: '2026-10-05',
    location: 'Lisbon',
    dek: 'Washed eleven times, sun-faded once: the life of one burgundy cap, told in seventy seconds',
    essay: [
      'Every OVER IT washed cap is garment-dyed and then washed until it looks like it has been worn for years. Rafa Mendes decided to find out how many years.',
      'His film follows one burgundy cap from the dye vat to a sunny wooden desk, where it sits beside a film camera looking exactly as old as it was designed to.',
      'Seventy seconds, one joke, one very good cap.',
    ],
    credits: crew('Rafa Mendes', 'Rafa Mendes', 'Rafa Mendes', 'OVER IT Studio'),
    tags: ['Accessories', 'Still Life', 'Humour', 'Lisbon'],
    image: 'nowness/oi-burgundy-cap-still-life.jpg',
    shopProducts: ['eye-logo-washed-cap-burgundy', 'over-it-canvas-field-backpack-olive'],
  },
]

/* ------------------------------------------------------------------ */
/* Playlists                                                           */
/* ------------------------------------------------------------------ */

export const playlists: Playlist[] = [
  {
    slug: 'made-by-hand',
    title: 'Made by Hand',
    curator: 'OVER IT Editors',
    description: 'Patches, patterns, kilns and print rooms — films about the people who still make things one at a time.',
    films: ['raw-materials-the-leather-patch', 'raw-materials-wide-leg-denim', 'define-beauty-the-ceramicist', 'raw-materials-built-from-nothing', 'over-it-picks-the-red-edition'],
    cover: 'nowness/oi-denim-patch-closeup.jpg',
  },
  {
    slug: 'after-dark',
    title: 'After Dark',
    curator: 'Jonah Whitlock',
    description: 'Night films for night owls: basement studios, limited editions and the city between last orders and the first bus.',
    films: ['sound-and-vision-nothing-was-given', 'after-hours-tokyo-bound', 'after-hours-the-box-set', 'sound-and-vision-the-burgundy-hour', 'portrait-of-a-place-the-loft'],
    cover: 'nowness/oi-collectible-photo-book.jpg',
  },
  {
    slug: 'the-living-room-library',
    title: 'The Living Room Library',
    curator: 'Dev Arora',
    description: 'Every Photostream film: coffee-table books, the rooms they live in and the people who never quite finish them.',
    films: ['photostream-coffee-table-books', 'photostream-behind-the-lens', 'photostream-mendo-dornellas', 'photostream-the-green-book', 'photostream-new-york'],
    cover: 'nowness/oi-coffee-table-book-sofa.jpg',
  },
  {
    slug: 'studio-sessions',
    title: 'Studio Sessions',
    curator: 'Tomás Reboredo',
    description: 'Patch bays, tape machines and the slogans worn while the work gets done.',
    films: ['raw-materials-built-from-nothing', 'sound-and-vision-sem-atalhos', 'sound-and-vision-nothing-was-given', 'sound-and-vision-the-burgundy-hour', 'over-it-shorts-im-over-it'],
    cover: 'nowness/oi-cream-tee-recording-studio.jpg',
  },
  {
    slug: 'objects-of-desire',
    title: 'Objects of Desire',
    curator: 'Inês Valadares',
    description: 'Lamps, vases and the ceramicists, lacquerers and potters who make rooms worth sitting in.',
    films: ['define-beauty-the-ceramicist', 'define-beauty-terracotta', 'define-beauty-the-mushroom-lamp', 'define-beauty-lacquer-and-light', 'in-residence-the-reading-corner'],
    cover: 'nowness/oi-mushroom-lamp-olive-ceramic.jpg',
  },
  {
    slug: 'studio-in-two-minutes',
    title: 'The Studio in Two Minutes',
    curator: 'OVER IT Studio',
    description: 'The quickest way to get to know us: every OVER IT Short, back to back.',
    films: ['over-it-shorts-im-over-it', 'over-it-shorts-the-burgundy-eye', 'over-it-shorts-the-fitting', 'over-it-shorts-the-washed-cap'],
    cover: 'nowness/oi-im-over-it-hoodie-back.jpg',
  },
]

/* ------------------------------------------------------------------ */
/* Homepage curation                                                   */
/* ------------------------------------------------------------------ */

export const homeCuration = {
  hero: 'photostream-coffee-table-books',
  topicRows: [
    { title: 'Studio Sessions', films: ['raw-materials-built-from-nothing', 'sound-and-vision-sem-atalhos', 'sound-and-vision-nothing-was-given'] },
    { title: 'Objects of Desire', films: ['define-beauty-the-ceramicist', 'define-beauty-the-mushroom-lamp', 'define-beauty-lacquer-and-light'] },
    { title: 'The Living Room Library', films: ['photostream-mendo-dornellas', 'photostream-behind-the-lens', 'photostream-new-york'] },
  ] satisfies TopicRow[],
  featuredSeries: { series: 'in-residence' as SeriesSlug, films: ['in-residence-the-leather-sofa-sessions', 'in-residence-the-gallery-apartment'] },
  picks: ['over-it-picks-analogue', 'over-it-picks-the-red-edition', 'after-hours-the-box-set', 'portrait-of-a-place-the-loft', 'define-beauty-the-eye', 'over-it-picks-the-burgundy-circle'],
}

export const moreToLove: MoreToLoveItem[] = [
  {
    kicker: 'Exhibition',
    title: 'Mendo Dornellas: Three Streets, Forty Years',
    body: 'Following our Photostream film, the OVER IT New York space presents the first exhibition of photographer Mendo Dornellas, whose monograph is the subject of two films this season. Bringing together more than 80 prints — many never shown before — alongside the hand-bound red edition, the show traces a singular practice shaped by three streets across four decades. 12 February – 30 May 2027.',
    image: 'nowness/oi-luxury-editorial-book-table.jpg',
    to: '/watch/film/photostream-mendo-dornellas',
  },
  {
    kicker: 'Event',
    title: 'After Hours: The Box Set Launch Night',
    body: 'The AFTER HOURS limited-edition box — three hundred numbered sets, each with a folded print tee, burgundy tissue and a signed card — launches with a late-night opening at the OVER IT Lisbon flagship. DJ sets from the Studio Sessions artists, the box-packing film on loop and the studio team on hand to sign. Friday 9 January 2027, 8pm until late.',
    image: 'nowness/oi-limited-edition-box-set.jpg',
    to: '/watch/film/after-hours-the-box-set',
  },
  {
    kicker: 'Installation',
    title: 'The Ceramicist: A Room Arranged',
    body: 'The OVER IT Lisbon flagship turns its window into a living room this season, recreating the walnut sideboard from Define Beauty: The Ceramicist with the original stacked vases, the terracotta eye lamp and a reading corner open to visitors. Pieces from the series are available to order in store. Open late every Thursday until 26 February 2027.',
    image: 'nowness/oi-ceramic-lamp-sideboard.jpg',
    to: '/watch/film/define-beauty-the-ceramicist',
  },
]

/* ------------------------------------------------------------------ */
/* Lookups & helpers                                                   */
/* ------------------------------------------------------------------ */

/** Films sorted newest first. */
export const filmsByDate: Film[] = [...films].sort((a, b) => b.date.localeCompare(a.date))

export const filmBySlug = (slug: string) => films.find((f) => f.slug === slug)
export const seriesBySlug = (slug: string) => series.find((s) => s.slug === slug)
export const topicBySlug = (slug: string) => topics.find((t) => t.slug === slug)
export const playlistBySlug = (slug: string) => playlists.find((p) => p.slug === slug)
export const contributorByName = (name: string) => contributors.find((c) => c.name === name)

export const filmsInSeries = (slug: string) => filmsByDate.filter((f) => f.series === slug)
export const filmsInTopic = (slug: string) => filmsByDate.filter((f) => f.topic === slug)
export const filmsByDirector = (name: string) => filmsByDate.filter((f) => f.director === name)
export const filmsWithTag = (tag: string) => filmsByDate.filter((f) => f.tags.includes(tag))

export function resolveFilms(slugs: string[]): Film[] {
  return slugs.map(filmBySlug).filter((f): f is Film => !!f)
}

export function durationToSeconds(d: string): number {
  const [m, s] = d.split(':').map(Number)
  return (m || 0) * 60 + (s || 0)
}

export function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec))
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

/** "14 December 2026" (cards). */
export function formatCardDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** "December 16, 2026" (article). */
export function formatLongDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  return `${MONTHS[m - 1]} ${d}, ${y}`
}

export function totalDuration(list: Film[]): string {
  const sec = list.reduce((n, f) => n + durationToSeconds(f.duration), 0)
  const m = Math.round(sec / 60)
  return m >= 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m} min`
}
