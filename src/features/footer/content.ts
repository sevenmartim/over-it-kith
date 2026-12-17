import { brand } from '../../config/brand'
import type { FaqGroup } from './FaqAccordion'
import { assetUrl } from '../../utils/assetUrl'

/** Content block types rendered by InfoPage. Money values are EUR base amounts, formatted in the active currency. */
export type InfoBlock =
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'rates'; rows: { label: string; eta: string; eur: number | null; freeOverEur?: number }[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'faq'; groups: FaqGroup[] }

export interface InfoSection {
  id: string
  heading?: string
  blocks: InfoBlock[]
}

export interface InfoContent {
  slug: InfoSlug
  title: string
  eyebrow: string
  intro?: string
  updated?: string
  hero?: { src: string; mobileSrc?: string; alt: string }
  sections: InfoSection[]
}

export type InfoSlug = 'faq' | 'shipping-returns' | 'privacy' | 'terms' | 'about'

export const INFO_SLUGS: InfoSlug[] = ['about', 'faq', 'shipping-returns', 'privacy', 'terms']

/** Legacy / short slugs that resolve to a primary page. */
export const INFO_ALIASES: Record<string, InfoSlug> = {
  shipping: 'shipping-returns',
  returns: 'shipping-returns',
  'shipping-and-returns': 'shipping-returns',
  'privacy-policy': 'privacy',
  'terms-of-service': 'terms',
  'about-us': 'about',
}

export const INFO_NAV: { slug: InfoSlug; label: string }[] = [
  { slug: 'about', label: `About ${brand.name}` },
  { slug: 'faq', label: 'FAQ' },
  { slug: 'shipping-returns', label: 'Shipping & Returns' },
  { slug: 'privacy', label: 'Privacy Policy' },
  { slug: 'terms', label: 'Terms of Service' },
]

const care = 'care@overit.example'
const [standard, express] = brand.shippingRates

export const faqGroups: FaqGroup[] = [
  {
    title: 'Orders',
    items: [
      { q: 'Can I change or cancel my order?', a: ['Orders are processed quickly. Contact Customer Care within one hour of placing your order and we will do our best to amend or cancel it. Once an order has shipped it can no longer be changed.'] },
      { q: 'Which payment methods do you accept?', a: ['We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, PayPal and MB WAY. All payments are processed securely; we never store full card details.'] },
      { q: 'Which currencies can I shop in?', a: ['You can browse in Euro (€), US Dollar ($) or British Pound (£) using the Region / Currency selector at the bottom of every page. Prices are converted from our Euro base price; orders are charged in the currency displayed at checkout.'] },
      { q: 'Do you restock sold-out items?', a: ['Core essentials are restocked seasonally. Limited releases and collaborations are produced once and are not restocked.'] },
    ],
  },
  {
    title: 'Shipping & Delivery',
    items: [
      { q: 'Where do you ship?', a: ['We ship worldwide from our warehouse in Porto, Portugal. Orders placed before 13:00 WET on business days ship the same day.'] },
      { q: 'How much does shipping cost?', a: [`Standard shipping is complimentary on orders over €${brand.freeShippingThreshold}. Full rates are listed on our Shipping & Returns page.`] },
      { q: 'Will I pay duties and taxes?', a: ['Orders within the EU are duty-free. For the United Kingdom and United States, duties and taxes are calculated and prepaid at checkout so there are no surprise charges on delivery.'] },
      { q: 'How do I track my order?', a: ['As soon as your order ships you will receive an email with a tracking link. You can also view order status from your account.'] },
    ],
  },
  {
    title: 'Returns & Exchanges',
    items: [
      { q: 'What is your return policy?', a: ['Unworn, unwashed items with original tags attached may be returned within 30 days of delivery for a full refund to the original payment method.'] },
      { q: 'How do I exchange for a different size?', a: ['Exchanges for a different size of the same item are free of charge. Start an exchange from your account or contact Customer Care.'] },
      { q: 'When will I receive my refund?', a: ['Refunds are issued within 5 business days of your return arriving at our warehouse. Your bank may take a further 3–5 days to process it.'] },
    ],
  },
  {
    title: 'Product & Care',
    items: [
      { q: 'How do your sizes fit?', a: [`Most ${brand.name} tops have a relaxed, boxy fit. If you are between sizes we recommend sizing down. See the Size Guide for full measurements.`] },
      { q: 'How should I care for my garments?', a: ['Wash fleece and jersey inside out at 30°C and dry flat. Knitwear should be hand washed or dry cleaned. Leather pieces should be professionally cleaned only.'] },
      { q: 'Where are your products made?', a: ['The majority of our collection is produced with family-owned factories in northern Portugal. Country of origin is listed on every product page.'] },
    ],
  },
]

