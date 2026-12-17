import type { Gender, Product, ProductColor } from './products'
import { assetUrl } from '../utils/assetUrl'

/*
 * OVER IT ARCHIVE — "Peças antigas OVER IT": the original 2016 OVER IT Essentials line
 * (hoodies and crewnecks with the OVER IT wordmark printed on the chest).
 *
 * Deliberately low-key: no 'new' tag, no featured / best-seller flags, createdAt 2016 and
 * appended at the very END of `products` (src/data/products.ts), so they sit after every
 * current piece in the default ("featured" = array order) and "newest" collection sorts and
 * never surface on the homepage rails. Images: public/images/overit-brand/archive (pure #FFFFFF).
 *
 * Only `import type` from './products' (erased at compile time) — no runtime circular import.
 */

const IMG = assetUrl('/images/overit-brand/archive/')
const SIZES = ['XS', 'S', 'M', 'L', 'XL']
const FABRIC = '80% cotton, 20% polyester brushed fleece, 300gsm. Machine wash cold, inside out.'
const CREATED = '2016-04-21'
const TAGS = ['archive', 'essentials']

const HOODIE: Record<string, ProductColor> = {
  ashBlack: { name: 'Ash / Black', hex: '#B9B6AE' },
  heatherGreyWhite: { name: 'Heather Grey / White', hex: '#A7A9AC' },
  whiteBlack: { name: 'White / Black', hex: '#FFFFFF' },
  tealWhite: { name: 'Teal / White', hex: '#1F9AB0' },
  heatherGreyBlack: { name: 'Heather Grey / Black', hex: '#9FA1A4' },
  redWhite: { name: 'Red / White', hex: '#B3242B' },
  redBlack: { name: 'Red / Black', hex: '#A8222A' },
  whitePink: { name: 'White / Pink', hex: '#FAFAFA' },
  oliveWhite: { name: 'Olive / White', hex: '#5B5E3C' },
  heatherGreyPink: { name: 'Heather Grey / Pink', hex: '#A4A6A9' },
  blackWhite: { name: 'Black / White', hex: '#1F1F21' },
}

const CREW: Record<string, ProductColor> = {
  whitePink: { name: 'White / Pink', hex: '#FAFAFA' },
  heatherGreyBlack: { name: 'Heather Grey / Black', hex: '#9FA1A4' },
  navyWhite: { name: 'Navy / White', hex: '#22304A' },
  royalBlueWhite: { name: 'Royal Blue / White', hex: '#2B4FA3' },
  heatherGreyPink: { name: 'Heather Grey / Pink', hex: '#A4A6A9' },
  whiteBlack: { name: 'White / Black', hex: '#FFFFFF' },
  forestGreenWhite: { name: 'Forest Green / White', hex: '#2F4A35' },
  heatherGreyWhite: { name: 'Heather Grey / White', hex: '#A7A9AC' },
  charcoalPink: { name: 'Charcoal / Pink', hex: '#4A4B4F' },
  redWhite: { name: 'Red / White', hex: '#B3242B' },
  charcoalBlack: { name: 'Charcoal / Black', hex: '#46474B' },
  redBlack: { name: 'Red / Black', hex: '#A8222A' },
}

const HOODIE_COLORS = Object.values(HOODIE)
const CREW_COLORS = Object.values(CREW)

const HOODIE_DETAILS = ['Regular fit', 'OVER IT wordmark printed on chest', 'Lined hood with flat drawcords', 'Kangaroo pocket, ribbed cuffs and hem']
const CREW_DETAILS = ['Regular fit', 'OVER IT wordmark printed on chest', 'Ribbed collar, cuffs and hem']

const hoodie = (n: number, slug: string, color: ProductColor, files: string[], gender: Gender = 'unisex'): Product => ({
  id: `oa${String(n).padStart(3, '0')}`,
  slug: `over-it-essentials-hoodie-${slug}`,
  title: 'OVER IT Essentials Hoodie',
  price: 30,
  category: 'hoodies',
  gender,
  color,
  colors: HOODIE_COLORS,
  sizes: SIZES,
  images: files.map((f) => IMG + f),
  tags: TAGS,
  createdAt: CREATED,
  description: `Archive piece from the original 2016 OVER IT Essentials line: a brushed-fleece pullover hoodie in ${color.name.split(' / ')[0].toLowerCase()} with the OVER IT wordmark printed on the chest in ${color.name.split(' / ')[1].toLowerCase()}.`,
  details: HOODIE_DETAILS,
  fabric: FABRIC,
})

