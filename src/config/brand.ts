import { assetUrl } from '../utils/assetUrl'
// Central brand configuration — edit this file to re-skin the storefront.

export type Currency = 'EUR' | 'USD' | 'GBP'

export interface NavLink {
  label: string
  to: string
}

export interface MegaColumn {
  title: string
  links: NavLink[]
}

export interface NavItem {
  label: string
  to: string
  columns: MegaColumn[]
  promo?: { image: string; title: string; cta: string; to: string }
}

export interface Campaign {
  slug: string
  eyebrow: string
  title: string
  description: string
  image: string
  mobileImage: string
  ctas: NavLink[]
  align?: 'left' | 'center'
}

export const brand = {
  name: 'OVER IT',
  legalName: 'OVER IT Studio, Lda.',
  tagline: 'Contemporary streetwear, built to outlast the moment.',
  year: 2026,
  logoText: 'OVER IT',

  announcement: [
    'Complimentary shipping on orders over €150',
    'OVER IT Winter 2026 — Chapter Two now available',
    'Free returns within 30 days',
  ],

  currency: {
    default: 'EUR' as Currency,
    // <currency> = EUR * rate (kept in sync with src/features/footer/currency.ts)
    rates: { EUR: 1, USD: 1.08, GBP: 0.85 } as Record<Currency, number>,
    symbols: { EUR: '€', USD: '$', GBP: '£' } as Record<Currency, string>,
    locales: { EUR: 'en-IE', USD: 'en-US', GBP: 'en-GB' } as Record<Currency, string>,
  },

  freeShippingThreshold: 150, // in EUR base
  shippingRates: [
    { id: 'standard', label: 'Standard', eta: '3–5 business days', price: 8 },
    { id: 'express', label: 'Express', eta: '1–2 business days', price: 18 },
  ],

  sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],

  popularSearches: ['Hoodie', 'Box Logo Tee', 'Cardigan', 'Denim', 'Leather Jacket', 'Cap', 'Books'],
}

export const campaigns: Campaign[] = [
  {
    slug: 'winter-2026',
    eyebrow: 'Collection',
    title: 'OVER IT Winter 2026',
    description:
      'A study in weight and texture. Heavy leathers, brushed fleece and cold-weather staples cut for the city after dark.',
    image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
    mobileImage: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
    ctas: [
      { label: 'Shop Now', to: '/collections/winter-2026' },
      { label: 'Explore Lookbook', to: '/lookbook' },
    ],
  },
  {
    slug: 'atelier-essentials',
    eyebrow: 'Atelier',
    title: 'OVER IT Atelier Essentials',
    description:
      'Undyed knits, garment-washed fleece and heavyweight cotton. The quiet foundation of every wardrobe.',
    image: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'),
    mobileImage: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'),
    ctas: [{ label: 'Shop Essentials', to: '/collections/atelier-essentials' }],
  },
  {
    slug: 'technical-outerwear',
    eyebrow: 'Performance',
    title: 'OVER IT Technical Outerwear',
    description:
      'Washed leather and cold-weather layers, built to be worn in and handed down.',
    image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
    mobileImage: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
    ctas: [{ label: 'Shop Outerwear', to: '/collections/technical-outerwear' }],
  },
  {
    slug: 'womens-winter-2026',
    eyebrow: 'Womens',
    title: 'OVER IT Womens Winter 2026',
    description:
      'Soft eye knits, washed fleece and oversized layers in a palette of ecru, black and burgundy.',
    image: assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg'),
    mobileImage: assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg'),
    ctas: [
      { label: 'Shop Womens', to: '/collections/womens-winter-2026' },
      { label: 'Explore', to: '/collections/womens' },
    ],
  },
]

