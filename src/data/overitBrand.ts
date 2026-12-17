import type { Category, Gender, Product, ProductColor } from './products'
import { assetUrl } from '../utils/assetUrl'

/*
 * Real OVER IT product line — built from the owner's brand photography in
 * public/images/overit-brand (1024×1024 editorial squares). These lead the storefront:
 * newest createdAt dates, 'new' / 'over-it-core' / 'home' tags.
 *
 * NOTE: no studio packshot exists for these — products.ts must not prepend studioImage() to them.
 */

const APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const WAIST = ['28', '30', '32', '34', '36']
const OS = ['OS']

const C = {
  cream: { name: 'Cream', hex: '#EDE6D6' },
  ecru: { name: 'Ecru', hex: '#E9E1CF' },
  white: { name: 'Off White', hex: '#F4F1EA' },
  black: { name: 'Washed Black', hex: '#23262B' },
  chocolate: { name: 'Chocolate', hex: '#5A3B2B' },
  green: { name: 'Forest Green', hex: '#2F5A3F' },
  olive: { name: 'Olive', hex: '#5E6B3A' },
  burgundy: { name: 'Burgundy', hex: '#6A1F2B' },
  washedBurgundy: { name: 'Washed Burgundy', hex: '#8E3B4A' },
  brown: { name: 'Brown', hex: '#5B4030' },
  indigo: { name: 'Indigo', hex: '#2E3A5C' },
  vintageBlue: { name: 'Vintage Blue', hex: '#6F8FB3' },
  terracotta: { name: 'Terracotta', hex: '#A0522D' },
  stone: { name: 'Stone', hex: '#D9D2C3' },
  red: { name: 'Brick Red', hex: '#9A3A2C' },
  solidBlack: { name: 'Black', hex: '#141414' },
  blackCream: { name: 'Black / Cream', hex: '#141414' },
  blueStripe: { name: 'Blue Stripe', hex: '#4F74B8' },
  multi: { name: 'Multi', hex: 'linear-gradient(135deg,#A0522D,#5E6B3A,#6A1F2B)' },
} satisfies Record<string, ProductColor>

interface Seed {
  slug: string
  title: string
  price: number
  category: Category
  subcategory?: Product['subcategory']
  gender: Gender
  color: ProductColor
  colors?: ProductColor[]
  sizes: string[]
  images: string[]
  tags: string[]
  createdAt: string
  description: string
  details: string[]
  fabric: string
}

const TEE_FABRIC = '100% organic cotton heavyweight jersey, 280gsm. Garment washed for a lived-in hand. Machine wash cold inside out, hang dry.'
const TEE_DETAILS = ['Boxy oversized fit with dropped shoulders', 'Thick ribbed crew neckline', 'Puff / screen print artwork', 'Woven eye label at side seam', 'Model is 185cm wearing size L']
const FLEECE = '100% organic cotton loopback fleece, 480gsm. Garment dyed and washed. Machine wash cold, do not tumble dry.'
const BOOK_DETAILS = ['Hardcover, cloth-bound with debossed eye', '240 pages, 24 × 30cm', 'Printed on uncoated 150gsm stock', 'Published by OVER IT Publishing']

