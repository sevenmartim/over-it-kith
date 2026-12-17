import { assetUrl } from '../../utils/assetUrl'
// Flagship store + OVER IT Gallery data (Session 13).
// All imagery is real OVER IT brand photography (public/images/overit-brand + public/images/nowness/oi-*).

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6 // 0 = Sunday (matches Date#getDay)

/** Opening window in local store time, 24h "HH:MM". `null` = closed all day. */
export type DayHours = { open: string; close: string } | null

/** Index 0 = Sunday … 6 = Saturday. */
export type WeeklyHours = [DayHours, DayHours, DayHours, DayHours, DayHours, DayHours, DayHours]

export type Region = 'europe' | 'americas' | 'asia'

export type StoreStatus = 'open' | 'coming-soon'

export interface StoreLocation {
  slug: string
  city: string
  country: string
  /** Display name, e.g. "OVER IT Lisbon". */
  name: string
  neighborhood: string
  address: string[]
  phone: string
  email: string
  /** IANA timezone used to compute "Open now". */
  timezone: string
  coords: { lat: number; lng: number }
  region: Region
  status: StoreStatus
  /** Short label shown on cards, e.g. "Flagship" / "Opening Spring 2027". */
  label: string
  opened?: number
  hours: WeeklyHours
  /** Exceptional dates shown under the weekly hours. */
  holidayNote?: string
  intro: string
  description: string[]
  services: string[]
  image: string
  interior: string
  gallery: string[]
  /** Alt text describing the real photographs above (image, interior, gallery[i]). */
  alts: { image: string; interior: string; gallery: string[] }
  /** Slug of the art space in `gallerySpaces` when this flagship hosts the OVER IT Gallery. */
  gallerySpace?: string
}

const h = (open: string, close: string): DayHours => ({ open, close })
const everyDay = (open: string, close: string): WeeklyHours => [h(open, close), h(open, close), h(open, close), h(open, close), h(open, close), h(open, close), h(open, close)]

