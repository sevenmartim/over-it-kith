// Ready-made hero content for OVER IT. All images are existing files under /public/images.
import { campaigns, type Campaign } from '../../config/brand'
import type { EditorialHeroProps } from './EditorialHero'
import type { SplitHeroPanel } from './SplitHero'

/** Map a brand.ts Campaign into EditorialHero props (align: 'center' → centered variant). */
export function campaignToHero(c: Campaign): EditorialHeroProps {
  return {
    image: c.image,
    mobileImage: c.mobileImage,
    title: c.title,
    eyebrow: c.eyebrow,
    description: c.description,
    href: c.ctas[0]?.to,
    ctas: c.ctas.map((x) => ({ label: x.label, to: x.to })),
    variant: c.align === 'center' ? 'centered' : 'bottom-left',
  }
}

const bySlug = (slug: string) => campaigns.find((c) => c.slug === slug)

export const heroPresets = {
  winter: {
    ...campaignToHero(bySlug('winter-2026') ?? campaigns[0]),
    variant: 'bottom-left',
    height: 'screen',
    titleSize: 'xl',
    headingLevel: 'h1',
    priority: true,
    caption: 'Winter 2026 — Chapter I',
  },
  atelierCentered: {
    ...campaignToHero(bySlug('atelier-essentials') ?? campaigns[1]),
    variant: 'centered',
    uppercaseTitle: true,
    height: 'tall',
    titleSize: 'lg',
  },
  technicalBottomCenter: {
    ...campaignToHero(bySlug('technical-outerwear') ?? campaigns[2]),
    variant: 'bottom-center',
    mobileVariant: 'bottom-center',
    height: 'tall',
    titleSize: 'lg',
    scrim: 'strong',
  },
  womensMiddleLeft: {
    ...campaignToHero(bySlug('womens-winter-2026') ?? campaigns[3]),
    variant: 'middle-left',
    height: 'medium',
    titleSize: 'md',
  },
} satisfies Record<string, EditorialHeroProps>

export const splitPresets: Record<'mensWomens' | 'lookbookNew', [SplitHeroPanel, SplitHeroPanel]> = {
  mensWomens: [
    {
      image: '/images/editorial/ed-01.jpg',
      title: 'Mens Winter 2026',
      eyebrow: 'Shop Mens',
      description: 'Heavyweight fleece, leather and technical layers.',
      href: '/collections/mens',
      ctas: [{ label: 'Shop Mens', to: '/collections/mens' }],
    },
    {
      image: '/images/editorial/ed-02.jpg',
      title: 'Womens Winter 2026',
      eyebrow: 'Shop Womens',
      description: 'Tailored wool coats and refined layers in powder, camel and ink.',
      href: '/collections/womens',
      ctas: [{ label: 'Shop Womens', to: '/collections/womens' }],
    },
  ],
  lookbookNew: [
    {
      image: '/images/editorial/ed-03.jpg',
      title: 'The Lookbook',
      eyebrow: 'Editorial',
      href: '/collections/lookbook',
      variant: 'centered',
      ctas: [{ label: 'View Lookbook', to: '/collections/lookbook', style: 'underline' }],
    },
    {
      image: '/images/editorial/ed-04.jpg',
      title: 'New Arrivals',
      eyebrow: 'Updated Weekly',
      href: '/collections/new',
      variant: 'centered',
      ctas: [{ label: 'Shop New', to: '/collections/new', style: 'underline' }],
    },
  ],
}