const seeds: Seed[] = [
  // ——— NEW IN
  {
    slug: 'over-it-striped-chunky-zip-cardigan-black', title: 'OVER IT Striped Chunky Zip Cardigan', price: 275, category: 'knitwear', gender: 'unisex',
    color: C.blackCream, sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      assetUrl('/images/overit-brand/striped-chunky-zip-cardigan-black-packshot.jpg'),
      assetUrl('/images/overit-brand/striped-chunky-zip-cardigan-black-editorial-1.jpg'),
      assetUrl('/images/overit-brand/striped-chunky-zip-cardigan-black-editorial-2.jpg'),
    ],
    tags: ['new', 'over-it-core', 'winter-2026'], createdAt: '2026-12-19',
    description: 'A chunky black knit zip cardigan with a ribbed funnel collar, cream double stripes across the chest and hem, and a cream eye at the left chest.',
    details: ['Chunky rib knit', 'Two-way zip front', 'Ribbed funnel neck', 'Cream double stripes at chest and hem'],
    fabric: 'Chunky knit. Hand wash cold, dry flat.',
  },
  {
    slug: 'over-it-eye-knit-cardigan-black', title: 'OVER IT Eye Knit Cardigan', price: 245, category: 'knitwear', gender: 'unisex',
    color: C.solidBlack, colors: [C.solidBlack, C.ecru], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/eye-knit-cardigan-black.jpg')],
    tags: ['new', 'over-it-core', 'winter-2026'], createdAt: '2026-12-18',
    description: 'A heavyweight black V-neck cardigan with a cream embroidered eye at the left chest and a woven eye label at the neck.',
    details: ['Relaxed fit', 'V-neck, button front', 'Embroidered eye at left chest', 'Woven eye neck label', 'Ribbed cuffs and hem'],
    fabric: 'Heavyweight knit. Hand wash cold, dry flat.',
  },
  {
    slug: 'over-it-eye-knit-cardigan-ecru', title: 'OVER IT Eye Knit Cardigan', price: 245, category: 'knitwear', gender: 'unisex',
    color: C.ecru, colors: [C.solidBlack, C.ecru], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/eye-knit-cardigan-ecru.jpg')],
    tags: ['new', 'over-it-core', 'winter-2026'], createdAt: '2026-12-18',
    description: 'The same heavyweight V-neck cardigan in ecru, finished with a rust-burgundy embroidered eye at the left chest.',
    details: ['Relaxed fit', 'V-neck, button front', 'Embroidered eye at left chest', 'Ribbed cuffs and hem'],
    fabric: 'Heavyweight knit. Hand wash cold, dry flat.',
  },
  {
    slug: 'over-it-striped-oxford-shirt-blue', title: 'OVER IT Striped Oxford Shirt', price: 175, category: 'shirts', gender: 'unisex',
    color: C.blueStripe, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/striped-oxford-shirt-blue.jpg')],
    tags: ['new', 'over-it-core'], createdAt: '2026-12-18',
    description: 'A crisp blue and white fine-stripe oxford with a button-down collar, a cream and olive embroidered eye at the left chest and a woven eye neck label.',
    details: ['Relaxed fit, long sleeve', 'Button-down collar', 'Embroidered eye at left chest', 'Woven eye neck label'],
    fabric: '100% cotton oxford, fine pinstripe. Machine wash cold, hang dry.',
  },
  {
    slug: 'over-it-canvas-field-backpack-olive', title: 'OVER IT Canvas Field Backpack', price: 295, category: 'accessories', subcategory: 'bags', gender: 'unisex',
    color: C.olive, sizes: OS,
    images: [assetUrl('/images/overit-brand/canvas-field-backpack-olive.jpg')],
    tags: ['new', 'over-it-core'], createdAt: '2026-12-18',
    description: 'A two-tone olive and sand rucksack in heavy canvas, trimmed in brown leather, with front flap pockets, buckle straps and a leather eye patch on the top flap.',
    details: ['Drawstring main compartment under buckled top flap', 'Two front flap pockets', 'Brown leather trim and buckle straps', 'Leather eye patch on top flap'],
    fabric: 'Heavy cotton canvas with leather trim. Spot clean.',
  },

  // ——— TEES
  {
    slug: 'im-over-it-heavyweight-tee-cream', title: "I'm Over It Heavyweight Tee", price: 65, category: 'tees', gender: 'unisex',
    color: C.cream, colors: [C.cream, C.black], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/im-over-it-tee-cream-sofa.jpg')],
    tags: ['new', 'best-seller', 'over-it-core', 'winter-2026'], createdAt: '2026-12-17',
    description: "The statement that started it. A boxy heavyweight tee in cream with the wavy I'M OVER IT graphic puff-printed in burgundy, finished with the eye mark beneath.",
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'im-over-it-heavyweight-tee-black', title: "I'm Over It Heavyweight Tee", price: 65, category: 'tees', gender: 'unisex',
    color: C.black, colors: [C.cream, C.black], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/im-over-it-tee-black-back.jpg')],
    tags: ['new', 'best-seller', 'over-it-core'], createdAt: '2026-12-17',
    description: "Washed black heavyweight jersey with a stacked I'M OVER IT back print in bone and a woven eye label at the hem.",
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'im-over-it-repeat-tee-white', title: "I'm Over It Repeat Tee", price: 70, category: 'tees', gender: 'unisex',
    color: C.white, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/im-over-it-repeat-tee-white.jpg'), assetUrl('/images/overit-brand/im-over-it-repeat-tee-concrete.jpg')],
    tags: ['new', 'best-seller', 'over-it-core', 'winter-2026'], createdAt: '2026-12-16',
    description: "A warped, repeating I'M OVER IT wordmark wrapped around the eye — printed edge to edge on an oversized off-white tee.",
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'eye-box-logo-tee-cream', title: 'Eye Box Logo Tee', price: 60, category: 'tees', gender: 'unisex',
    color: C.cream, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/eye-box-tee-cream.jpg'), assetUrl('/images/overit-brand/eye-box-tee-cream-seated.jpg')],
    tags: ['new', 'best-seller', 'over-it-core', 'essentials'], createdAt: '2026-12-16',
    description: 'The house box logo: the OVER IT eye knocked out of a burgundy square, printed on a cream heavyweight tee.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'nothing-was-given-tee-black', title: 'Nothing Was Given Tee', price: 65, category: 'tees', gender: 'mens',
    color: C.black, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/nothing-was-given-tee-studio.jpg')],
    tags: ['new', 'over-it-core', 'winter-2026'], createdAt: '2026-12-15',
    description: 'From the OVER IT × Plutónio studio sessions. Washed black jersey with a condensed NOTHING WAS GIVEN back print.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'built-from-nothing-tee-cream', title: 'Built From Nothing Tee', price: 65, category: 'tees', gender: 'mens',
    color: C.cream, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/built-from-nothing-tee-back.jpg'), assetUrl('/images/overit-brand/built-from-nothing-tee-studio.jpg')],
    tags: ['new', 'best-seller', 'over-it-core', 'winter-2026'], createdAt: '2026-12-15',
    description: 'OVER IT × Plutónio. SEM ATALHOS on the chest, BUILT FROM NOTHING across the back — cream heavyweight jersey, printed in ink black.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'nobody-saw-the-work-tee-chocolate', title: 'Nobody Saw The Work Tee', price: 65, category: 'tees', gender: 'mens',
    color: C.chocolate, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/nobody-saw-the-work-tee-flatlay.jpg')],
    tags: ['new', 'over-it-core'], createdAt: '2026-12-14',
    description: 'Chocolate heavyweight jersey with a small eye at the chest and NOBODY SAW THE WORK printed large across the back.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'after-hours-tee-green', title: 'After Hours Tee', price: 75, category: 'tees', gender: 'unisex',
    color: C.olive, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/after-hours-tee-gift-box.jpg')],
    tags: ['new', 'winter-2026', 'over-it-core'], createdAt: '2026-12-16',
    description: 'OVER IT × Plutónio limited edition. A photographic studio print in washed olive, delivered in a numbered gift box with burgundy tissue.',
    details: [...TEE_DETAILS.slice(0, 3), 'Limited edition — packaged in numbered gift box'], fabric: TEE_FABRIC,
  },
  {
    slug: 'over-it-wavy-tee-green', title: 'OVER IT Wavy Tee', price: 65, category: 'tees', gender: 'mens',
    color: C.green, colors: [C.green, C.chocolate], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/over-it-tee-green.jpg')],
    tags: ['new', 'over-it-core'], createdAt: '2026-12-14',
    description: 'Forest green jersey with a hand-drawn, art-nouveau OVER IT script wrapped around the eye.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'over-it-wavy-tee-chocolate', title: 'OVER IT Wavy Tee', price: 65, category: 'tees', gender: 'mens',
    color: C.chocolate, colors: [C.green, C.chocolate], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/over-it-tee-chocolate-back.jpg')],
    tags: ['new', 'over-it-core', 'best-seller'], createdAt: '2026-12-14',
    description: 'Chocolate heavyweight jersey with an elongated OVER IT wordmark running the full length of the back.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },
  {
    slug: 'over-it-x-plutonio-tee-black', title: 'OVER IT × Plutónio Tee', price: 70, category: 'tees', gender: 'mens',
    color: C.black, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/lookbook-crew-studio-sofa-trim.jpg')],
    tags: ['new', 'winter-2026', 'over-it-core'], createdAt: '2026-12-13',
    description: 'The collaboration tee. Washed black jersey with OVER IT × PLUTÓNIO set in bone across the chest above the eye box.',
    details: TEE_DETAILS, fabric: TEE_FABRIC,
  },

  // ——— HOODIES & SWEATS
  {
    slug: 'im-over-it-hoodie-ecru', title: "I'm Over It Hoodie", price: 145, category: 'hoodies', gender: 'unisex',
    color: C.ecru, colors: [C.ecru, C.washedBurgundy], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/im-over-it-hoodie-ecru-street.jpg')],
    tags: ['new', 'best-seller', 'over-it-core', 'winter-2026'], createdAt: '2026-12-17',
    description: "Ecru loopback fleece with a hand-lettered F*CK, I'M OVER IT back print in rust and the eye embroidered on the sleeve.",
    details: ['Oversized fit with dropped shoulders', 'Double-layer hood', 'Kangaroo pocket', 'Embroidered eye at left sleeve'], fabric: FLEECE,
  },
  {
    slug: 'im-over-it-hoodie-burgundy', title: "I'm Over It Hoodie", price: 145, category: 'hoodies', gender: 'unisex',
    color: C.washedBurgundy, colors: [C.ecru, C.washedBurgundy], sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg'), assetUrl('/images/overit-brand/hoodie-burgundy-studio.jpg')],
    tags: ['new', 'best-seller', 'over-it-core', 'winter-2026'], createdAt: '2026-12-17',
    description: "Washed burgundy fleece with a cream puff-print I'M OVER IT across the back. Tonal eye embroidery at the chest.",
    details: ['Oversized fit with dropped shoulders', 'Double-layer hood', 'Kangaroo pocket', 'Puff-print back graphic'], fabric: FLEECE,
  },
  {
    slug: 'washed-burgundy-hoodie', title: 'Washed Burgundy Hoodie', price: 135, category: 'hoodies', gender: 'mens',
    color: C.washedBurgundy, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/hoodie-burgundy-studio.jpg'), assetUrl('/images/overit-brand/im-over-it-hoodie-burgundy-back.jpg')],
    tags: ['new', 'over-it-core', 'essentials'], createdAt: '2026-12-15',
    description: 'A clean, garment-washed burgundy hoodie with only a tonal eye embroidered at the chest. The quiet one.',
    details: ['Oversized fit with dropped shoulders', 'Double-layer hood', 'Kangaroo pocket', 'Tonal eye embroidery'], fabric: FLEECE,
  },
  {
    slug: 'over-it-crewneck-ecru', title: 'OVER IT Crewneck', price: 125, category: 'hoodies', gender: 'womens',
    color: C.ecru, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/over-it-crewneck-ecru.jpg')],
    tags: ['new', 'over-it-core', 'womens-winter-2026', 'best-seller'], createdAt: '2026-12-16',
    description: 'Ecru crewneck with a bubble OVER IT chenille-effect print in olive and an eye badge at the sleeve.',
    details: ['Relaxed fit', 'Ribbed collar, cuffs and hem', 'Eye badge at left sleeve'], fabric: FLEECE,
  },

  // ——— KNIT / SHIRTS / OUTERWEAR
  {
    slug: 'eye-intarsia-knit-sweater-ecru', title: 'Eye Intarsia Knit Sweater', price: 195, category: 'knitwear', gender: 'unisex',
    color: C.ecru, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/eye-knit-sweater-ecru.jpg')],
    tags: ['new', 'winter-2026', 'over-it-core', 'best-seller'], createdAt: '2026-12-17',
    description: 'A chunky ecru knit with an oversized chocolate eye worked in intarsia across the chest.',
    details: ['Relaxed fit', 'Intarsia eye motif', 'Ribbed trims', 'Knitted in Portugal'],
    fabric: '80% lambswool, 20% cashmere, 5-gauge. Hand wash cold, dry flat.',
  },
  {
    slug: 'rugby-stripe-polo-chocolate', title: 'Rugby Stripe Polo', price: 135, category: 'shirts', gender: 'mens',
    color: C.chocolate, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/rugby-stripe-polo-chocolate.jpg')],
    tags: ['new', 'winter-2026', 'over-it-core'], createdAt: '2026-12-15',
    description: "Heavy cotton rugby in chocolate and cream block stripes, with a twill collar, \"I'm over it.\" embroidered at the chest and an eye patch on the sleeve.",
    details: ['Relaxed fit', 'Twill collar, rubber buttons', 'Embroidered chest script', 'Eye patch at left sleeve'],
    fabric: '100% cotton rugby jersey, 400gsm. Machine wash cold.',
  },
  {
    slug: 'washed-leather-jacket-brown', title: 'Washed Leather Jacket', price: 695, category: 'outerwear', gender: 'mens',
    color: C.brown, sizes: APPAREL,
    images: [assetUrl('/images/overit-brand/washed-leather-jacket-back.jpg')],
    tags: ['new', 'winter-2026', 'over-it-core', 'best-seller'], createdAt: '2026-12-16',
    description: "Vegetable-tanned lambskin, washed and distressed by hand, with I'M F**KING OVER IT debossed across the back.",
    details: ['Boxy fit', 'Debossed back artwork', 'Antique brass zips', 'Quilted interior with welt pocket'],
    fabric: 'Shell: 100% lambskin leather, hand washed. Lining: 100% cupro. Specialist leather clean only.',
  },

  // ——— DENIM
  {
    slug: 'eye-patch-selvedge-jean-indigo', title: 'Eye Patch Selvedge Jean', price: 195, category: 'pants', gender: 'mens',
    color: C.indigo, sizes: WAIST,
    images: [assetUrl('/images/overit-brand/denim-jeans-eye-patch-detail.jpg'), assetUrl('/images/overit-brand/wide-leg-vintage-denim-back.jpg')],
    tags: ['new', 'over-it-core', 'best-seller'], createdAt: '2026-12-15',
    description: 'Japanese selvedge with a chain-stitched eye on the back pocket, burgundy woven tab and engraved shank button.',
    details: ['Straight relaxed leg', 'Five-pocket construction', 'Chain-stitched back pocket eye', 'Engraved OVER IT hardware'],
    fabric: '100% cotton Japanese selvedge denim, 14oz. Wash cold inside out, hang dry.',
  },
  {
    slug: 'wide-leg-vintage-denim-light', title: 'Wide-Leg Vintage Denim', price: 185, category: 'pants', gender: 'unisex',
    color: C.vintageBlue, sizes: WAIST,
    images: [assetUrl('/images/overit-brand/wide-leg-vintage-denim-back.jpg'), assetUrl('/images/overit-brand/denim-jeans-eye-patch-detail.jpg')],
    tags: ['new', 'over-it-core', 'winter-2026'], createdAt: '2026-12-14',
    description: 'A baggy, wide-leg jean stone-washed to a vintage blue, with a burgundy embroidered eye on the back pocket.',
    details: ['Wide, low-slung leg', 'Five-pocket construction', 'Embroidered back pocket eye', 'Inseam 84cm on size 32'],
    fabric: '100% cotton denim, 13oz, stone washed. Wash cold inside out, hang dry.',
  },

  // ——— ACCESSORIES
  {
    slug: 'eye-logo-washed-cap-burgundy', title: 'Eye Logo Washed Cap', price: 50, category: 'accessories', subcategory: 'headwear', gender: 'unisex',
    color: C.washedBurgundy, sizes: OS,
    images: [assetUrl('/images/overit-brand/eye-cap-washed-burgundy.jpg')],
    tags: ['new', 'best-seller', 'over-it-core'], createdAt: '2026-12-16',
    description: 'Six-panel washed cotton cap in faded burgundy with a tonal embroidered eye and a leather strap.',
    details: ['One size, adjustable leather strap', 'Tonal embroidered eye', 'Pigment washed'],
    fabric: '100% cotton twill, pigment dyed. Spot clean.',
  },

  // ——— BOOKS
  {
    slug: 'tokyo-after-hours-book', title: 'OVER IT: Tokyo After Hours', price: 65, category: 'books', gender: 'unisex',
    color: C.black, sizes: OS,
    images: [assetUrl('/images/overit-brand/tokyo-night-book.jpg')],
    tags: ['new', 'home', 'winter-2026', 'best-seller'], createdAt: '2026-12-17',
    description: 'Rain, neon and the last train home. A photographic study of Tokyo after midnight, published by OVER IT.',
    details: BOOK_DETAILS, fabric: 'Hardcover book. Keep away from direct sunlight.',
  },
  {
    slug: 'new-york-art-of-making-it-book', title: 'New York: The Art of Making It', price: 70, category: 'books', gender: 'unisex',
    color: C.burgundy, sizes: OS,
    images: [assetUrl('/images/overit-brand/new-york-book-leather-sofa.jpg')],
    tags: ['new', 'home', 'best-seller'], createdAt: '2026-12-16',
    description: 'A burgundy cloth-bound photo book on the city that built the hustle — studios, rooftops and the people who made it.',
    details: BOOK_DETAILS, fabric: 'Hardcover book. Keep away from direct sunlight.',
  },
  {
    slug: 'mendo-dornellas-darkroom-book', title: 'Mendo Dornellas: Darkroom', price: 75, category: 'books', gender: 'unisex',
    color: C.black, sizes: OS,
    images: [assetUrl('/images/overit-brand/mundo-darkroom-book-sofa.jpg'), assetUrl('/images/overit-brand/book-open-coffee-table.jpg')],
    tags: ['new', 'home'], createdAt: '2026-12-15',
    description: 'Black-and-white street photography from the archive of Mendo Dornellas, printed as a heavy monograph.',
    details: BOOK_DETAILS, fabric: 'Hardcover book. Keep away from direct sunlight.',
  },
  {
    slug: 'mendo-dornellas-red-edition-book', title: 'Mendo Dornellas: Red Edition', price: 85, category: 'books', gender: 'unisex',
    color: C.red, sizes: OS,
    images: [assetUrl('/images/overit-brand/mundo-book-red-cover.jpg'), assetUrl('/images/overit-brand/book-open-coffee-table.jpg')],
    tags: ['new', 'home'], createdAt: '2026-12-14',
    description: 'The collector’s edition in brick-red cloth with a tipped-in cover plate and debossed eye.',
    details: [...BOOK_DETAILS, 'Limited to 500 copies'], fabric: 'Hardcover book. Keep away from direct sunlight.',
  },
  {
    slug: 'tokyo-burgundy-circle-monograph', title: 'Tokyo: Burgundy Circle Monograph', price: 60, category: 'books', gender: 'unisex',
    color: C.stone, sizes: OS,
    images: [assetUrl('/images/overit-brand/book-burgundy-circle-cover.jpg')],
    tags: ['new', 'home'], createdAt: '2026-12-13',
    description: 'A minimal stone-linen cover with a hand-painted burgundy circle. Essays and images on Tokyo, quietly.',
    details: BOOK_DETAILS, fabric: 'Hardcover book. Keep away from direct sunlight.',
  },
  {
    slug: 'people-who-make-things-book', title: 'People Who Make Things', price: 65, category: 'books', gender: 'unisex',
    color: C.olive, sizes: OS,
    images: [assetUrl('/images/overit-brand/book-coffee-table-living-room.jpg')],
    tags: ['new', 'home', 'best-seller'], createdAt: '2026-12-12',
    description: 'Portraits of makers in their studios. A coffee-table book in olive cloth from OVER IT Publishing.',
    details: BOOK_DETAILS, fabric: 'Hardcover book. Keep away from direct sunlight.',
  },
  {
    slug: 'behind-the-lens-book', title: 'Behind The Lens', price: 65, category: 'books', gender: 'unisex',
    color: C.stone, sizes: OS,
    images: [assetUrl('/images/overit-brand/book-portrait-cover-coffee-table.jpg')],
    tags: ['new', 'home'], createdAt: '2026-12-12',
    description: 'Conversations with the photographers behind the OVER IT campaigns, with unseen outtakes.',
    details: BOOK_DETAILS, fabric: 'Hardcover book. Keep away from direct sunlight.',
  },

  // ——— HOME & OBJECTS
  {
    slug: 'ceramic-eye-table-lamp', title: 'Ceramic Eye Table Lamp', price: 345, category: 'home', gender: 'unisex',
    color: C.terracotta, sizes: OS,
    images: [assetUrl('/images/overit-brand/ceramic-eye-table-lamp.jpg'), assetUrl('/images/overit-brand/ceramic-objects-interior.jpg')],
    tags: ['new', 'home', 'best-seller', 'winter-2026'], createdAt: '2026-12-17',
    description: 'A hand-thrown terracotta lamp base carved with the OVER IT eye, topped with a natural linen drum shade.',
    details: ['Hand-thrown glazed stoneware base', 'Linen drum shade, Ø40cm', 'Height 52cm', 'E27 fitting, braided cable, EU plug'],
    fabric: 'Glazed stoneware, linen, brass. Wipe clean with a dry cloth.',
  },
  {
    slug: 'burgundy-stacked-ceramic-lamp', title: 'Burgundy Stacked Ceramic Lamp', price: 295, category: 'home', gender: 'unisex',
    color: C.burgundy, sizes: OS,
    images: [assetUrl('/images/overit-brand/burgundy-stack-lamp-interior.jpg'), assetUrl('/images/overit-brand/table-lamp-burgundy-base.jpg')],
    tags: ['new', 'home', 'best-seller'], createdAt: '2026-12-16',
    description: 'Three stacked spheres in high-gloss oxblood glaze with an exposed brass socket — or dressed with a linen shade.',
    details: ['Glazed ceramic base', 'Brass socket and switch', 'Height 46cm (base)', 'E27 fitting, EU plug'],
    fabric: 'Glazed ceramic, brass. Wipe clean with a dry cloth.',
  },
  {
    slug: 'mushroom-table-lamp-olive', title: 'Mushroom Table Lamp Olive', price: 265, category: 'home', gender: 'unisex',
    color: C.olive, sizes: OS,
    images: [assetUrl('/images/overit-brand/mushroom-table-lamp-olive.jpg')],
    tags: ['new', 'home'], createdAt: '2026-12-15',
    description: 'A textured olive-glazed stoneware base under a chalk-white mushroom shade. Stamped with the eye at the foot.',
    details: ['Reactive glaze stoneware base', 'Ceramic mushroom shade', 'Height 44cm', 'E14 fitting, EU plug'],
    fabric: 'Glazed stoneware. Wipe clean with a dry cloth.',
  },
  {
    slug: 'ceramic-objects-collection', title: 'Ceramic Objects Collection', price: 185, category: 'home', gender: 'unisex',
    color: C.multi, sizes: OS,
    images: [assetUrl('/images/overit-brand/ceramic-objects-interior.jpg'), assetUrl('/images/overit-brand/ceramic-eye-table-lamp.jpg')],
    tags: ['new', 'home'], createdAt: '2026-12-14',
    description: 'Sculptural vessels in terracotta, olive and oxblood. Each piece is thrown and glazed by hand, so no two are alike.',
    details: ['Set of three sculptural vessels', 'Heights 28–36cm', 'Hand-thrown and glazed in Portugal', 'Not watertight — decorative use'],
    fabric: 'Glazed stoneware. Wipe clean with a dry cloth.',
  },
]

export const overitBrandProducts: Product[] = seeds.map((s, i) => ({
  ...s,
  id: `ob${String(i + 1).padStart(3, '0')}`,
  colors: s.colors ?? [s.color],
}))