export const infoContent: Record<InfoSlug, InfoContent> = {
  about: {
    slug: 'about',
    eyebrow: 'Our Story',
    title: `About ${brand.name}`,
    intro: brand.tagline,
    hero: { src: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'), mobileSrc: assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg'), alt: `The ${brand.name} crew on a studio sofa in Winter 2026 tees and denim` },
    sections: [
      {
        id: 'story',
        heading: 'The Story',
        blocks: [
          { type: 'p', text: `${brand.name} was founded in Lisbon in 2019 by a small team of designers who were tired of disposable fashion. We make contemporary streetwear in limited runs, produced with family-owned factories across northern Portugal.` },
          { type: 'p', text: 'Every piece is designed to be worn hard and kept for years: heavyweight fabrics, reinforced seams and timeless silhouettes that outlast the moment.' },
        ],
      },
      {
        id: 'craft',
        heading: 'Craft',
        blocks: [
          { type: 'image', src: assetUrl('/images/overit-brand/denim-jeans-eye-patch-detail.jpg'), alt: `Close-up of the embroidered ${brand.name} eye patch on selvedge denim`, caption: 'Eye Patch Selvedge Jean — finished by hand in northern Portugal.' },
          { type: 'p', text: 'Our fleece is knitted and garment-dyed in Barcelos. Our leathers are tanned in Alcanena. Our knitwear is hand-finished in Guimarães. We visit every partner each season and publish the full list of our suppliers.' },
        ],
      },
      {
        id: 'principles',
        heading: 'Principles',
        blocks: [
          { type: 'list', items: ['Small runs over overproduction.', 'Fabric weight and construction over trend.', 'Repairs offered for the life of the garment.', 'Fair pay audited across our supply chain.'] },
        ],
      },
      {
        id: 'stores',
        heading: 'Visit Us',
        blocks: [
          { type: 'p', text: 'Find us in Lisbon at Rua Garrett 74, Chiado (Mon–Sun 10:00–20:00) and in Porto at Rua das Flores 112 (Mon–Sat 10:00–19:30).' },
        ],
      },
    ],
  },
  faq: {
    slug: 'faq',
    eyebrow: 'Help',
    title: 'Frequently Asked Questions',
    intro: `Can't find what you're looking for? Contact Customer Care at ${care}, Monday – Friday, 09:00 – 18:00 WET.`,
    sections: [{ id: 'questions', blocks: [{ type: 'faq', groups: faqGroups }] }],
  },
  'shipping-returns': {
    slug: 'shipping-returns',
    eyebrow: 'Help',
    title: 'Shipping & Returns',
    intro: 'We ship worldwide from our warehouse in Porto. Orders placed before 13:00 WET on business days ship the same day.',
    updated: 'December 2026',
    sections: [
      {
        id: 'rates',
        heading: 'Shipping Rates',
        blocks: [
          {
            type: 'rates',
            rows: [
              { label: `${standard.label}`, eta: standard.eta, eur: standard.price, freeOverEur: brand.freeShippingThreshold },
              { label: `${express.label}`, eta: express.eta, eur: express.price },
              { label: 'International', eta: '5–10 business days', eur: 25 },
              { label: 'Store Pickup — Lisbon / Porto', eta: 'Next business day', eur: null },
            ],
          },
          { type: 'p', text: 'Prices are shown in your selected currency. Delivery times are estimates from the date of dispatch.' },
        ],
      },
      {
        id: 'duties',
        heading: 'Duties & Taxes',
        blocks: [
          { type: 'p', text: 'All prices include VAT for EU destinations. For the United Kingdom and United States, duties and taxes are calculated and prepaid at checkout. Other destinations may be subject to import charges, which are the responsibility of the recipient.' },
        ],
      },
      {
        id: 'returns',
        heading: 'Returns',
        blocks: [
          { type: 'p', text: 'Unworn, unwashed items with original tags may be returned within 30 days of delivery for a full refund to the original payment method.' },
          { type: 'list', items: ['Start your return from your account or the link in your shipping confirmation.', 'Print the prepaid label and drop your parcel at any carrier point.', 'Refunds are issued within 5 business days of arrival at our warehouse.', 'Final sale items are marked at checkout and cannot be returned.'] },
        ],
      },
      {
        id: 'exchanges',
        heading: 'Exchanges',
        blocks: [
          { type: 'p', text: 'Exchanges for a different size of the same item are free of charge. If your size is unavailable we will issue a full refund instead.' },
        ],
      },
    ],
  },
  privacy: {
    slug: 'privacy',
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    updated: 'December 2026',
    intro: `${brand.legalName} ("${brand.name}", "we") respects your privacy. This policy explains what personal data we collect, why, and the rights you have under the GDPR.`,
    sections: [
      { id: 'collect', heading: 'Data We Collect', blocks: [{ type: 'list', items: ['Contact details: name, email, phone and delivery address.', 'Order details: products purchased, payment status (never full card numbers).', 'Usage data: pages viewed and device information, collected with your consent.', 'Marketing preferences, including newsletter subscriptions.'] }] },
      { id: 'use', heading: 'How We Use It', blocks: [{ type: 'p', text: 'We use your data to fulfil orders, provide customer service, prevent fraud and — only with your consent — send marketing communications. We never sell your personal data.' }] },
      { id: 'cookies', heading: 'Cookies & Local Storage', blocks: [{ type: 'p', text: 'We use strictly necessary storage to remember your bag, wishlist and currency preference. Analytics and marketing cookies are only set after you opt in.' }] },
      { id: 'rights', heading: 'Your Rights', blocks: [{ type: 'p', text: 'You may request access to, correction of, or deletion of your data, object to processing, or request portability at any time by contacting privacy@overit.example. You may also lodge a complaint with the Comissão Nacional de Proteção de Dados (CNPD).' }] },
      { id: 'retention', heading: 'Retention', blocks: [{ type: 'p', text: 'Order records are retained for the period required by Portuguese tax law. Marketing data is deleted when you unsubscribe.' }] },
    ],
  },
  terms: {
    slug: 'terms',
    eyebrow: 'Legal',
    title: 'Terms of Service',
    updated: 'December 2026',
    intro: `These terms govern your use of this website and any purchase from ${brand.legalName}. By using the site you agree to them.`,
    sections: [
      { id: 'orders', heading: 'Orders & Pricing', blocks: [{ type: 'p', text: 'All prices include VAT where applicable. Prices in USD and GBP are converted from our EUR base price for convenience. We reserve the right to cancel orders in the event of pricing or stock errors, in which case you will be fully refunded.' }] },
      { id: 'limits', heading: 'Purchase Limits', blocks: [{ type: 'p', text: 'Limited releases may be restricted to one unit per customer. Orders placed by automated means may be cancelled.' }] },
      { id: 'ip', heading: 'Intellectual Property', blocks: [{ type: 'p', text: `All content on this site, including the ${brand.name} name, logo, imagery and text, is owned by ${brand.legalName} and may not be reproduced without permission.` }] },
      { id: 'law', heading: 'Governing Law', blocks: [{ type: 'p', text: 'These terms are governed by the laws of Portugal. Consumers retain the protection of mandatory laws in their country of residence.' }] },
      { id: 'demo', heading: 'Demonstration Notice', blocks: [{ type: 'p', text: 'This storefront is a demonstration; no real orders or payments are processed.' }] },
    ],
  },
}

export function resolveInfoSlug(slug: string): InfoSlug | null {
  if ((INFO_SLUGS as string[]).includes(slug)) return slug as InfoSlug
  return INFO_ALIASES[slug] ?? null
}
