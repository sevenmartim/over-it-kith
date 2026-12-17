import { catalog } from '../features/catalog/catalog'
import { overitBrandProducts } from './overitBrand'

export type Gender = 'mens' | 'womens' | 'unisex' | 'kids'
export type Category =
  | 'tees'
  | 'hoodies'
  | 'outerwear'
  | 'pants'
  | 'sneakers'
  | 'accessories'
  | 'shirts'
  | 'knitwear'
  | 'dresses'
  | 'home'
  | 'books'

export interface ProductColor {
  name: string
  hex: string
}

export interface Product {
  id: string
  slug: string
  title: string
  price: number // EUR
  compareAt?: number
  category: Category
  subcategory?: 'headwear' | 'bags' | 'eyewear' | 'leather-goods' | 'watches'
  gender: Gender
  color: ProductColor
  colors: ProductColor[]
  sizes: string[]
  soldOut?: string[]
  images: string[]
  tags: string[]
  createdAt: string
  description: string
  details: string[]
  fabric: string
}


const img = (id: string) => `/images/products/${id}.jpg`
const ed = (n: string) => `/images/editorial/ed-${n}.jpg`

const APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const FOOTWEAR = ['39', '40', '41', '42', '43', '44', '45']
const WOMENS_FOOTWEAR = ['36', '37', '38', '39', '40', '41']
const KIDS = ['4Y', '6Y', '8Y', '10Y', '12Y']
const OS = ['OS']

const C = {
  white: { name: 'White', hex: '#FFFFFF' },
  black: { name: 'Black', hex: '#111111' },
  grey: { name: 'Heather Grey', hex: '#B5B5B5' },
  navy: { name: 'Navy', hex: '#1F2A44' },
  olive: { name: 'Olive', hex: '#5B5B3A' },
  rust: { name: 'Rust', hex: '#A8593A' },
  brown: { name: 'Brown', hex: '#6B4430' },
  camel: { name: 'Camel', hex: '#B8895A' },
  indigo: { name: 'Indigo', hex: '#2E3A5C' },
  lightWash: { name: 'Light Wash', hex: '#9DB4CF' },
  khaki: { name: 'Khaki', hex: '#C2AE87' },
  red: { name: 'Red', hex: '#C02A2A' },
  gold: { name: 'Gold', hex: '#E0A425' },
  pink: { name: 'Blush', hex: '#E6C3C0' },
  orange: { name: 'Orange', hex: '#E9822C' },
  burgundy: { name: 'Burgundy', hex: '#6A1F2B' },
  powder: { name: 'Powder Blue', hex: '#9FBBDA' },
  cream: { name: 'Cream', hex: '#EDE6D6' },
  charcoal: { name: 'Charcoal', hex: '#3B3B3B' },
  silver: { name: 'Silver', hex: '#C9C9CB' },
  multi: { name: 'Multi', hex: 'linear-gradient(135deg,#E9822C,#9FBBDA,#E6C3C0)' },
  floral: { name: 'Floral', hex: 'linear-gradient(135deg,#2E5C9E,#E6C3C0)' },
}

type Seed = Omit<Product, 'id' | 'colors' | 'details' | 'fabric' | 'description'> &
  Partial<Pick<Product, 'colors' | 'details' | 'fabric' | 'description'>>

const DEFAULT_DETAILS: Record<Category, string[]> = {
  tees: ['Relaxed boxy fit', 'Ribbed crew neckline', 'Box logo screen print at chest', 'Model is 185cm wearing size M'],
  hoodies: ['Oversized fit with dropped shoulders', 'Double-layer hood', 'Kangaroo pocket', 'Ribbed cuffs and hem'],
  outerwear: ['Regular fit — size down for a closer cut', 'Two-way front zip', 'Interior welt pocket', 'Woven OVER IT label at interior'],
  pants: ['Straight relaxed leg', 'Five-pocket construction', 'Mid rise', 'Inseam 81cm on size M'],
  sneakers: ['True to size', 'Cushioned EVA midsole', 'Rubber cupsole', 'Reflective heel detailing'],
  accessories: ['One size', 'Embroidered OVER IT box logo', 'Packaged in signature dust bag'],
  shirts: ['Regular fit', 'Button-down collar', 'Mother-of-pearl buttons', 'Back box pleat'],
  knitwear: ['Relaxed fit', 'Fully fashioned shoulders', 'Ribbed trims', 'Hand-finished in Portugal'],
  dresses: ['Fitted bodice, relaxed skirt', 'Button front', 'Chest flap pockets', 'Midi length'],
  home: ['Handmade in Portugal', 'Each piece is unique', 'Ships in protective packaging'],
  books: ['Hardcover', 'Published by OVER IT Publishing'],
}

