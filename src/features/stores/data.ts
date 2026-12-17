// Flagship store + hospitality data for OVER IT (Session 13).
// All image paths point at files in public/images/stores/ (see scripts/session-13-fetch-store-images.sh).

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
  /** Slug of the café in `cafes` when this flagship has hospitality. */
  cafe?: string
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
      'The ground floor carries the full mens and womens collections; the first floor houses the archive room and in-house alterations atelier. Café OVER IT sits in the old courtyard at the back.',
    ],
    services: ['Café OVER IT', 'Alterations Atelier', 'Archive Room', 'Personal Styling', 'Reserve Online, Pick Up In Store', 'Tax-Free Shopping'],
    image: '/images/stores/lisbon.jpg',
    interior: '/images/stores/interior-1.jpg',
    gallery: ['/images/stores/lisbon-2.jpg', '/images/stores/interior-2.jpg', '/images/stores/lisbon-3.jpg'],
    cafe: 'cafe-lisbon',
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
      'The upper floor hosts our seasonal maker residencies, with visiting Portuguese mills and workshops demonstrating their craft.',
    ],
    services: ['Café OVER IT', 'Maker Residencies', 'Knitwear Repair', 'Reserve Online, Pick Up In Store', 'Tax-Free Shopping'],
    image: '/images/stores/porto.jpg',
    interior: '/images/stores/interior-3.jpg',
    gallery: ['/images/stores/porto-2.jpg', '/images/stores/interior-5.jpg', '/images/stores/cafe-front.jpg'],
    cafe: 'cafe-porto',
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
      'The courtyard hosts Café OVER IT Paris and, in summer, a rotating programme of book launches and listening sessions.',
    ],
    services: ['Café OVER IT', 'Personal Styling', 'Monogramming', 'Reserve Online, Pick Up In Store', 'Détaxe'],
    image: '/images/stores/paris.jpg',
    interior: '/images/stores/interior-2.jpg',
    gallery: ['/images/stores/paris-2.jpg', '/images/stores/interior-4.jpg', '/images/stores/cafe-window.jpg'],
    cafe: 'cafe-paris',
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
    image: '/images/stores/london.jpg',
    interior: '/images/stores/interior-4.jpg',
    gallery: ['/images/stores/london-2.jpg', '/images/stores/interior-1.jpg', '/images/stores/interior-3.jpg'],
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
      'Café OVER IT New York anchors the rear of the space with a walk-up espresso bar, and the store hosts monthly releases and community events.',
    ],
    services: ['Café OVER IT', 'Release Raffles', 'Personal Styling', 'Alterations', 'Reserve Online, Pick Up In Store'],
    image: '/images/stores/new-york.jpg',
    interior: '/images/stores/interior-5.jpg',
    gallery: ['/images/stores/new-york-2.jpg', '/images/stores/interior-2.jpg', '/images/stores/cafe-bar.jpg'],
    cafe: 'cafe-new-york',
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
      'Tokyo carries exclusive collaborations with Japanese denim and knit makers, alongside Café OVER IT’s first kissaten-style counter.',
    ],
    services: ['Café OVER IT', 'Japan Exclusives', 'Denim Hemming', 'Tax-Free Shopping'],
    image: '/images/stores/tokyo.jpg',
    interior: '/images/stores/interior-3.jpg',
    gallery: ['/images/stores/tokyo-2.jpg', '/images/stores/tokyo-3.jpg', '/images/stores/interior-1.jpg'],
    cafe: 'cafe-tokyo',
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
 * Hospitality
 * --------------------------------------------------------------------------*/

export interface Cafe {
  slug: string
  name: string
  storeSlug: string
  city: string
  blurb: string
  seats: number
  hours: WeeklyHours
  image: string
  /** Signature item only available at this location. */
  signature: { name: string; description: string; price: number }
}