const crew = (n: number, slug: string, color: ProductColor, files: string[], gender: Gender = 'unisex'): Product => ({
  id: `oa${String(n).padStart(3, '0')}`,
  slug: `over-it-essentials-crewneck-${slug}`,
  title: 'OVER IT Essentials Crewneck',
  price: 30,
  category: 'hoodies',
  gender,
  color,
  colors: CREW_COLORS,
  sizes: SIZES,
  images: files.map((f) => IMG + f),
  tags: TAGS,
  createdAt: CREATED,
  description: `Archive piece from the original 2016 OVER IT Essentials line: a brushed-fleece crewneck sweatshirt in ${color.name.split(' / ')[0].toLowerCase()} with the OVER IT wordmark printed on the chest in ${color.name.split(' / ')[1].toLowerCase()}.`,
  details: CREW_DETAILS,
  fabric: FABRIC,
})

export const overitArchiveProducts: Product[] = [
  hoodie(1, 'ash-black', HOODIE.ashBlack, ['archive-01-hoodie-ash-black.jpg'], 'mens'),
  hoodie(2, 'heather-grey-white', HOODIE.heatherGreyWhite, ['archive-02-hoodie-grey-white-a.jpg', 'archive-03-hoodie-grey-white-b.jpg']),
  hoodie(3, 'white-black', HOODIE.whiteBlack, ['archive-04-hoodie-white-black.jpg'], 'womens'),
  hoodie(4, 'teal-white', HOODIE.tealWhite, ['archive-05-hoodie-teal-white-a.jpg', 'archive-13-hoodie-teal-white-b.jpg']),
  hoodie(5, 'heather-grey-black', HOODIE.heatherGreyBlack, ['archive-06-hoodie-grey-black.jpg'], 'mens'),
  hoodie(6, 'red-white', HOODIE.redWhite, ['archive-07-hoodie-red-white.jpg'], 'mens'),
  hoodie(7, 'red-black', HOODIE.redBlack, ['archive-08-hoodie-red-black-a.jpg', 'archive-09-hoodie-red-black-b.jpg']),
  hoodie(8, 'white-pink', HOODIE.whitePink, ['archive-10-hoodie-white-pink.jpg'], 'womens'),
  hoodie(9, 'olive-white', HOODIE.oliveWhite, ['archive-11-hoodie-olive-white-a.jpg', 'archive-14-hoodie-olive-white-b.jpg']),
  hoodie(10, 'heather-grey-pink', HOODIE.heatherGreyPink, ['archive-12-hoodie-grey-pink.jpg'], 'womens'),
  hoodie(11, 'black-white', HOODIE.blackWhite, ['archive-15-hoodie-black-white-a.jpg', 'archive-16-hoodie-black-white-b.jpg']),
  crew(12, 'white-pink', CREW.whitePink, ['archive-17-crew-white-pink.jpg'], 'womens'),
  crew(13, 'heather-grey-black', CREW.heatherGreyBlack, ['archive-18-crew-grey-black.jpg'], 'womens'),
  crew(14, 'navy-white', CREW.navyWhite, ['archive-19-crew-navy-white.jpg'], 'womens'),
  crew(15, 'royal-blue-white', CREW.royalBlueWhite, ['archive-20-crew-royal-white.jpg'], 'womens'),
  crew(16, 'heather-grey-pink', CREW.heatherGreyPink, ['archive-21-crew-grey-pink.jpg'], 'womens'),
  crew(17, 'white-black', CREW.whiteBlack, ['archive-22-crew-white-black.jpg'], 'womens'),
  crew(18, 'forest-green-white', CREW.forestGreenWhite, ['archive-23-crew-green-white.jpg'], 'womens'),
  crew(19, 'heather-grey-white', CREW.heatherGreyWhite, ['archive-24-crew-grey-white.jpg'], 'womens'),
  crew(20, 'charcoal-pink', CREW.charcoalPink, ['archive-25-crew-charcoal-pink.jpg'], 'womens'),
  crew(21, 'red-white', CREW.redWhite, ['archive-26-crew-red-white.jpg'], 'womens'),
  crew(22, 'charcoal-black', CREW.charcoalBlack, ['archive-27-crew-charcoal-black.jpg'], 'womens'),
  crew(23, 'red-black', CREW.redBlack, ['archive-28-crew-red-black.jpg'], 'womens'),
]