const DEFAULT_FABRIC: Record<Category, string> = {
  tees: '100% combed cotton jersey, 260gsm. Machine wash cold inside out, hang dry.',
  hoodies: '80% cotton, 20% recycled polyester brushed-back fleece, 450gsm. Machine wash cold, do not tumble dry.',
  outerwear: 'Shell: 100% nylon with DWR finish. Lining: 100% polyester. Professional clean only.',
  pants: '100% cotton, 13.5oz. Wash cold with like colors, hang dry.',
  sneakers: 'Upper: full-grain leather and suede. Lining: textile. Sole: rubber. Spot clean only.',
  accessories: 'Body: 100% cotton twill or full-grain leather. Spot clean.',
  shirts: '100% cotton oxford. Machine wash 30°, iron medium heat.',
  knitwear: '70% merino wool, 30% cashmere. Hand wash cold, dry flat.',
  dresses: '100% cotton chambray. Machine wash cold, line dry.',
  home: 'Glazed stoneware. Wipe clean with a dry cloth.',
  books: 'Hardcover book. Keep away from direct sunlight.',
}

const seeds: Seed[] = [
  // ——— TEES
  { slug: 'vintage-box-logo-tee-white', title: 'Vintage Box Logo Tee', price: 65, category: 'tees', gender: 'mens', color: C.white, colors: [C.white, C.black], sizes: APPAREL, images: [img('1521572163474-6864f9cf17ab'), img('1581655353564-df123a1eb820')], tags: ['best-seller', 'essentials', 'new'], createdAt: '2026-12-02' },
  { slug: 'classic-logo-tee-black', title: 'Classic Logo Tee', price: 60, category: 'tees', gender: 'mens', color: C.black, colors: [C.black, C.white], sizes: APPAREL, images: [img('1618517351616-38fb9c5210c6'), img('1618354691373-d851c5c3a990')], tags: ['best-seller', 'essentials'], createdAt: '2026-10-11' },
  { slug: 'heavyweight-pocket-tee-grey', title: 'Heavyweight Pocket Tee', price: 70, category: 'tees', gender: 'unisex', color: C.grey, sizes: APPAREL, images: [img('1564584217132-2271feaeb3c5'), img('1562157873-818bc0726f68')], tags: ['essentials', 'atelier'], createdAt: '2026-09-20' },
  { slug: 'over-it-script-tee-black', title: 'OVER IT Script Tee', price: 65, category: 'tees', gender: 'mens', color: C.black, sizes: APPAREL, soldOut: ['XS'], images: [img('1583743814966-8936f5b7be1a'), img('1503341504253-dff4815485f1')], tags: ['new', 'winter-2026'], createdAt: '2026-12-08' },
  { slug: 'essential-crew-tee-white', title: 'Essential Crew Tee', price: 55, category: 'tees', gender: 'mens', color: C.white, sizes: APPAREL, images: [img('1586790170083-2f9ceadc732d'), img('1622445275463-afa2ab738c34')], tags: ['essentials', 'atelier', 'best-seller'], createdAt: '2026-08-14' },
  { slug: 'contrast-stitch-tee-navy', title: 'Contrast Stitch Tee', price: 68, category: 'tees', gender: 'mens', color: C.navy, sizes: APPAREL, images: [img('1622519407650-3df9883f76a5'), img('1576871337622-98d48d1cf531')], tags: ['new'], createdAt: '2026-11-28' },
  { slug: 'womens-cropped-graphic-tee-black', title: 'Womens Cropped Graphic Tee', price: 58, category: 'tees', gender: 'womens', color: C.black, sizes: APPAREL, images: [img('1503342394128-c104d54dba01'), img('1503342217505-b0a15ec3261c')], tags: ['new', 'womens-winter-2026'], createdAt: '2026-12-05' },
  { slug: 'womens-boyfriend-tee-white', title: 'Womens Boyfriend Tee', price: 55, category: 'tees', gender: 'womens', color: C.white, sizes: APPAREL, images: [img('1554568218-0f1715e72254'), img('1581655353564-df123a1eb820')], tags: ['essentials', 'atelier'], createdAt: '2026-07-30' },

  // ——— HOODIES
  { slug: 'williams-hoodie-heather-grey', title: 'Williams Hoodie', price: 165, category: 'hoodies', gender: 'mens', color: C.grey, sizes: APPAREL, images: [img('1556821840-3a63f95609a7'), img('1492288991661-058aa541ff43')], tags: ['best-seller', 'atelier', 'winter-2026'], createdAt: '2026-11-03' },
  { slug: 'nelson-crewneck-white', title: 'Nelson Crewneck', price: 145, category: 'hoodies', gender: 'unisex', color: C.white, colors: [C.white, C.pink], sizes: APPAREL, images: [img('1620799140408-edc6dcb6d633'), img('1512436991641-6745cdb1723f')], tags: ['atelier', 'essentials'], createdAt: '2026-10-01' },
  { slug: 'garment-dyed-crewneck-blush', title: 'Garment Dyed Crewneck', price: 150, category: 'hoodies', gender: 'mens', color: C.pink, colors: [C.pink, C.white], sizes: APPAREL, images: [img('1516826957135-700dedea698c'), img('1620799140408-edc6dcb6d633')], tags: ['new', 'atelier'], createdAt: '2026-12-01' },
  { slug: 'graphic-pullover-hoodie-gold', title: 'Graphic Pullover Hoodie', price: 175, category: 'hoodies', gender: 'mens', color: C.gold, sizes: APPAREL, images: [img('1609873814058-a8928924184a'), img('1512436991641-6745cdb1723f')], tags: ['new', 'winter-2026', 'best-seller'], createdAt: '2026-12-10' },
  { slug: 'cyber-zip-hoodie-red', title: 'Cyber Hoodie', price: 170, category: 'hoodies', gender: 'mens', color: C.red, sizes: APPAREL, images: [img('1548126032-079a0fb0099d'), img('1542060748-10c28b62716f')], tags: ['winter-2026'], createdAt: '2026-11-17' },
  { slug: 'womens-lounge-crewneck-orange', title: 'Womens Lounge Crewneck', price: 140, category: 'hoodies', gender: 'womens', color: C.orange, sizes: APPAREL, images: [img('1578587018452-892bacefd3f2'), img('1515886657613-9f3515b0c78f')], tags: ['new', 'womens-winter-2026'], createdAt: '2026-12-06' },
  { slug: 'womens-fleece-sweatsuit-gold', title: 'Womens Fleece Sweatsuit Hoodie', price: 155, category: 'hoodies', gender: 'womens', color: C.gold, sizes: APPAREL, images: [img('1515886657613-9f3515b0c78f'), img('1578587018452-892bacefd3f2')], tags: ['best-seller'], createdAt: '2026-09-02' },
  { slug: 'womens-hooded-sweatshirt-grey', title: 'Womens Hooded Sweatshirt', price: 150, category: 'hoodies', gender: 'womens', color: C.grey, sizes: APPAREL, images: [img('1517841905240-472988babdf9'), img('1492288991661-058aa541ff43')], tags: ['atelier', 'womens-winter-2026'], createdAt: '2026-11-21' },

  // ——— OUTERWEAR
  { slug: 'technical-shell-parka-olive', title: 'Technical Shell Parka', price: 495, category: 'outerwear', gender: 'mens', color: C.olive, colors: [C.olive, C.black], sizes: APPAREL, images: [img('1548883354-94bcfe321cbb'), ed('13')], tags: ['technical', 'winter-2026', 'new', 'best-seller'], createdAt: '2026-12-09', fabric: '3-layer recycled nylon with 20k/20k waterproof-breathable membrane. Fully seam sealed. Machine wash cold, tumble dry low to reactivate DWR.' },
  { slug: 'moto-leather-jacket-black', title: 'Moto Leather Jacket', price: 795, category: 'outerwear', gender: 'mens', color: C.black, sizes: APPAREL, images: [img('1551028719-00167b16eac5'), img('1520975954732-35dd22299614')], tags: ['winter-2026', 'best-seller'], createdAt: '2026-10-22', fabric: 'Shell: 100% lambskin leather. Lining: 100% cupro. Specialist leather clean only.' },
  { slug: 'nylon-bomber-rust', title: 'Nylon Bomber', price: 345, category: 'outerwear', gender: 'mens', color: C.rust, sizes: APPAREL, images: [img('1591047139829-d91aecb6caea'), img('1495121605193-b116b5b9c5fe')], tags: ['technical'], createdAt: '2026-09-15' },
  { slug: 'shearling-rider-jacket-brown', title: 'Shearling Rider Jacket', price: 1250, category: 'outerwear', gender: 'mens', color: C.brown, sizes: APPAREL, soldOut: ['XS', 'XXL'], images: [img('1559551409-dadc959f76b8'), img('1487222477894-8943e31ef7b2')], tags: ['winter-2026', 'new'], createdAt: '2026-12-12', fabric: 'Shell: 100% sheepskin shearling. Specialist leather clean only.' },
  { slug: 'field-leather-jacket-cognac', title: 'Field Leather Jacket', price: 695, category: 'outerwear', gender: 'mens', color: C.brown, sizes: APPAREL, images: [img('1487222477894-8943e31ef7b2'), img('1551028719-00167b16eac5')], tags: ['winter-2026'], createdAt: '2026-10-30' },
  { slug: 'denim-trucker-jacket-indigo', title: 'Denim Trucker Jacket', price: 225, category: 'outerwear', gender: 'mens', color: C.indigo, sizes: APPAREL, images: [img('1611312449408-fcece27cdbb7'), img('1544923246-77307dd654cb')], tags: ['essentials', 'best-seller'], createdAt: '2026-08-01' },
  { slug: 'sherpa-denim-jacket-indigo', title: 'Sherpa Lined Denim Jacket', price: 265, category: 'outerwear', gender: 'mens', color: C.indigo, sizes: APPAREL, images: [img('1544923246-77307dd654cb'), img('1611312449408-fcece27cdbb7')], tags: ['winter-2026', 'new'], createdAt: '2026-12-03' },
  { slug: 'womens-utility-field-jacket-olive', title: 'Womens Utility Field Jacket', price: 325, category: 'outerwear', gender: 'womens', color: C.olive, sizes: APPAREL, images: [img('1544022613-e87ca75a784a'), img('1548883354-94bcfe321cbb')], tags: ['technical', 'womens-winter-2026'], createdAt: '2026-11-11' },
  { slug: 'womens-belted-trench-camel', title: 'Womens Belted Trench', price: 445, category: 'outerwear', gender: 'womens', color: C.camel, sizes: APPAREL, images: [img('1539533018447-63fcce2678e3'), img('1485968579580-b6d095142e6e')], tags: ['womens-winter-2026', 'best-seller'], createdAt: '2026-10-19', fabric: '100% cotton gabardine with water-repellent finish. Lining: 100% viscose. Dry clean only.' },
  { slug: 'womens-wool-coat-burgundy', title: 'Womens Double-Face Wool Coat', price: 595, category: 'outerwear', gender: 'womens', color: C.burgundy, sizes: APPAREL, images: [img('1483985988355-763728e1935b'), img('1485462537746-965f33f7f6a7')], tags: ['womens-winter-2026', 'new', 'winter-2026'], createdAt: '2026-12-07', fabric: '90% virgin wool, 10% cashmere double-face. Dry clean only.' },
  { slug: 'womens-overcoat-blush', title: 'Womens Tailored Overcoat', price: 545, category: 'outerwear', gender: 'womens', color: C.pink, colors: [C.pink, C.powder], sizes: APPAREL, images: [img('1485462537746-965f33f7f6a7'), img('1483985988355-763728e1935b')], tags: ['womens-winter-2026', 'winter-2026'], createdAt: '2026-11-25', fabric: '80% wool, 20% polyamide. Dry clean only.' },
  { slug: 'womens-overcoat-powder-blue', title: 'Womens Oversized Overcoat', price: 565, category: 'outerwear', gender: 'womens', color: C.powder, colors: [C.powder, C.pink], sizes: APPAREL, images: [img('1539109136881-3be0616acf4b'), img('1485462537746-965f33f7f6a7')], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-11', fabric: '80% wool, 20% polyamide. Dry clean only.' },
  { slug: 'womens-plaid-wool-coat-navy', title: 'Womens Plaid Wool Coat', price: 495, category: 'outerwear', gender: 'womens', color: C.navy, sizes: APPAREL, images: [img('1485968579580-b6d095142e6e'), img('1539533018447-63fcce2678e3')], tags: ['womens-winter-2026'], createdAt: '2026-10-08' },

  // ——— PANTS
  { slug: 'tapered-chino-khaki', title: 'Tapered Chino', price: 145, category: 'pants', gender: 'mens', color: C.khaki, sizes: APPAREL, images: [img('1473966968600-fa801b869a1a'), img('1467043237213-65f2da53396f')], tags: ['essentials', 'atelier'], createdAt: '2026-09-09', fabric: '98% cotton, 2% elastane twill. Machine wash cold.' },
  { slug: 'raw-selvedge-denim-indigo', title: 'Raw Selvedge Denim', price: 210, category: 'pants', gender: 'mens', color: C.indigo, sizes: APPAREL, images: [img('1624378439575-d8705ad7ae80'), img('1604176354204-9268737828e4')], tags: ['best-seller', 'atelier'], createdAt: '2026-08-21' },
  { slug: 'washed-straight-jean-light', title: 'Washed Straight Jean', price: 185, category: 'pants', gender: 'mens', color: C.lightWash, sizes: APPAREL, images: [img('1582552938357-32b906df40cb'), img('1565084888279-aca607ecce0c')], tags: ['new'], createdAt: '2026-11-30' },
  { slug: 'womens-satin-jogger-blush', title: 'Womens Satin Jogger', price: 155, category: 'pants', gender: 'womens', color: C.pink, sizes: APPAREL, images: [img('1594633312681-425c7b97ccd1'), img('1506629082955-511b1aa562c8')], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-04', fabric: '100% recycled polyester satin. Machine wash cold, gentle cycle.' },
  { slug: 'womens-relaxed-trouser-blue', title: 'Womens Relaxed Trouser', price: 165, category: 'pants', gender: 'womens', color: C.powder, sizes: APPAREL, images: [img('1506629082955-511b1aa562c8'), img('1594633312681-425c7b97ccd1')], tags: ['atelier'], createdAt: '2026-09-28' },
  { slug: 'womens-skinny-jean-light', title: 'Womens High Rise Jean', price: 175, category: 'pants', gender: 'womens', color: C.lightWash, sizes: APPAREL, images: [img('1584370848010-d7fe6bc767ec'), img('1541099649105-f69ad21f3246')], tags: ['best-seller'], createdAt: '2026-07-12' },
  { slug: 'distressed-denim-short-light', title: 'Distressed Denim Short', price: 120, compareAt: 150, category: 'pants', gender: 'unisex', color: C.lightWash, sizes: APPAREL, images: [img('1576995853123-5a10305d93c0'), img('1604176354204-9268737828e4')], tags: ['sale'], createdAt: '2026-06-18' },

  // ——— SNEAKERS & FOOTWEAR
  { slug: 'court-runner-burgundy', title: 'Court Runner', price: 185, category: 'sneakers', gender: 'unisex', color: C.burgundy, sizes: FOOTWEAR, images: [img('1525966222134-fcfa99b8ae77'), img('1544441893-675973e31985')], tags: ['best-seller', 'new'], createdAt: '2026-12-02' },
  { slug: 'aero-knit-trainer-black', title: 'Aero Knit Trainer', price: 210, category: 'sneakers', gender: 'mens', color: C.black, sizes: FOOTWEAR, images: [img('1491553895911-0055eca6402d'), img('1560769629-975ec94e6a86')], tags: ['technical'], createdAt: '2026-10-14' },
  { slug: 'prism-runner-multi', title: 'Prism Runner', price: 225, category: 'sneakers', gender: 'unisex', color: C.multi, sizes: FOOTWEAR, images: [img('1560769629-975ec94e6a86'), img('1491553895911-0055eca6402d')], tags: ['new', 'best-seller'], createdAt: '2026-12-13' },
  { slug: 'leather-derby-brown', title: 'Leather Derby', price: 295, category: 'sneakers', gender: 'mens', color: C.brown, sizes: FOOTWEAR, images: [img('1614252235316-8c857d38b5f4'), img('1479064555552-3ef4979f8908')], tags: ['atelier'], createdAt: '2026-09-05', fabric: 'Upper: full-grain calf leather. Sole: Goodyear-welted leather. Polish regularly.' },
  { slug: 'womens-floral-pump', title: 'Womens Floral Pump', price: 345, category: 'sneakers', gender: 'womens', color: C.floral, sizes: WOMENS_FOOTWEAR, images: [img('1543163521-1bf539c55dd2'), img('1559563458-527698bf5295')], tags: ['womens-winter-2026'], createdAt: '2026-11-08', fabric: 'Upper: jacquard satin. Lining: leather. Sole: leather.' },

  // ——— ACCESSORIES
  { slug: 'foam-trucker-cap-white', title: 'Foam Trucker Cap', price: 48, category: 'accessories', subcategory: 'headwear', gender: 'unisex', color: C.white, sizes: OS, images: [img('1588850561407-ed78c282e89b'), img('1521369909029-2afed882baee')], tags: ['best-seller', 'new'], createdAt: '2026-11-29' },
  { slug: 'washed-dad-cap-charcoal', title: 'Washed Dad Cap', price: 45, category: 'accessories', subcategory: 'headwear', gender: 'unisex', color: C.charcoal, sizes: OS, images: [img('1521369909029-2afed882baee'), img('1588850561407-ed78c282e89b')], tags: ['essentials'], createdAt: '2026-08-26' },
  { slug: 'city-daypack-navy', title: 'City Daypack', price: 135, category: 'accessories', subcategory: 'bags', gender: 'unisex', color: C.navy, sizes: OS, images: [img('1553062407-98eeb64c6a62'), img('1612902456551-333ac5afa26e')], tags: ['technical'], createdAt: '2026-10-05' },
  { slug: 'structured-crossbody-khaki', title: 'Structured Crossbody', price: 245, category: 'accessories', subcategory: 'bags', gender: 'womens', color: C.khaki, sizes: OS, images: [img('1612902456551-333ac5afa26e'), img('1559563458-527698bf5295')], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-09' },
  { slug: 'studded-shoulder-bag-silver', title: 'Studded Shoulder Bag', price: 325, category: 'accessories', subcategory: 'bags', gender: 'womens', color: C.silver, sizes: OS, images: [img('1559563458-527698bf5295'), img('1590874103328-eac38a683ce7')], tags: ['womens-winter-2026'], createdAt: '2026-11-02' },
  { slug: 'woven-top-handle-bag-tan', title: 'Woven Top Handle Bag', price: 285, category: 'accessories', subcategory: 'bags', gender: 'womens', color: C.camel, sizes: OS, images: [img('1590874103328-eac38a683ce7'), img('1612902456551-333ac5afa26e')], tags: ['atelier'], createdAt: '2026-07-25' },
  { slug: 'round-metal-sunglasses-gold', title: 'Round Metal Sunglasses', price: 165, category: 'accessories', subcategory: 'eyewear', gender: 'unisex', color: C.gold, sizes: OS, images: [img('1511499767150-a48a237f0083'), img('1434056886845-dac89ffe9b56')], tags: ['new'], createdAt: '2026-12-01' },
  { slug: 'field-watch-black', title: 'Field Watch', price: 275, category: 'accessories', subcategory: 'watches', gender: 'unisex', color: C.black, sizes: OS, images: [img('1434056886845-dac89ffe9b56'), img('1511499767150-a48a237f0083')], tags: ['technical'], createdAt: '2026-09-12' },
  { slug: 'leather-bifold-wallet-brown', title: 'Leather Bifold Wallet', price: 115, category: 'accessories', subcategory: 'leather-goods', gender: 'unisex', color: C.brown, sizes: OS, images: [img('1627123424574-724758594e93'), img('1479064555552-3ef4979f8908')], tags: ['atelier', 'best-seller'], createdAt: '2026-08-08' },

  // ——— SHIRTS / KNITWEAR / DRESSES
  { slug: 'oxford-button-down-chambray', title: 'Oxford Button Down', price: 135, category: 'shirts', gender: 'mens', color: C.powder, sizes: APPAREL, images: [img('1596755094514-f87e34085b2c'), img('1602810318383-e386cc2a3ccf')], tags: ['atelier', 'essentials'], createdAt: '2026-09-18' },
  { slug: 'printed-camp-shirt-leopard', title: 'Printed Camp Shirt', price: 155, category: 'shirts', gender: 'mens', color: C.brown, sizes: APPAREL, images: [img('1536766820879-059fec98ec0a'), img('1602810318383-e386cc2a3ccf')], tags: ['new'], createdAt: '2026-11-19', fabric: '100% viscose. Hand wash cold.' },
  { slug: 'shawl-collar-cardigan-charcoal', title: 'Shawl Collar Cardigan', price: 285, category: 'knitwear', gender: 'mens', color: C.charcoal, sizes: APPAREL, images: [img('1506794778202-cad84cf45f1d'), img('1558769132-cb1aea458c5e')], tags: ['atelier', 'winter-2026', 'best-seller'], createdAt: '2026-11-06' },
  { slug: 'womens-chevron-knit-rust', title: 'Womens Chevron Knit', price: 245, category: 'knitwear', gender: 'womens', color: C.rust, sizes: APPAREL, images: [img('1475180098004-ca77a66827be'), img('1558769132-cb1aea458c5e')], tags: ['womens-winter-2026', 'atelier'], createdAt: '2026-11-14' },
  { slug: 'womens-denim-shirt-dress', title: 'Womens Denim Shirt Dress', price: 195, category: 'dresses', gender: 'womens', color: C.lightWash, sizes: APPAREL, images: [img('1591369822096-ffd140ec948f'), img('1506629082955-511b1aa562c8')], tags: ['new'], createdAt: '2026-12-14' },

  // ——— KIDS
  { slug: 'kids-box-logo-tee-white', title: 'Kids Box Logo Tee', price: 40, category: 'tees', gender: 'kids', color: C.white, sizes: KIDS, images: [img('1622290291468-a28f7a7dc6a8'), img('1503944583220-79d8926ad5e2')], tags: ['new', 'kids'], createdAt: '2026-12-03' },
  { slug: 'kids-knit-cardigan-navy', title: 'Kids Knit Cardigan', price: 85, category: 'knitwear', gender: 'kids', color: C.navy, sizes: KIDS, images: [img('1519238263530-99bdd11df2ea'), img('1503944583220-79d8926ad5e2')], tags: ['kids'], createdAt: '2026-11-10' },
  { slug: 'kids-essential-henley-cream', title: 'Kids Essential Henley', price: 50, category: 'tees', gender: 'kids', color: C.cream, sizes: KIDS, images: [img('1503944583220-79d8926ad5e2'), img('1622290291468-a28f7a7dc6a8')], tags: ['kids', 'essentials'], createdAt: '2026-10-20' },
  { slug: 'teen-heart-tee-white', title: 'Teen Heart Tee', price: 45, category: 'tees', gender: 'kids', color: C.white, sizes: KIDS, images: [img('1613852348851-df1739db8201'), img('1622290291468-a28f7a7dc6a8')], tags: ['kids', 'new'], createdAt: '2026-12-12' },
  { slug: 'kids-swim-short-red', title: 'Kids Swim Short', price: 45, compareAt: 60, category: 'pants', gender: 'kids', color: C.red, sizes: KIDS, images: [img('1617952236317-0bd127407984'), img('1503944583220-79d8926ad5e2')], tags: ['kids', 'sale'], createdAt: '2026-06-01' },
]

function describe(s: Seed): string {
  const who = s.gender === 'womens' ? 'womens' : s.gender === 'kids' ? 'kids' : s.gender === 'unisex' ? 'unisex' : 'mens'
  const lead: Record<Category, string> = {
    tees: 'An everyday staple cut from dense, garment-washed jersey that softens with every wear.',
    hoodies: 'A cornerstone of the wardrobe, built from heavyweight brushed fleece for structure without stiffness.',
    outerwear: 'A considered layer designed to carry you through the coldest months, with uncompromising construction.',
    pants: 'A clean, versatile silhouette engineered for daily wear and finished with tonal hardware.',
    sneakers: 'Built on a lightweight, cushioned platform with premium materials and a low-profile shape.',
    accessories: 'A finishing piece executed in premium materials with subtle OVER IT branding.',
    shirts: 'A wardrobe workhorse with sharp tailoring details and a relaxed, modern fit.',
    knitwear: 'A tactile knit spun from a soft, warm blend and finished by hand.',
    dresses: 'A relaxed, utilitarian silhouette with a feminine, fitted bodice.',
    home: 'A hand-finished object for the home, made in small batches.',
    books: 'A cloth-bound photographic book from OVER IT Publishing.',
  }
  return `${lead[s.category]} The ${s.title} arrives in ${s.color.name.toLowerCase()} as part of the ${who} offering from ${s.tags.includes('winter-2026') ? 'OVER IT Winter 2026' : s.tags.includes('atelier') ? 'the OVER IT Atelier line' : 'OVER IT'}.`
}

export const studioImage = (slug: string) => `/images/products/studio/${slug}.jpg`

export const baseProducts: Product[] = seeds.map((s, i) => ({
  ...s,
  id: `p${String(i + 1).padStart(3, '0')}`,
  colors: s.colors ?? [s.color],
  details: s.details ?? DEFAULT_DETAILS[s.category],
  fabric: s.fabric ?? DEFAULT_FABRIC[s.category],
  description: s.description ?? describe(s),
}))

/**
 * Single product source for the whole storefront: Session 01 base products + the Session 06
 * expanded catalog (src/features/catalog), de-duplicated by slug (base wins), led by the real
 * OVER IT brand line (src/data/overitBrand.ts).
 */
export const products: Product[] = (() => {
  const brandSlugs = new Set(overitBrandProducts.map((p) => p.slug))
  const seen = new Set([...brandSlugs, ...baseProducts.map((p) => p.slug)])
  // Kith-style studio packshots (light-grey seamless, on hanger) lead every legacy card; the original
  // lifestyle photography becomes the hover / gallery images. Files: public/images/products/studio/<slug>.jpg
  const legacy = [...baseProducts.filter((p) => !brandSlugs.has(p.slug)), ...catalog.filter((p) => !seen.has(p.slug))].map((p) => ({
    ...p,
    images: [studioImage(p.slug), ...p.images.filter((src) => src !== studioImage(p.slug))],
  }))
  // Real OVER IT brand products lead the catalog and keep their own photography (no studio file exists).
  return [...overitBrandProducts, ...legacy]
})()

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug)

/** Find a sibling product with the same title but a different color (for color swatches). */
export function siblingForColor(product: Product, colorName: string): Product | undefined {
  const base = product.title.replace(/^Womens /, '')
  return products.find(
    (p) => p.color.name === colorName && p.slug !== product.slug && p.title.replace(/^Womens /, '') === base,
  )
}

export const categoryLabels: Record<Category, string> = {
  tees: 'T-Shirts',
  hoodies: 'Hoodies & Sweatshirts',
  outerwear: 'Outerwear',
  pants: 'Pants & Denim',
  sneakers: 'Footwear',
  accessories: 'Accessories',
  shirts: 'Shirts',
  knitwear: 'Knitwear',
  dresses: 'Dresses',
  home: 'Home & Objects',
  books: 'Books',
}