export const cafes: Cafe[] = [
  {
    slug: 'cafe-lisbon',
    name: 'Café OVER IT Lisbon',
    storeSlug: 'lisbon',
    city: 'Lisbon',
    blurb: 'In the courtyard of the old pharmacy, under a lemon tree. Breakfast from 8:30.',
    seats: 40,
    hours: [h('09:30', '19:00'), h('08:30', '20:00'), h('08:30', '20:00'), h('08:30', '20:00'), h('08:30', '21:00'), h('08:30', '21:00'), h('09:00', '21:00')],
    image: '/images/stores/cafe-garden.jpg',
    signature: { name: 'Pastel de Nata Affogato', description: 'Warm custard tart, espresso, salted caramel gelato.', price: 6.5 },
  },
  {
    slug: 'cafe-porto',
    name: 'Café OVER IT Porto',
    storeSlug: 'porto',
    city: 'Porto',
    blurb: 'A standing espresso bar on Rua das Flores, roasting in small batches every Thursday.',
    seats: 18,
    hours: [null, h('09:00', '19:30'), h('09:00', '19:30'), h('09:00', '19:30'), h('09:00', '19:30'), h('09:00', '19:30'), h('09:30', '19:30')],
    image: '/images/stores/cafe-front.jpg',
    signature: { name: 'Port Tonic Cold Brew', description: '18-hour cold brew, white port, tonic, orange peel.', price: 7 },
  },
  {
    slug: 'cafe-paris',
    name: 'Café OVER IT Paris',
    storeSlug: 'paris',
    city: 'Paris',
    blurb: 'A courtyard café in the Marais with a short all-day menu and natural wine after five.',
    seats: 32,
    hours: [h('11:00', '19:00'), h('09:00', '20:00'), h('09:00', '20:00'), h('09:00', '20:00'), h('09:00', '22:00'), h('09:00', '22:00'), h('09:30', '22:00')],
    image: '/images/stores/cafe-window.jpg',
    signature: { name: 'Brown Butter Financier', description: 'Baked to order, served with crème fraîche.', price: 5 },
  },
  {
    slug: 'cafe-new-york',
    name: 'Café OVER IT New York',
    storeSlug: 'new-york',
    city: 'New York',
    blurb: 'A walk-up espresso bar at the back of the Mercer Street loft. Open early for the neighbourhood.',
    seats: 24,
    hours: [h('09:00', '19:00'), h('07:30', '20:00'), h('07:30', '20:00'), h('07:30', '20:00'), h('07:30', '20:00'), h('07:30', '21:00'), h('08:30', '21:00')],
    image: '/images/stores/cafe-bar.jpg',
    signature: { name: 'Black Sesame Soft Serve', description: 'Toasted black sesame, sea salt, olive oil.', price: 7.5 },
  },
  {
    slug: 'cafe-tokyo',
    name: 'Café OVER IT Tokyo',
    storeSlug: 'tokyo',
    city: 'Tokyo',
    blurb: 'A kissaten-style counter overlooking the maple courtyard. Hand-poured coffee only.',
    seats: 14,
    hours: everyDay('10:00', '20:00'),
    image: '/images/stores/cafe-pourover.jpg',
    signature: { name: 'Hojicha Cortado', description: 'Roasted green tea, single espresso, steamed oat milk.', price: 6 },
  },
]

export interface MenuItem {
  name: string
  description?: string
  price: number // EUR base, formatted via StoreContext
  tag?: string
}

export interface MenuSection {
  title: string
  items: MenuItem[]
}

export const menu: MenuSection[] = [
  {
    title: 'Coffee',
    items: [
      { name: 'Espresso', description: 'House blend — Brazil & Ethiopia', price: 2.5 },
      { name: 'Cortado', price: 3.2 },
      { name: 'Flat White', price: 3.8 },
      { name: 'Filter of the Week', description: 'Rotating single origin, hand-poured', price: 4.5, tag: 'Seasonal' },
      { name: 'Cold Brew', description: 'Steeped 18 hours', price: 4.5 },
    ],
  },
  {
    title: 'Not Coffee',
    items: [
      { name: 'Ceremonial Matcha', price: 4.8 },
      { name: 'Hojicha Latte', price: 4.5 },
      { name: 'Hot Chocolate', description: '70% single-origin, oat or whole milk', price: 4.5 },
      { name: 'Fresh Orange Juice', price: 4 },
    ],
  },
  {
    title: 'Bakery',
    items: [
      { name: 'Pastel de Nata', price: 1.8, tag: 'Signature' },
      { name: 'Cardamom Bun', price: 3.5 },
      { name: 'Olive Oil Cake', description: 'Lemon, Alentejo olive oil', price: 4.5 },
      { name: 'Sourdough Toast', description: 'Cultured butter, sea salt, seasonal jam', price: 5.5 },
    ],
  },
  {
    title: 'Treats',
    items: [
      { name: 'OVER IT Soft Serve', description: 'Milk, vanilla bean — add a topping', price: 5 },
      { name: 'Affogato', price: 5.5 },
      { name: 'Cereal Sundae', description: 'Toasted cornflake milk, honeycomb, cream', price: 7, tag: 'New' },
    ],
  },
]

export interface HospitalityFeature {
  eyebrow: string
  title: string
  body: string
  image: string
  cta?: { label: string; to: string }
}

export const hospitalityFeatures: HospitalityFeature[] = [
  {
    eyebrow: 'The Roastery',
    title: 'Roasted in Porto, Every Thursday',
    body: 'All five cafés pour coffee roasted in small batches above our Porto store. We buy directly from three farms in Minas Gerais and Sidama and publish what we pay.',
    image: '/images/stores/cafe-tools.jpg',
  },
  {
    eyebrow: 'Events',
    title: 'After Hours',
    body: 'Listening sessions, book launches and supper clubs in our store courtyards. Seats are released to members of our list first.',
    image: '/images/stores/restaurant.jpg',
    cta: { label: 'Join the List', to: '/pages/contact' },
  },
]

export const hospitalityGallery: { src: string; alt: string }[] = [
  { src: '/images/stores/cafe-latte.jpg', alt: 'Latte art in ceramic cups' },
  { src: '/images/stores/cafe-interior.jpg', alt: 'Café interior with long wooden tables' },
  { src: '/images/stores/cafe-espresso.jpg', alt: 'Iced espresso in a glass on a white table' },
  { src: '/images/stores/cafe-cheers.jpg', alt: 'Two flat whites toasted across a table' },
  { src: '/images/stores/cafe-hall.jpg', alt: 'Daylight café hall with industrial windows' },
  { src: '/images/stores/cafe-beans.jpg', alt: 'Freshly ground coffee in a portafilter' },
]