export const stores: StoreLocation[] = [
  {
    slug: 'lisbon',
    city: 'Lisbon',
    country: 'Portugal',
    name: 'OVER IT Lisbon',
    neighborhood: 'Chiado',
    address: ['Rua Garrett 74', '1200-204 Lisboa', 'Portugal'],
    phone: '+351 21 340 7400',
    email: 'lisbon@overit.studio',
    timezone: 'Europe/Lisbon',
    coords: { lat: 38.7107, lng: -9.1421 },
    region: 'europe',
    status: 'open',
    label: 'Home Flagship',
    opened: 2019,
    hours: [h('11:00', '19:00'), h('10:00', '20:00'), h('10:00', '20:00'), h('10:00', '20:00'), h('10:00', '21:00'), h('10:00', '21:00'), h('10:00', '21:00')],
    holidayNote: 'Closed 25 Dec & 1 Jan. Late opening until 22:00, 18–23 Dec.',
    intro: 'Where it started. Three floors in a restored 19th-century pharmacy at the top of Chiado.',
    description: [
      'Our first and largest store occupies a restored 1880s pharmacy on Rua Garrett, with its original azulejo-lined stairwell and oak apothecary cabinets repurposed as product displays.',
      'The ground floor carries the full mens and womens collections; the first floor houses the archive room and in-house alterations atelier. The OVER IT Gallery occupies the old courtyard rooms at the back, with rotating exhibitions, sculptural objects and photography monographs.',
    ],
    services: ['OVER IT Gallery', 'Alterations Atelier', 'Archive Room', 'Personal Styling', 'Reserve Online, Pick Up In Store', 'Tax-Free Shopping'],
    image: assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'),
    interior: assetUrl('/images/overit-brand/ceramic-eye-table-lamp.jpg'),
    gallery: [assetUrl('/images/nowness/oi-im-over-it-black-tee-gallery.jpg'), assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'), assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg')],
    alts: {
      image: 'Sculptural OVER IT ceramics displayed in the Lisbon store interior',
      interior: 'Ceramic Eye Table Lamp on a sideboard',
      gallery: ["The I'm Over It tee in black, photographed in the OVER IT Gallery", 'The OVER IT crew on a studio sofa', 'Burgundy stacked ceramic lamp in a living room'],
    },
    gallerySpace: 'gallery-lisbon',
  },
  {
    slug: 'porto',
    city: 'Porto',
    country: 'Portugal',
    name: 'OVER IT Porto',
    neighborhood: 'Ribeira',
    address: ['Rua das Flores 112', '4050-266 Porto', 'Portugal'],
    phone: '+351 22 208 1120',
    email: 'porto@overit.studio',
    timezone: 'Europe/Lisbon',
    coords: { lat: 41.1442, lng: -8.6135 },
    region: 'europe',
    status: 'open',
    label: 'Flagship',
    opened: 2021,
    hours: [null, h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30')],
    holidayNote: 'Closed 25 Dec, 1 Jan & 24 Jun (São João).',
    intro: 'A granite townhouse on the city’s oldest merchant street, a few minutes from the Douro.',
    description: [
      'Rua das Flores has been home to goldsmiths and textile merchants since the 1500s. Our Porto store continues that lineage with a focus on knitwear and outerwear, much of it made within 50 km of the shop floor.',
      'The upper floor hosts our seasonal maker residencies and the OVER IT Gallery Porto, a white room for exhibitions, ceramics and monograph launches.',
    ],
    services: ['OVER IT Gallery', 'Maker Residencies', 'Knitwear Repair', 'Reserve Online, Pick Up In Store', 'Tax-Free Shopping'],
    image: assetUrl('/images/nowness/oi-ceramics-sideboard.jpg'),
    interior: assetUrl('/images/nowness/oi-wide-leg-denim-workshop.jpg'),
    gallery: [assetUrl('/images/nowness/oi-eye-tee-gallery-sofa.jpg'), assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'), assetUrl('/images/nowness/oi-ceramic-lamp-sideboard.jpg')],
    alts: {
      image: 'Hand-thrown ceramics arranged on a sideboard',
      interior: 'Wide-leg vintage denim in the workshop',
      gallery: ['Eye tee on a gallery sofa', 'Eye Intarsia Knit Sweater in ecru on a leather sofa', 'Ceramic lamp on a sideboard'],
    },
    gallerySpace: 'gallery-porto',
  },
  {
    slug: 'paris',
    city: 'Paris',
    country: 'France',
    name: 'OVER IT Paris',
    neighborhood: 'Le Marais',
    address: ['38 Rue de Turenne', '75003 Paris', 'France'],
    phone: '+33 1 42 78 38 00',
    email: 'paris@overit.studio',
    timezone: 'Europe/Paris',
    coords: { lat: 48.8584, lng: 2.3646 },
    region: 'europe',
    status: 'open',
    label: 'Flagship',
    opened: 2022,
    hours: [h('12:00', '19:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('10:30', '20:00')],
    holidayNote: 'Closed 25 Dec & 1 Jan.',
    intro: 'A former textile workshop in the upper Marais, opened onto a cobbled courtyard.',
    description: [
      'Set behind a carriage door on Rue de Turenne, the Paris flagship occupies a double-height former textile workshop with its original iron trusses intact.',
      'In summer the courtyard hosts a rotating programme of book launches and listening sessions.',
    ],
    services: ['Book Launches', 'Personal Styling', 'Monogramming', 'Reserve Online, Pick Up In Store', 'Détaxe'],
    image: assetUrl('/images/nowness/oi-designer-lamp-reading-corner.jpg'),
    interior: assetUrl('/images/nowness/oi-sculptural-lamp-bookshelf.jpg'),
    gallery: [assetUrl('/images/nowness/oi-luxury-editorial-book-table.jpg'), assetUrl('/images/overit-brand/mundo-darkroom-book-sofa.jpg'), assetUrl('/images/nowness/oi-chocolate-over-it-tee-loft.jpg')],
    alts: {
      image: 'Designer lamp in a reading corner',
      interior: 'Sculptural lamp beside a bookshelf',
      gallery: ['OVER IT Publishing monograph on a table', 'Mendo Dornellas: Darkroom on a sofa', 'OVER IT tee in chocolate in a loft'],
    },
  },
  {
    slug: 'london',
    city: 'London',
    country: 'United Kingdom',
    name: 'OVER IT London',
    neighborhood: 'Soho',
    address: ['21 Lexington Street', 'London W1F 9AF', 'United Kingdom'],
    phone: '+44 20 7437 2100',
    email: 'london@overit.studio',
    timezone: 'Europe/London',
    coords: { lat: 51.5129, lng: -0.1355 },
    region: 'europe',
    status: 'open',
    label: 'Flagship',
    opened: 2024,
    hours: [h('12:00', '18:00'), h('10:00', '19:00'), h('10:00', '19:00'), h('10:00', '19:00'), h('10:00', '20:00'), h('10:00', '20:00'), h('10:00', '19:00')],
    holidayNote: 'Closed 25 & 26 Dec. Boxing Day sale online only.',
    intro: 'Two Georgian shopfronts knocked through on a quiet Soho side street.',
    description: [
      'Our London flagship joins two listed Georgian shopfronts on Lexington Street. Reclaimed timber floors, steel rails and a single long counter keep the focus on the clothes.',
      'The lower ground floor is dedicated to technical outerwear and footwear, with a fitting lounge available by appointment.',
    ],
    services: ['Footwear Lounge', 'Personal Styling', 'Appointments', 'Reserve Online, Pick Up In Store'],
    image: assetUrl('/images/nowness/oi-analogue-campaign-group.jpg'),
    interior: assetUrl('/images/nowness/oi-cream-tee-recording-studio.jpg'),
    gallery: [assetUrl('/images/nowness/oi-studio-portrait-green-tee.jpg'), assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'), assetUrl('/images/nowness/oi-im-over-it-tee-concrete.jpg')],
    alts: {
      image: 'The OVER IT Analogue campaign, shot in a London room full of record crates',
      interior: 'Cream OVER IT tee in a recording studio',
      gallery: ['Studio portrait in a green OVER IT tee', 'Washed Leather Jacket, back print', "I'm Over It tee against concrete"],
    },
  },
  {
    slug: 'new-york',
    city: 'New York',
    country: 'United States',
    name: 'OVER IT New York',
    neighborhood: 'SoHo',
    address: ['117 Mercer Street', 'New York, NY 10012', 'United States'],
    phone: '+1 212 966 1170',
    email: 'newyork@overit.studio',
    timezone: 'America/New_York',
    coords: { lat: 40.7243, lng: -73.9993 },
    region: 'americas',
    status: 'open',
    label: 'Flagship',
    opened: 2023,
    hours: [h('11:00', '19:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('11:00', '20:00'), h('11:00', '21:00'), h('10:00', '21:00')],
    holidayNote: 'Closed Thanksgiving Day & 25 Dec.',
    intro: 'A cast-iron loft on Mercer Street — our first store outside Europe.',
    description: [
      'Behind a landmarked cast-iron façade, the New York flagship spans 600 m² across a single open floor with 5-metre ceilings and original Corinthian columns.',
      'A long reading table stocked with OVER IT Publishing monographs anchors the rear of the space, and the store hosts monthly releases and community events.',
    ],
    services: ['Reading Table', 'Release Raffles', 'Personal Styling', 'Alterations', 'Reserve Online, Pick Up In Store'],
    image: assetUrl('/images/overit-brand/new-york-book-leather-sofa.jpg'),
    interior: assetUrl('/images/nowness/oi-im-over-it-tee-leather-sofa.jpg'),
    gallery: [assetUrl('/images/nowness/oi-over-it-hoodie-street.jpg'), assetUrl('/images/nowness/oi-vintage-leather-jacket-car.jpg'), assetUrl('/images/overit-brand/im-over-it-tee-cream-sofa.jpg')],
    alts: {
      image: 'New York: The Art of Making It on a leather sofa',
      interior: "I'm Over It tee on a leather sofa",
      gallery: ['OVER IT hoodie on the street', 'Vintage leather jacket by a car', "I'm Over It Heavyweight Tee in cream on a sofa"],
    },
  },
  {
    slug: 'tokyo',
    city: 'Tokyo',
    country: 'Japan',
    name: 'OVER IT Tokyo',
    neighborhood: 'Shibuya',
    address: ['6-14-2 Jingumae', 'Shibuya-ku, Tokyo 150-0001', 'Japan'],
    phone: '+81 3 6427 6140',
    email: 'tokyo@overit.studio',
    timezone: 'Asia/Tokyo',
    coords: { lat: 35.6656, lng: 139.7036 },
    region: 'asia',
    status: 'open',
    label: 'Flagship',
    opened: 2025,
    hours: everyDay('11:00', '20:00'),
    holidayNote: 'Closed 1–2 Jan.',
    intro: 'A concrete-and-cedar pavilion on the backstreets between Harajuku and Shibuya.',
    description: [
      'Designed with a Tokyo studio, the pavilion pairs board-formed concrete with Japanese cedar and a sunken central courtyard planted with maples.',
      'Tokyo carries exclusive collaborations with Japanese denim and knit makers, alongside a quiet reading counter stocked with OVER IT Publishing monographs.',
    ],
    services: ['Monograph Library', 'Japan Exclusives', 'Denim Hemming', 'Tax-Free Shopping'],
    image: assetUrl('/images/overit-brand/tokyo-night-book.jpg'),
    interior: assetUrl('/images/nowness/oi-mushroom-lamp-olive-ceramic.jpg'),
    gallery: [assetUrl('/images/overit-brand/book-burgundy-circle-cover.jpg'), assetUrl('/images/nowness/oi-collectible-photo-book.jpg'), assetUrl('/images/nowness/oi-hardcover-book-burgundy.jpg')],
    alts: {
      image: 'OVER IT: Tokyo After Hours photo book',
      interior: 'Olive ceramic mushroom lamp',
      gallery: ['Tokyo: Burgundy Circle Monograph cover', 'Collectible OVER IT photo book', 'Burgundy hardcover book'],
    },
  },
]

export const getStore = (slug: string) => stores.find((s) => s.slug === slug)

export const regions: { id: Region | 'all'; label: string }[] = [
  { id: 'all', label: 'All Locations' },
  { id: 'europe', label: 'Europe' },
  { id: 'americas', label: 'Americas' },
  { id: 'asia', label: 'Asia' },
]

/* ----------------------------------------------------------------------------
 * OVER IT Gallery (art spaces inside the Lisbon and Porto flagships; route: /hospitality)
 * --------------------------------------------------------------------------*/

export interface GallerySpace {
  slug: string
  name: string
  storeSlug: string
  city: string
  blurb: string
  /** Exhibition floor area in m². */
  area: number
  hours: WeeklyHours
  image: string
  imageAlt: string
  /** The exhibition currently on view at this space. */
  exhibition: { title: string; description: string; dates: string }
}

export const gallerySpaces: GallerySpace[] = [
  {
    slug: 'gallery-lisbon',
    name: 'OVER IT Gallery Lisbon',
    storeSlug: 'lisbon',
    city: 'Lisbon',
    blurb: 'Three white rooms around the old pharmacy courtyard. Exhibitions change every eight weeks.',
    area: 140,
    hours: [h('11:00', '19:00'), h('10:00', '20:00'), h('10:00', '20:00'), h('10:00', '20:00'), h('10:00', '22:00'), h('10:00', '22:00'), h('10:00', '22:00')],
    image: assetUrl('/images/nowness/oi-im-over-it-black-tee-gallery.jpg'),
    imageAlt: "The I'm Over It tee in black, photographed in the OVER IT Gallery",
    exhibition: { title: 'Mendo Dornellas: Darkroom', description: 'Silver gelatin prints from the darkroom of Mendo Dornellas, shown alongside the monograph.', dates: '12 Dec 2026 – 22 Feb 2027' },
  },
  {
    slug: 'gallery-porto',
    name: 'OVER IT Gallery Porto',
    storeSlug: 'porto',
    city: 'Porto',
    blurb: 'A single granite-walled room above the Rua das Flores store, given over to ceramics and sculptural objects.',
    area: 85,
    hours: [null, h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30'), h('10:00', '19:30')],
    image: assetUrl('/images/nowness/oi-eye-tee-gallery-sofa.jpg'),
    imageAlt: 'The OVER IT eye tee on a sofa in the gallery',
    exhibition: { title: 'The Eye, In Clay', description: 'Hand-thrown lamps and vessels from our ceramic studio, each carrying the OVER IT eye.', dates: '28 Nov 2026 – 31 Jan 2027' },
  },
]

export interface ProgrammeItem {
  name: string
  description?: string
  /** EUR base, formatted via StoreContext. Omit for free entry. */
  price?: number
  tag?: string
  /** Optional link, e.g. to the product page of an object or monograph. */
  to?: string
}

export interface ProgrammeSection {
  title: string
  items: ProgrammeItem[]
}

/** The OVER IT Gallery programme: exhibitions, objects, monographs and talks. */
export const programme: ProgrammeSection[] = [
  {
    title: 'Exhibitions',
    items: [
      { name: 'Mendo Dornellas: Darkroom', description: 'Lisbon · 12 Dec 2026 – 22 Feb 2027', tag: 'Now Showing' },
      { name: 'The Eye, In Clay', description: 'Porto · 28 Nov 2026 – 31 Jan 2027', tag: 'Now Showing' },
      { name: 'Tokyo After Hours', description: 'Lisbon · Night photographs from the monograph · from 6 Mar 2027', tag: 'Upcoming' },
      { name: 'People Who Make Things', description: 'Porto · Portraits of the makers behind OVER IT · from 13 Feb 2027', tag: 'Upcoming' },
    ],
  },
  {
    title: 'Objects',
    items: [
      { name: 'Ceramic Eye Table Lamp', description: 'Hand-thrown stoneware, glazed one at a time', price: 345, tag: 'Signature', to: '/products/ceramic-eye-table-lamp' },
      { name: 'Burgundy Stacked Ceramic Lamp', description: 'Stacked forms in a deep burgundy glaze', price: 295, to: '/products/burgundy-stacked-ceramic-lamp' },
      { name: 'Mushroom Table Lamp Olive', description: 'Olive glaze, linen shade', price: 265, to: '/products/mushroom-table-lamp-olive' },
      { name: 'Ceramic Objects Collection', description: 'Sculptural vessels made in small batches', price: 185, to: '/products/ceramic-objects-collection' },
    ],
  },
  {
    title: 'Monographs',
    items: [
      { name: 'Mendo Dornellas: Darkroom', description: 'Cloth-bound, published by OVER IT Publishing', price: 75, tag: 'On View', to: '/products/mendo-dornellas-darkroom-book' },
      { name: 'Mendo Dornellas: Red Edition', price: 85, to: '/products/mendo-dornellas-red-edition-book' },
      { name: 'OVER IT: Tokyo After Hours', price: 65, to: '/products/tokyo-after-hours-book' },
      { name: 'New York: The Art of Making It', price: 70, to: '/products/new-york-art-of-making-it-book' },
      { name: 'Tokyo: Burgundy Circle Monograph', price: 60, to: '/products/tokyo-burgundy-circle-monograph' },
      { name: 'Behind The Lens', price: 65, to: '/products/behind-the-lens-book' },
    ],
  },
  {
    title: 'Talks',
    items: [
      { name: 'In Conversation: The Night Photographers', description: 'Lisbon · Thursday 15 Jan 2027, 19:00 · RSVP via our list' },
      { name: 'Studio Visit: The Ceramicist', description: 'Porto · Saturday 24 Jan 2027, 11:00 · RSVP via our list' },
      { name: 'Monograph Signing: Mendo Dornellas', description: 'Lisbon · Saturday 7 Feb 2027, 17:00', tag: 'New' },
    ],
  },
]

export interface GalleryFeature {
  eyebrow: string
  title: string
  body: string
  image: string
  imageAlt: string
  cta?: { label: string; to: string }
}

export const galleryFeatures: GalleryFeature[] = [
  {
    eyebrow: 'The Collection',
    title: 'Objects & Monographs, Curated In-House',
    body: 'Every lamp, vessel and book shown in the gallery is made or published by OVER IT. Pieces from each exhibition are available to take home, in store and online.',
    image: assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'),
    imageAlt: 'Sculptural OVER IT ceramic objects in an interior',
    cta: { label: 'Shop Objects & Books', to: '/collections/home-objects' },
  },
  {
    eyebrow: 'Events',
    title: 'After Hours',
    body: 'Artist talks, monograph launches and late viewings in the gallery rooms. Places are released to members of our list first.',
    image: assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg'),
    imageAlt: 'Burgundy stacked ceramic lamp lighting a room in the evening',
    cta: { label: 'Join the List', to: '/pages/contact' },
  },
]

export const galleryWall: { src: string; alt: string }[] = [
  { src: assetUrl('/images/nowness/oi-ceramic-lamp-sideboard.jpg'), alt: 'Ceramic lamp on a sideboard' },
  { src: assetUrl('/images/nowness/oi-sculptural-lamp-bookshelf.jpg'), alt: 'Sculptural lamp beside a bookshelf' },
  { src: assetUrl('/images/nowness/oi-collectible-photo-book.jpg'), alt: 'Collectible OVER IT photo book' },
  { src: assetUrl('/images/nowness/oi-editorial-photo-book-leather.jpg'), alt: 'Editorial photo book on a leather surface' },
  { src: assetUrl('/images/nowness/oi-hardcover-book-burgundy.jpg'), alt: 'Burgundy hardcover monograph' },
  { src: assetUrl('/images/nowness/oi-mushroom-lamp-olive-ceramic.jpg'), alt: 'Olive ceramic mushroom lamp' },
]