export const navigation: NavItem[] = [
  {
    label: 'New',
    to: '/collections/new',
    columns: [
      {
        title: 'Latest',
        links: [
          { label: 'New Arrivals', to: '/collections/new' },
          { label: "I'm Over It — Core", to: '/collections/over-it-core' },
          { label: 'Home, Objects & Books', to: '/collections/home-objects' },
          { label: 'Winter 2026', to: '/collections/winter-2026' },
          { label: 'Atelier Essentials', to: '/collections/atelier-essentials' },
          { label: 'Technical Outerwear', to: '/collections/technical-outerwear' },
          { label: 'Release Calendar', to: '/releases' },
        ],
      },
      {
        title: 'Featured',
        links: [
          { label: 'Best Sellers', to: '/collections/best-sellers' },
          { label: 'Womens Winter 2026', to: '/collections/womens-winter-2026' },
          { label: 'Lookbook', to: '/lookbook' },
          { label: 'The Catalog', to: '/catalog' },
          { label: 'Sale', to: '/collections/sale' },
          { label: 'Shop All', to: '/collections/all' },
        ],
      },
    ],
    promo: {
      image: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'),
      title: 'Winter 2026',
      cta: 'Shop Now',
      to: '/collections/winter-2026',
    },
  },
  {
    label: 'Mens',
    to: '/collections/mens',
    columns: [
      {
        title: 'Clothing',
        links: [
          { label: 'All Mens', to: '/collections/mens' },
          { label: 'Outerwear', to: '/collections/outerwear' },
          { label: 'Hoodies & Sweatshirts', to: '/collections/hoodies' },
          { label: 'T-Shirts', to: '/collections/tees' },
          { label: 'Shirts', to: '/collections/shirts' },
          { label: 'Knitwear', to: '/collections/knitwear' },
          { label: 'Pants & Denim', to: '/collections/pants' },
        ],
      },
      {
        title: 'Footwear & More',
        links: [
          { label: 'Sneakers', to: '/collections/sneakers' },
          { label: 'Accessories', to: '/collections/accessories' },
          { label: 'Headwear', to: '/collections/headwear' },
          { label: 'Bags', to: '/collections/bags' },
        ],
      },
      {
        title: 'Collections',
        links: [
          { label: "I'm Over It — Core", to: '/collections/over-it-core' },
          { label: 'Winter 2026', to: '/collections/winter-2026' },
          { label: 'Atelier Essentials', to: '/collections/atelier-essentials' },
          { label: 'Technical Outerwear', to: '/collections/technical-outerwear' },
        ],
      },
    ],
    promo: {
      image: assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg'),
      title: 'Technical Outerwear',
      cta: 'Shop Now',
      to: '/collections/technical-outerwear',
    },
  },
  {
    label: 'Womens',
    to: '/collections/womens',
    columns: [
      {
        title: 'Clothing',
        links: [
          { label: 'All Womens', to: '/collections/womens' },
          { label: 'Coats & Jackets', to: '/collections/outerwear' },
          { label: 'Sweatshirts', to: '/collections/hoodies' },
          { label: 'Tops & Tees', to: '/collections/tees' },
          { label: 'Knitwear', to: '/collections/knitwear' },
          { label: 'Pants & Denim', to: '/collections/pants' },
          { label: 'Dresses', to: '/collections/dresses' },
        ],
      },
      {
        title: 'Shoes & Bags',
        links: [
          { label: 'Footwear', to: '/collections/sneakers' },
          { label: 'Bags', to: '/collections/bags' },
          { label: 'Accessories', to: '/collections/accessories' },
        ],
      },
      {
        title: 'Collections',
        links: [
          { label: 'Womens Winter 2026', to: '/collections/womens-winter-2026' },
          { label: 'Atelier Essentials', to: '/collections/atelier-essentials' },
        ],
      },
    ],
    promo: {
      image: assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg'),
      title: 'Womens Winter 2026',
      cta: 'Discover',
      to: '/collections/womens-winter-2026',
    },
  },
  {
    label: 'Kids',
    to: '/collections/kids',
    columns: [
      {
        title: 'Kids',
        links: [
          { label: 'All Kids', to: '/collections/kids' },
          { label: 'Tees', to: '/collections/kids' },
          { label: 'Knitwear', to: '/collections/kids' },
        ],
      },
    ],
  },
  {
    label: 'Lookbook',
    to: '/lookbook',
    columns: [
      {
        title: 'Editorial',
        links: [
          { label: 'Winter 2026 Lookbook', to: '/lookbook' },
          { label: 'Journal', to: '/journal' },
          { label: 'Release Calendar', to: '/releases' },
          { label: 'Womens Winter 2026', to: '/collections/womens-winter-2026' },
        ],
      },
      {
        title: 'Visit',
        links: [
          { label: 'Stores', to: '/stores' },
          { label: 'OVER IT Gallery', to: '/hospitality' },
          { label: 'About OVER IT', to: '/pages/about' },
        ],
      },
    ],
    promo: {
      image: assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg'),
      title: 'The Lookbook',
      cta: 'View',
      to: '/lookbook',
    },
  },
  {
    label: 'Discover',
    to: '/journal',
    columns: [
      {
        title: 'Discover',
        links: [
          { label: 'Journal', to: '/journal' },
          { label: 'Release Calendar', to: '/releases' },
          { label: 'Stores', to: '/stores' },
          { label: 'OVER IT Gallery', to: '/hospitality' },
          { label: 'About OVER IT', to: '/pages/about' },
        ],
      },
    ],
    promo: {
      image: assetUrl('/images/overit-brand/book-open-coffee-table.jpg'),
      title: 'The Journal',
      cta: 'Read',
      to: '/journal',
    },
  },
  // OVER IT Watch editorial video platform (/watch). No columns/promo → no mega-menu panel, plain link on mobile.
  { label: 'Watch', to: '/watch', columns: [] },
  // Owner request: Investors in the top menu (also kept in the footer). Plain link, no mega-menu.
  { label: 'Investors', to: '/investors', columns: [] },
]

export const footer = {
  newsletter: {
    title: 'Join Our List',
    copy: 'Be first to know about new releases, collaborations and store events.',
    success: 'Thank you — you are on the list.',
  },
  columns: [
    {
      title: 'Site',
      links: [
        { label: 'Shop All', to: '/collections/all' },
        { label: 'New Arrivals', to: '/collections/new' },
        { label: 'Lookbook', to: '/lookbook' },
        { label: 'Journal', to: '/journal' },
        { label: 'Stores', to: '/stores' },
        { label: 'About', to: '/pages/about' },
        { label: 'Careers', to: '/pages/careers' },
        { label: 'Contact', to: '/pages/contact' },
      ],
    },
    {
      title: 'Policies',
      links: [
        { label: 'Shipping & Returns', to: '/pages/shipping-returns' },
        { label: 'FAQ', to: '/pages/faq' },
        { label: 'Privacy Policy', to: '/pages/privacy' },
        { label: 'Terms of Service', to: '/pages/terms' },
        { label: 'Accessibility', to: '/pages/accessibility' },
      ],
    },
  ] as { title: string; links: NavLink[] }[],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'X', href: 'https://x.com/' },
  ],
  stores: [
    { city: 'Lisbon', address: 'Rua Garrett 74, Chiado', hours: 'Mon–Sun 10:00–20:00' },
    { city: 'Porto', address: 'Rua das Flores 112', hours: 'Mon–Sat 10:00–19:30' },
  ],
}
