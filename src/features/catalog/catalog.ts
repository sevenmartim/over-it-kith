/**
 * Session 06 — Expanded OVER IT catalog.
 *
 * 80 luxury streetwear products across outerwear, knitwear, shirting, hoodies,
 * pants, footwear and accessories. Every product is a plain `Product` (same shape as
 * src/data/products.ts) so it can be dropped into ProductCard, Collection, Product
 * pages, search and the cart without adapters.
 *
 * All photography lives in /public/images/catalog/ (1200×1500 JPEG, 4:5) and is
 * verified by `node scripts/verify-catalog-images.mjs`.
 *
 * Image paths are written as full literals on purpose so both the global
 * scripts/verify-images.mjs and the catalog verifier can statically find them.
 */
import type { Category, Gender, Product, ProductColor } from '../../data/products'

// ——— Photography (Unsplash, downloaded + verified locally) ————————————————
export const CATALOG_PHOTOS = {
  // outerwear
  motoCar: '/images/catalog/1520975661595-6453be3f7070.jpg',
  leatherBrick: '/images/catalog/1520975916090-3105956dac38.jpg',
  leatherToss: '/images/catalog/1520975867597-0af37a22e31e.jpg',
  brownLeather: '/images/catalog/1614252369475-531eba835eb1.jpg',
  tanSuede: '/images/catalog/1617114919297-3c8ddb01f599.jpg',
  tanSelvedge: '/images/catalog/1638247025967-b4e38f787b76.jpg',
  denimJacket: '/images/catalog/1551537482-f2075a1d41f2.jpg',
  darkDenimJacket: '/images/catalog/1544642899-f0d6e5f6ed6f.jpg',
  lightDenimJacket: '/images/catalog/1495105787522-5334e3ffa0ef.jpg',
  camelWalking: '/images/catalog/1559582798-678dfc71ccd8.jpg',
  camelTurtleneck: '/images/catalog/1619603364904-c0498317e145.jpg',
  yellowPuffer: '/images/catalog/1548624313-0396c75e4b1a.jpg',
  puffersRack: '/images/catalog/1601924994987-69e26d50dc26.jpg',
  womenShearling: '/images/catalog/1608063615781-e2ef8c73d114.jpg',
  woolCoatsRack: '/images/catalog/1604644401890-0bd678c83788.jpg',
  blackTechnical: '/images/catalog/1559697242-a465f2578a95.jpg',
  womanBlackJacket: '/images/catalog/1529139574466-a303027c1d8b.jpg',
  womensCheckBlazer: '/images/catalog/1608234808654-2a8875faa7fd.jpg',
  navyCheckBlazer: '/images/catalog/1592878904946-b3cd8ae243d0.jpg',
  blueCheckSuit: '/images/catalog/1594938298603-c8148c4dae35.jpg',
  blackSuitWalking: '/images/catalog/1618886614638-80e3c103d31a.jpg',
  flatlayTailoring: '/images/catalog/1593030761757-71fae45fa0e7.jpg',
  // knitwear
  greyQuarterZip: '/images/catalog/1500648767791-00dcc994a43e.jpg',
  redRollneck: '/images/catalog/1584670747417-594a9412fba5.jpg',
  mustardCardigan: '/images/catalog/1610288311735-39b7facbd095.jpg',
  flatlayCardigan: '/images/catalog/1516762689617-e1cffcef479d.jpg',
  fairIsle: '/images/catalog/1611911813383-67769b37a149.jpg',
  creamKnits: '/images/catalog/1624623278313-a930126a11c3.jpg',
  brownKnitHanger: '/images/catalog/1631541909061-71e349d1f203.jpg',
  manBlackCrewCap: '/images/catalog/1531891437562-4301cf35b7e4.jpg',
  poncho: '/images/catalog/1434389677669-e08b4cac3105.jpg',
  flatlayKnitBeanie: '/images/catalog/1556905055-8f358a7a47b2.jpg',
  // shirting
  blueOxfordMan: '/images/catalog/1604695573706-53170668f6a6.jpg',
  blueShirtSmiling: '/images/catalog/1588359348347-9bc6cbbb689e.jpg',
  whiteShirtTie: '/images/catalog/1598033129183-c4f50c736f10.jpg',
  whiteShirtHanger: '/images/catalog/1603252109303-2751441dd157.jpg',
  whiteShirtMan: '/images/catalog/1621072156002-e2fccdc0b176.jpg',
  foldedShirts: '/images/catalog/1602810316693-3667c854239a.jpg',
  twoDressShirts: '/images/catalog/1598032895397-b9472444bf93.jpg',
  navyDotShirt: '/images/catalog/1563630423918-b58f07336ac9.jpg',
  chambrayShirt: '/images/catalog/1589310243389-96a5483213a8.jpg',
  blueShirtTie: '/images/catalog/1620012253295-c15cc3e65df4.jpg',
  plaidShirt: '/images/catalog/1607345366928-199ea26cfe3e.jpg',
  buffaloFlannel: '/images/catalog/1611312449412-6cefac5dc3e4.jpg',
  whiteCampShirt: '/images/catalog/1593757147298-e064ed1419e5.jpg',
  dipDyeShirts: '/images/catalog/1626497764746-6dc36546b388.jpg',
  womenWhiteBlouse: '/images/catalog/1583846783214-7229a91b20ed.jpg',
  womenSatinBlouse: '/images/catalog/1603344797033-f0f4f587ab60.jpg',
  blackOvershirt: '/images/catalog/1507680434567-5739c80be1ac.jpg',
  // hoodies
  orangeHoodie: '/images/catalog/1509942774463-acf339cf87d5.jpg',
  whiteHoodie: '/images/catalog/1550246140-29f40b909e5a.jpg',
  pinkHoodie: '/images/catalog/1565693413579-8ff3fdc1b03b.jpg',
  oliveHoodie: '/images/catalog/1572495641004-28421ae52e52.jpg',
  brownHoodie: '/images/catalog/1578768079052-aa76e52ff62e.jpg',
  blackCrewSweat: '/images/catalog/1614975059251-992f11792b9f.jpg',
  // pants
  womenLightJeans: '/images/catalog/1475178626620-a4d074967452.jpg',
  stackedJeans: '/images/catalog/1542272604-787c3835535d.jpg',
  jeansRack: '/images/catalog/1560243563-062bfc001d68.jpg',
  jeansSneakers: '/images/catalog/1555689502-c4b22d76c56f.jpg',
  momJean: '/images/catalog/1582418702059-97ebafb35d09.jpg',
  blackTrouser: '/images/catalog/1584865288642-42078afe6942.jpg',
  denimShorts: '/images/catalog/1591195853828-11db59a44f6b.jpg',
  womenWideJean: '/images/catalog/1598554747436-c9293d6a588f.jpg',
  stripeTrouser: '/images/catalog/1509631179647-0177331693ae.jpg',
  // footwear
  brownDerby: '/images/catalog/1449505278894-297fdb3edbc1.jpg',
  monkStraps: '/images/catalog/1533867617858-e7b97e060509.jpg',
  laceBoots: '/images/catalog/1520639888713-7851133b1ed0.jpg',
  wornBoots: '/images/catalog/1605812860427-4024433a70fd.jpg',
  chelseaAnkle: '/images/catalog/1531310197839-ccf54634509e.jpg',
  darkBrownBoots: '/images/catalog/1608256246200-53e635b5b65f.jpg',
  brogueBoots: '/images/catalog/1638609348722-aa2a3a67db26.jpg',
  whiteTanSneaker: '/images/catalog/1603808033192-082d6919d3e1.jpg',
  whiteSneaker: '/images/catalog/1608231387042-66d1773070a5.jpg',
  // accessories
  sunglassesSand: '/images/catalog/1473496169904-658ba7c44d8a.jpg',
  squareSunglasses: '/images/catalog/1572635196237-14b3f281503f.jpg',
  sandCap: '/images/catalog/1575428652377-a2d80e2277fc.jpg',
  beanies: '/images/catalog/1576871337632-b9aef4c17ab9.jpg',
  canvasBackpack: '/images/catalog/1547949003-9792a18a2601.jpg',
  leatherBackpack: '/images/catalog/1622560480605-d83c853bc5c3.jpg',
  redTopHandle: '/images/catalog/1584917865442-de89df76afd3.jpg',
  crocCrossbody: '/images/catalog/1594633313593-bab3825d0caf.jpg',
  roseChrono: '/images/catalog/1522312346375-d1a52e2b99b3.jpg',
  minimalWatch: '/images/catalog/1524592094714-0f0654e20314.jpg',
  wallet: '/images/catalog/1606503825008-909a67e63c3d.jpg',
  necklaces: '/images/catalog/1590548784585-643d2b9f2925.jpg',
  pendant: '/images/catalog/1599643478518-a784e5dc4c8f.jpg',
  ring: '/images/catalog/1605100804763-247f67b3557e.jpg',
  bracelet: '/images/catalog/1611591437281-460bfbe1220a.jpg',
  jewelryPile: '/images/catalog/1606760227091-3dd870d97f1d.jpg',
  scarf: '/images/catalog/1520903920243-00d872a2d1c9.jpg',
  plaidScarfBox: '/images/catalog/1490114538077-0a7f8cb49891.jpg',
} as const

export type CatalogPhoto = keyof typeof CATALOG_PHOTOS
const P = CATALOG_PHOTOS

// ——— Shared vocab ——————————————————————————————————————————————
const APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const FOOTWEAR = ['39', '40', '41', '42', '43', '44', '45']
const WOMENS_FOOTWEAR = ['36', '37', '38', '39', '40', '41']
const WAIST = ['28', '30', '31', '32', '33', '34', '36']
const RING = ['5', '6', '7', '8', '9']
const OS = ['OS']

const C = {
  black: { name: 'Black', hex: '#111111' },
  white: { name: 'White', hex: '#FFFFFF' },
  cream: { name: 'Cream', hex: '#EDE6D6' },
  ecru: { name: 'Ecru', hex: '#E3DCCB' },
  grey: { name: 'Heather Grey', hex: '#B5B5B5' },
  charcoal: { name: 'Charcoal', hex: '#3B3B3B' },
  navy: { name: 'Navy', hex: '#1F2A44' },
  indigo: { name: 'Indigo', hex: '#2E3A5C' },
  midWash: { name: 'Mid Wash', hex: '#5F7FA6' },
  lightWash: { name: 'Light Wash', hex: '#9DB4CF' },
  sky: { name: 'Sky', hex: '#A9C4E0' },
  lilac: { name: 'Lilac', hex: '#C9C3E3' },
  camel: { name: 'Camel', hex: '#B8895A' },
  cognac: { name: 'Cognac', hex: '#8A4B26' },
  brown: { name: 'Brown', hex: '#6B4430' },
  espresso: { name: 'Espresso', hex: '#3A2618' },
  tan: { name: 'Tan', hex: '#B98B5E' },
  sand: { name: 'Sand', hex: '#D8C3A0' },
  olive: { name: 'Olive', hex: '#5B5B3A' },
  rust: { name: 'Rust', hex: '#A8593A' },
  red: { name: 'Red', hex: '#C02A2A' },
  orange: { name: 'Orange', hex: '#E9822C' },
  gold: { name: 'Gold', hex: '#E0A425' },
  mustard: { name: 'Mustard', hex: '#C9A13B' },
  pink: { name: 'Blush', hex: '#E6C3C0' },
  silver: { name: 'Silver', hex: '#C9C9CB' },
  roseGold: { name: 'Rose Gold', hex: '#D4A38C' },
  multi: { name: 'Multi', hex: 'linear-gradient(135deg,#6C8CD5,#F0A27A,#7CC6A4)' },
  plaid: { name: 'Plaid', hex: 'linear-gradient(135deg,#3E4A2E,#D9B44A)' },
  check: { name: 'Black Check', hex: 'linear-gradient(135deg,#111111,#B5B5B5)' },
} satisfies Record<string, ProductColor>

export const CATALOG_COLORS = C

// ——— Category copy ————————————————————————————————————————————————
const DETAILS: Record<Category, string[]> = {
  tees: ['Relaxed boxy fit', 'Ribbed crew neckline', 'Model is 185cm wearing size M'],
  hoodies: ['Oversized fit with dropped shoulders', 'Double-layer hood', 'Kangaroo pocket', 'Ribbed cuffs and hem', 'Tonal OVER IT embroidery'],
  outerwear: ['Regular fit — true to size', 'Horn-effect or tonal metal hardware', 'Interior welt pocket', 'Woven OVER IT label at interior'],
  pants: ['Straight relaxed leg', 'Five-pocket construction', 'Mid rise', 'Inseam 81cm on size 32'],
  sneakers: ['True to size', 'Leather-lined footbed', 'Hand-finished in Portugal', 'Packaged in OVER IT shoe bag'],
  accessories: ['Embossed OVER IT logo', 'Packaged in signature dust bag'],
  shirts: ['Regular fit', 'Mother-of-pearl buttons', 'Split yoke', 'Curved hem'],
  knitwear: ['Relaxed fit', 'Fully fashioned shoulders', 'Ribbed trims', 'Hand-finished in Portugal'],
  dresses: ['Relaxed fit', 'Midi length'],
  home: ['Handmade in Portugal', 'Each piece is unique'],
  books: ['Hardcover', 'Published by OVER IT Publishing'],
}

const FABRIC: Record<Category, string> = {
  tees: '100% combed cotton jersey, 260gsm. Machine wash cold, hang dry.',
  hoodies: '100% organic cotton loopback fleece, 480gsm. Garment dyed. Machine wash cold, do not tumble dry.',
  outerwear: 'Shell: 100% nylon with DWR finish. Lining: 100% cupro. Professional clean only.',
  pants: '100% cotton denim, 14oz. Wash cold inside out, hang dry.',
  sneakers: 'Upper: full-grain calf leather. Lining: leather. Sole: rubber. Spot clean only.',
  accessories: 'Full-grain leather and brass hardware. Spot clean.',
  shirts: '100% Egyptian cotton poplin, two-ply 120s. Machine wash 30°, iron medium heat.',
  knitwear: '70% merino wool, 30% cashmere, 12-gauge. Hand wash cold, dry flat.',
  dresses: '100% cotton. Machine wash cold.',
  home: 'Glazed stoneware. Wipe clean with a dry cloth.',
  books: 'Hardcover book. Keep away from direct sunlight.',
}

const LEAD: Record<Category, string> = {
  tees: 'An everyday staple cut from dense, garment-washed jersey.',
  hoodies: 'A heavyweight cornerstone cut from loopback fleece and garment dyed for a lived-in hand.',
  outerwear: 'A considered layer built for the coldest months, with uncompromising construction and a clean, modern line.',
  pants: 'A versatile silhouette engineered for daily wear and finished with tonal hardware.',
  sneakers: 'Constructed by hand from premium leathers on a low-profile last.',
  accessories: 'A finishing piece executed in premium materials with subtle OVER IT branding.',
  shirts: 'A wardrobe workhorse with sharp tailoring details and a relaxed, modern fit.',
  knitwear: 'A tactile knit spun from a soft, warm yarn and finished by hand.',
  dresses: 'A relaxed silhouette in a refined fabric.',
  home: 'A hand-finished object for the home, made in small batches.',
  books: 'A cloth-bound photographic book from OVER IT Publishing.',
}

// ——— Seeds ————————————————————————————————————————————————————————
type Seed = Omit<Product, 'id' | 'colors' | 'details' | 'fabric' | 'description' | 'gender'> & {
  gender?: Gender
  colors?: ProductColor[]
  details?: string[]
  fabric?: string
  description?: string
}

const seeds: Seed[] = [
  // ——— OUTERWEAR (15)
  { slug: 'oi-lambskin-moto-jacket-black', title: 'Lambskin Moto Jacket', price: 895, category: 'outerwear', color: C.black, sizes: APPAREL, soldOut: ['XS'], images: [P.motoCar, P.leatherBrick], tags: ['winter-2026', 'best-seller'], createdAt: '2026-12-10', details: ['Slim fit', 'Asymmetric two-way zip', 'Snap-down lapels', 'Zip cuffs', 'Quilted shoulder panels'], fabric: 'Shell: 100% lambskin leather, 0.8mm. Lining: 100% cupro. Specialist leather clean only.' },
  { slug: 'oi-cognac-leather-racer', title: 'Leather Racer Jacket', price: 845, category: 'outerwear', color: C.cognac, colors: [C.cognac, C.black], sizes: APPAREL, images: [P.brownLeather, P.tanSuede], tags: ['winter-2026', 'new'], createdAt: '2026-12-14', details: ['Regular fit', 'Band collar with snap tab', 'Two zip hand pockets', 'Vegetable-tanned leather softens with wear'], fabric: 'Shell: 100% vegetable-tanned calf leather. Lining: 100% cupro. Specialist leather clean only.' },
  { slug: 'oi-suede-trucker-jacket-tan', title: 'Suede Trucker Jacket', price: 695, category: 'outerwear', color: C.tan, sizes: APPAREL, images: [P.tanSuede, P.tanSelvedge], tags: ['atelier', 'winter-2026'], createdAt: '2026-11-20', fabric: 'Shell: 100% goat suede. Lining: 100% cotton twill. Specialist suede clean only.' },
  { slug: 'oi-washed-denim-jacket-indigo', title: 'Washed Denim Jacket', price: 245, category: 'outerwear', color: C.midWash, colors: [C.midWash, C.indigo], sizes: APPAREL, images: [P.denimJacket, P.darkDenimJacket], tags: ['essentials', 'best-seller'], createdAt: '2026-09-04', fabric: '100% cotton 13oz Japanese denim, stone washed. Machine wash cold inside out.' },
  { slug: 'oi-light-wash-trucker', title: 'Light Wash Trucker', price: 235, category: 'outerwear', gender: 'unisex', color: C.lightWash, sizes: APPAREL, images: [P.lightDenimJacket, P.denimJacket], tags: ['essentials'], createdAt: '2026-07-18', fabric: '100% cotton 12oz denim, bleach washed. Machine wash cold inside out.' },
  { slug: 'oi-camel-wool-overcoat', title: 'Wool Cashmere Overcoat', price: 995, category: 'outerwear', color: C.camel, sizes: APPAREL, images: [P.camelWalking, P.camelTurtleneck], tags: ['atelier', 'winter-2026', 'best-seller'], createdAt: '2026-11-02', details: ['Relaxed fit, hits below the knee', 'Notch lapel', 'Single-breasted three-button front', 'Back vent', 'Fully lined'], fabric: '90% virgin wool, 10% cashmere, 680gsm Italian melton. Lining: 100% cupro. Dry clean only.' },
  { slug: 'oi-womens-cropped-puffer-gold', title: 'Womens Cropped Puffer', price: 445, category: 'outerwear', gender: 'womens', color: C.gold, colors: [C.gold, C.black], sizes: APPAREL, images: [P.yellowPuffer, P.puffersRack], tags: ['womens-winter-2026', 'new', 'technical'], createdAt: '2026-12-15', fabric: 'Shell: 100% recycled nylon ripstop with DWR. Fill: 90/10 responsibly sourced down, 700FP. Machine wash cold, tumble dry low.' },
  { slug: 'oi-womens-shearling-aviator', title: 'Womens Shearling Aviator', price: 1295, category: 'outerwear', gender: 'womens', color: C.brown, sizes: APPAREL, soldOut: ['XS', 'XL'], images: [P.womenShearling, P.woolCoatsRack], tags: ['womens-winter-2026', 'winter-2026', 'atelier'], createdAt: '2026-11-28', fabric: '100% Spanish merino shearling, suede face. Specialist leather clean only.' },
  { slug: 'oi-boiled-wool-coat-red', title: 'Boiled Wool Car Coat', price: 645, category: 'outerwear', gender: 'unisex', color: C.red, colors: [C.red, C.navy], sizes: APPAREL, images: [P.woolCoatsRack, P.camelWalking], tags: ['winter-2026'], createdAt: '2026-10-26', fabric: '100% boiled virgin wool. Unlined. Dry clean only.' },
  { slug: 'oi-technical-shell-jacket-black', title: 'Technical Shell Jacket', price: 525, category: 'outerwear', color: C.black, sizes: APPAREL, images: [P.blackTechnical, P.puffersRack], tags: ['technical', 'new', 'winter-2026'], createdAt: '2026-12-12', details: ['Relaxed fit', 'Storm hood with laminated brim', 'Waterproof zips', 'Pit zips', 'Contrast webbing strap'], fabric: '3-layer recycled nylon, 20k/20k waterproof-breathable membrane. Fully seam sealed. Machine wash cold.' },
  { slug: 'oi-womens-oversized-blazer-black', title: 'Womens Oversized Blazer', price: 545, category: 'outerwear', gender: 'womens', color: C.black, sizes: APPAREL, images: [P.womanBlackJacket, P.womensCheckBlazer], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-08', fabric: '100% wool gabardine. Lining: 100% cupro. Dry clean only.' },
  { slug: 'oi-womens-check-blazer-grey', title: 'Womens Check Blazer', price: 565, category: 'outerwear', gender: 'womens', color: C.grey, sizes: APPAREL, images: [P.womensCheckBlazer, P.womenWhiteBlouse], tags: ['womens-winter-2026', 'atelier'], createdAt: '2026-11-15', fabric: '100% wool Prince of Wales check. Lining: 100% cupro. Dry clean only.' },
  { slug: 'oi-windowpane-blazer-navy', title: 'Windowpane Blazer', price: 695, category: 'outerwear', color: C.navy, sizes: APPAREL, images: [P.navyCheckBlazer, P.blueCheckSuit], tags: ['atelier'], createdAt: '2026-10-03', details: ['Soft-shouldered, half canvas', 'Notch lapel', 'Two-button front', 'Patch pockets', 'Double vent'], fabric: '100% Super 120s wool. Lining: 100% cupro. Dry clean only.' },
  { slug: 'oi-check-suit-jacket-blue', title: 'Prince of Wales Suit Jacket', price: 745, category: 'outerwear', color: C.indigo, sizes: APPAREL, images: [P.blueCheckSuit, P.navyCheckBlazer], tags: ['atelier', 'winter-2026'], createdAt: '2026-11-07', fabric: '100% Super 130s wool flannel. Lining: 100% cupro. Dry clean only.' },
  { slug: 'oi-tailored-blazer-black', title: 'Tailored Blazer', price: 645, category: 'outerwear', color: C.black, sizes: APPAREL, images: [P.blackSuitWalking, P.flatlayTailoring], tags: ['atelier', 'essentials'], createdAt: '2026-08-29', fabric: '98% wool, 2% elastane stretch twill. Lining: 100% cupro. Dry clean only.' },

  // ——— KNITWEAR (10)
  { slug: 'oi-merino-half-zip-grey', title: 'Merino Half Zip', price: 225, category: 'knitwear', color: C.grey, colors: [C.grey, C.navy], sizes: APPAREL, images: [P.greyQuarterZip, P.flatlayKnitBeanie], tags: ['essentials', 'best-seller'], createdAt: '2026-10-12', fabric: '100% extra-fine merino wool, 14-gauge. Hand wash cold, dry flat.' },
  { slug: 'oi-womens-cashmere-rollneck-red', title: 'Womens Cashmere Rollneck', price: 395, category: 'knitwear', gender: 'womens', color: C.red, colors: [C.red, C.cream], sizes: APPAREL, images: [P.redRollneck, P.creamKnits], tags: ['womens-winter-2026', 'new', 'winter-2026'], createdAt: '2026-12-11', fabric: '100% Mongolian cashmere, 7-gauge. Hand wash cold, dry flat.' },
  { slug: 'oi-womens-chunky-cardigan-mustard', title: 'Womens Chunky Cardigan', price: 285, category: 'knitwear', gender: 'womens', color: C.mustard, sizes: APPAREL, images: [P.mustardCardigan, P.flatlayCardigan], tags: ['womens-winter-2026', 'atelier'], createdAt: '2026-11-19', fabric: '60% alpaca, 40% merino wool, 5-gauge. Hand wash cold, dry flat.' },
  { slug: 'oi-fair-isle-crewneck', title: 'Fair Isle Crewneck', price: 265, category: 'knitwear', color: C.multi, sizes: APPAREL, images: [P.fairIsle, P.creamKnits], tags: ['winter-2026', 'new'], createdAt: '2026-12-05', fabric: '100% Shetland wool, knitted in Scotland. Hand wash cold, dry flat.' },
  { slug: 'oi-cable-knit-crewneck-cream', title: 'Cable Knit Crewneck', price: 295, category: 'knitwear', gender: 'unisex', color: C.cream, sizes: APPAREL, images: [P.creamKnits, P.flatlayCardigan], tags: ['atelier', 'best-seller', 'winter-2026'], createdAt: '2026-11-01', fabric: '80% lambswool, 20% cashmere, 5-gauge cable. Hand wash cold, dry flat.' },
  { slug: 'oi-waffle-knit-sweater-brown', title: 'Waffle Knit Sweater', price: 245, category: 'knitwear', gender: 'unisex', color: C.brown, sizes: APPAREL, images: [P.brownKnitHanger, P.creamKnits], tags: ['atelier'], createdAt: '2026-09-23' },
  { slug: 'oi-merino-crewneck-black', title: 'Merino Crewneck', price: 195, category: 'knitwear', color: C.black, colors: [C.black, C.grey], sizes: APPAREL, images: [P.leatherToss, P.manBlackCrewCap], tags: ['essentials', 'best-seller'], createdAt: '2026-08-17', fabric: '100% extra-fine merino wool, 14-gauge. Hand wash cold, dry flat.' },
  { slug: 'oi-womens-crochet-poncho-cream', title: 'Womens Crochet Poncho', price: 235, category: 'knitwear', gender: 'womens', color: C.ecru, sizes: OS, images: [P.poncho, P.flatlayCardigan], tags: ['womens-winter-2026'], createdAt: '2026-10-09', fabric: '100% organic cotton, hand crocheted. Hand wash cold, dry flat.' },
  { slug: 'oi-ribbed-crewneck-grey', title: 'Ribbed Crewneck', price: 215, category: 'knitwear', gender: 'unisex', color: C.grey, sizes: APPAREL, images: [P.flatlayKnitBeanie, P.greyQuarterZip], tags: ['essentials'], createdAt: '2026-07-22' },
  { slug: 'oi-cashmere-turtleneck-camel', title: 'Cashmere Turtleneck', price: 425, category: 'knitwear', color: C.camel, sizes: APPAREL, images: [P.camelTurtleneck, P.brownKnitHanger], tags: ['atelier', 'winter-2026', 'new'], createdAt: '2026-12-09', fabric: '100% Mongolian cashmere, 12-gauge. Hand wash cold, dry flat.' },

  // ——— SHIRTING (14)
  { slug: 'oi-oxford-shirt-sky', title: 'Oxford Button Down', price: 155, category: 'shirts', color: C.sky, colors: [C.sky, C.white], sizes: APPAREL, images: [P.blueOxfordMan, P.blueShirtSmiling], tags: ['essentials', 'best-seller'], createdAt: '2026-09-14', fabric: '100% cotton oxford cloth. Machine wash 30°, iron medium heat.' },
  { slug: 'oi-poplin-dress-shirt-white', title: 'Poplin Dress Shirt', price: 175, category: 'shirts', color: C.white, sizes: APPAREL, images: [P.whiteShirtTie, P.whiteShirtHanger], tags: ['atelier', 'essentials'], createdAt: '2026-08-11', details: ['Tailored fit', 'Spread collar with removable stays', 'Single-button barrel cuff', 'Mother-of-pearl buttons'] },
  { slug: 'oi-spread-collar-shirt-white', title: 'Spread Collar Shirt', price: 165, category: 'shirts', color: C.white, sizes: APPAREL, images: [P.whiteShirtMan, P.foldedShirts], tags: ['essentials'], createdAt: '2026-10-21' },
  { slug: 'oi-button-down-shirt-lilac', title: 'Pinpoint Button Down', price: 165, category: 'shirts', color: C.lilac, colors: [C.lilac, C.sky], sizes: APPAREL, images: [P.twoDressShirts, P.foldedShirts], tags: ['atelier', 'new'], createdAt: '2026-12-02' },
  { slug: 'oi-micro-dot-shirt-navy', title: 'Micro Dot Shirt', price: 175, category: 'shirts', color: C.navy, sizes: APPAREL, images: [P.navyDotShirt, P.foldedShirts], tags: ['new'], createdAt: '2026-12-06', fabric: '100% cotton poplin, printed in Como. Machine wash 30°.' },
  { slug: 'oi-chambray-work-shirt', title: 'Chambray Work Shirt', price: 165, category: 'shirts', color: C.sky, sizes: APPAREL, images: [P.chambrayShirt, P.blueShirtTie], tags: ['essentials'], createdAt: '2026-07-28', details: ['Regular fit', 'Twin flap chest pockets', 'Triple-needle stitching', 'Corozo buttons'], fabric: '100% cotton slub chambray. Machine wash cold.' },
  { slug: 'oi-plaid-flannel-overshirt', title: 'Plaid Flannel Overshirt', price: 195, category: 'shirts', color: C.plaid, sizes: APPAREL, images: [P.plaidShirt, P.buffaloFlannel], tags: ['winter-2026', 'new'], createdAt: '2026-12-13', fabric: '100% brushed cotton flannel, 240gsm. Machine wash cold.' },
  { slug: 'oi-buffalo-check-flannel', title: 'Buffalo Check Flannel', price: 185, category: 'shirts', gender: 'unisex', color: C.check, sizes: APPAREL, images: [P.buffaloFlannel, P.plaidShirt], tags: ['winter-2026', 'best-seller'], createdAt: '2026-11-11', fabric: '100% brushed cotton flannel, 260gsm. Machine wash cold.' },
  { slug: 'oi-linen-camp-shirt-white', title: 'Linen Camp Collar Shirt', price: 165, compareAt: 195, category: 'shirts', color: C.white, sizes: APPAREL, images: [P.whiteCampShirt, P.whiteShirtHanger], tags: ['sale'], createdAt: '2026-06-12', details: ['Boxy fit', 'Camp collar', 'Straight hem with side vents', 'Horn buttons'], fabric: '100% European linen. Machine wash cold, line dry.' },
  { slug: 'oi-dip-dye-shirt-multi', title: 'Dip Dye Poplin Shirt', price: 185, category: 'shirts', gender: 'unisex', color: C.multi, sizes: APPAREL, images: [P.dipDyeShirts, P.foldedShirts], tags: ['new'], createdAt: '2026-12-16', fabric: '100% cotton poplin, hand dip-dyed — each piece is unique. Hand wash cold.' },
  { slug: 'oi-womens-poplin-blouse-white', title: 'Womens Poplin Blouse', price: 185, category: 'shirts', gender: 'womens', color: C.white, sizes: APPAREL, images: [P.womenWhiteBlouse, P.whiteShirtHanger], tags: ['womens-winter-2026', 'essentials'], createdAt: '2026-10-30', details: ['Relaxed fit', 'Point collar', 'Double-button cuffs', 'Concealed placket'] },
  { slug: 'oi-womens-silk-blouse-cream', title: 'Womens Silk Blouse', price: 325, category: 'shirts', gender: 'womens', color: C.cream, sizes: APPAREL, images: [P.womenSatinBlouse, P.womenWhiteBlouse], tags: ['womens-winter-2026', 'atelier', 'new'], createdAt: '2026-12-04', fabric: '100% mulberry silk charmeuse, 22 momme. Dry clean only.' },
  { slug: 'oi-twill-overshirt-black', title: 'Twill Overshirt', price: 225, category: 'shirts', color: C.black, sizes: APPAREL, images: [P.blackOvershirt, P.blackSuitWalking], tags: ['essentials', 'winter-2026'], createdAt: '2026-10-15', fabric: '100% cotton heavyweight twill, 340gsm. Machine wash cold.' },
  { slug: 'oi-cutaway-collar-shirt-sky', title: 'Cutaway Collar Shirt', price: 175, category: 'shirts', color: C.sky, sizes: APPAREL, images: [P.blueShirtTie, P.blueOxfordMan], tags: ['atelier'], createdAt: '2026-09-01' },

  // ——— HOODIES & SWEATSHIRTS (7)
  { slug: 'oi-signal-hoodie-orange', title: 'Signal Hoodie', price: 185, category: 'hoodies', gender: 'unisex', color: C.orange, colors: [C.orange, C.black], sizes: APPAREL, images: [P.orangeHoodie, P.brownHoodie], tags: ['new', 'best-seller', 'winter-2026'], createdAt: '2026-12-15' },
  { slug: 'oi-heavyweight-hoodie-white', title: 'Heavyweight Hoodie', price: 175, category: 'hoodies', color: C.white, colors: [C.white, C.olive], sizes: APPAREL, images: [P.whiteHoodie, P.oliveHoodie], tags: ['essentials', 'best-seller'], createdAt: '2026-08-24' },
  { slug: 'oi-womens-oversized-hoodie-pink', title: 'Womens Oversized Hoodie', price: 175, category: 'hoodies', gender: 'womens', color: C.pink, sizes: APPAREL, images: [P.pinkHoodie, P.whiteHoodie], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-07' },
  { slug: 'oi-fleece-hoodie-olive', title: 'Fleece Hoodie', price: 175, category: 'hoodies', color: C.olive, colors: [C.olive, C.white], sizes: APPAREL, images: [P.oliveHoodie, P.manBlackCrewCap], tags: ['essentials'], createdAt: '2026-09-30' },
  { slug: 'oi-brushed-hoodie-rust', title: 'Brushed Back Hoodie', price: 195, category: 'hoodies', color: C.rust, sizes: APPAREL, soldOut: ['XS', 'S'], images: [P.brownHoodie, P.orangeHoodie], tags: ['winter-2026', 'atelier'], createdAt: '2026-11-24', fabric: '100% cotton brushed-back fleece, 520gsm. Machine wash cold.' },
  { slug: 'oi-embroidered-crewneck-black', title: 'Embroidered Crewneck', price: 165, category: 'hoodies', color: C.black, sizes: APPAREL, images: [P.blackCrewSweat, P.manBlackCrewCap], tags: ['new'], createdAt: '2026-12-03', details: ['Boxy fit', 'Chain-stitch embroidery at chest', 'Contrast tipped hem', 'Ribbed cuffs and hem'] },
  { slug: 'oi-loopback-crewneck-charcoal', title: 'Loopback Crewneck', price: 155, category: 'hoodies', gender: 'unisex', color: C.charcoal, sizes: APPAREL, images: [P.manBlackCrewCap, P.blackCrewSweat], tags: ['essentials'], createdAt: '2026-07-14' },

  // ——— PANTS & DENIM (9)
  { slug: 'oi-womens-straight-jean-light', title: 'Womens Straight Jean', price: 195, category: 'pants', gender: 'womens', color: C.lightWash, sizes: WAIST, images: [P.womenLightJeans, P.jeansRack], tags: ['essentials', 'best-seller'], createdAt: '2026-09-08' },
  { slug: 'oi-rigid-denim-indigo', title: 'Rigid Denim', price: 215, category: 'pants', color: C.indigo, colors: [C.indigo, C.black], sizes: WAIST, images: [P.stackedJeans, P.jeansRack], tags: ['atelier', 'essentials'], createdAt: '2026-08-05', fabric: '100% cotton 14.5oz unsanforized denim. Soak before first wear; wash sparingly.' },
  { slug: 'oi-slim-jean-mid-wash', title: 'Slim Tapered Jean', price: 195, category: 'pants', color: C.midWash, sizes: WAIST, images: [P.jeansSneakers, P.stackedJeans], tags: ['best-seller'], createdAt: '2026-10-17' },
  { slug: 'oi-womens-mom-jean', title: 'Womens Mom Jean', price: 185, category: 'pants', gender: 'womens', color: C.midWash, sizes: WAIST, images: [P.momJean, P.womenLightJeans], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-01', details: ['High rise', 'Tapered leg', 'Button fly', 'Inseam 71cm on size 28'] },
  { slug: 'oi-pleated-trouser-black', title: 'Pleated Wool Trouser', price: 265, category: 'pants', color: C.black, sizes: WAIST, images: [P.blackTrouser, P.blackSuitWalking], tags: ['atelier', 'new'], createdAt: '2026-12-10', details: ['Relaxed tapered leg', 'Single forward pleat', 'Side adjusters', 'Cropped hem'], fabric: '100% wool tropical, 260gsm. Dry clean only.' },
  { slug: 'oi-womens-cutoff-short-light', title: 'Womens Cutoff Short', price: 95, compareAt: 135, category: 'pants', gender: 'womens', color: C.lightWash, sizes: WAIST, images: [P.denimShorts, P.jeansRack], tags: ['sale'], createdAt: '2026-06-03' },
  { slug: 'oi-womens-wide-leg-jean', title: 'Womens Wide Leg Jean', price: 215, category: 'pants', gender: 'womens', color: C.midWash, sizes: WAIST, images: [P.womenWideJean, P.womenLightJeans], tags: ['womens-winter-2026', 'best-seller'], createdAt: '2026-11-13', details: ['High rise', 'Wide leg', 'Raw hem', 'Inseam 82cm on size 28'] },
  { slug: 'oi-womens-stripe-trouser', title: 'Womens Stripe Trouser', price: 245, category: 'pants', gender: 'womens', color: C.check, sizes: APPAREL, images: [P.stripeTrouser, P.womenWideJean], tags: ['womens-winter-2026'], createdAt: '2026-10-24', fabric: '64% polyester, 34% viscose, 2% elastane. Machine wash cold.' },
  { slug: 'oi-selvedge-denim-dark', title: 'Selvedge Denim', price: 245, category: 'pants', color: C.indigo, sizes: WAIST, images: [P.tanSelvedge, P.flatlayTailoring], tags: ['atelier', 'best-seller'], createdAt: '2026-09-19', fabric: '100% cotton 15oz Okayama selvedge denim. Wash sparingly, inside out.' },

  // ——— FOOTWEAR (9)
  { slug: 'oi-calf-derby-cognac', title: 'Calf Leather Derby', price: 395, category: 'sneakers', color: C.cognac, sizes: FOOTWEAR, images: [P.brownDerby, P.monkStraps], tags: ['atelier', 'best-seller'], createdAt: '2026-09-11', details: ['True to size', 'Blake-stitched leather sole', 'Plain toe', 'Hand-burnished finish'], fabric: 'Upper: full-grain calf leather. Lining: calf leather. Sole: leather with rubber heel. Polish regularly.' },
  { slug: 'oi-double-monk-strap-brown', title: 'Double Monk Strap', price: 445, category: 'sneakers', color: C.brown, sizes: FOOTWEAR, images: [P.monkStraps, P.brownDerby], tags: ['atelier'], createdAt: '2026-10-06', fabric: 'Upper: full-grain calf leather with brass buckles. Sole: Goodyear-welted leather. Polish regularly.' },
  { slug: 'oi-lace-up-work-boot-wheat', title: 'Lace-Up Work Boot', price: 365, category: 'sneakers', color: C.camel, sizes: FOOTWEAR, images: [P.laceBoots, P.wornBoots], tags: ['winter-2026', 'best-seller'], createdAt: '2026-11-05', details: ['True to size', 'Goodyear welt', 'Speed hooks', 'Lug rubber outsole'], fabric: 'Upper: waxed nubuck. Lining: leather. Sole: rubber lug. Brush clean, re-wax as needed.' },
  { slug: 'oi-womens-chelsea-boot-cognac', title: 'Womens Leather Ankle Boot', price: 395, category: 'sneakers', gender: 'womens', color: C.cognac, sizes: WOMENS_FOOTWEAR, images: [P.chelseaAnkle, P.flatlayCardigan], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-09', fabric: 'Upper: full-grain calf leather. Lining: leather. Sole: leather with rubber topy. Polish regularly.' },
  { slug: 'oi-cap-toe-boot-espresso', title: 'Cap Toe Boot', price: 425, category: 'sneakers', color: C.espresso, sizes: FOOTWEAR, soldOut: ['39', '45'], images: [P.darkBrownBoots, P.wornBoots], tags: ['atelier', 'winter-2026'], createdAt: '2026-11-22', fabric: 'Upper: Horween Chromexcel leather. Sole: Goodyear-welted Vibram. Condition regularly.' },
  { slug: 'oi-brogue-boot-tan', title: 'Brogue Boot', price: 465, category: 'sneakers', color: C.tan, sizes: FOOTWEAR, images: [P.brogueBoots, P.darkBrownBoots], tags: ['atelier', 'new'], createdAt: '2026-12-11', fabric: 'Upper: hand-antiqued calf leather. Sole: Goodyear-welted double leather. Polish regularly.' },
  { slug: 'oi-court-sneaker-white-tan', title: 'Court Sneaker', price: 285, category: 'sneakers', gender: 'unisex', color: C.white, colors: [C.white, C.tan], sizes: FOOTWEAR, images: [P.whiteTanSneaker, P.whiteSneaker], tags: ['new', 'best-seller'], createdAt: '2026-12-14' },
  { slug: 'oi-leather-court-low-white', title: 'Leather Court Low', price: 245, category: 'sneakers', gender: 'unisex', color: C.white, sizes: FOOTWEAR, images: [P.whiteSneaker, P.whiteTanSneaker], tags: ['essentials'], createdAt: '2026-08-20' },
  { slug: 'oi-field-boot-olive', title: 'Field Boot', price: 345, compareAt: 395, category: 'sneakers', color: C.olive, sizes: FOOTWEAR, images: [P.wornBoots, P.laceBoots], tags: ['sale', 'technical'], createdAt: '2026-06-22', fabric: 'Upper: waterproof suede and nylon. Lining: Gore-Tex. Sole: rubber lug. Brush clean.' },

  // ——— ACCESSORIES (15)
  { slug: 'oi-acetate-sunglasses-black', title: 'Acetate Round Sunglasses', price: 245, category: 'accessories', subcategory: 'eyewear', gender: 'unisex', color: C.black, sizes: OS, images: [P.sunglassesSand, P.squareSunglasses], tags: ['new'], createdAt: '2026-12-02', details: ['Handmade Italian acetate', 'CR-39 lenses with 100% UV protection', '5-barrel hinges', 'Includes leather case'], fabric: 'Frame: Mazzucchelli acetate. Lenses: CR-39.' },
  { slug: 'oi-square-sunglasses-black', title: 'Square Sunglasses', price: 225, category: 'accessories', subcategory: 'eyewear', gender: 'unisex', color: C.black, sizes: OS, images: [P.squareSunglasses, P.sunglassesSand], tags: ['essentials'], createdAt: '2026-08-15', fabric: 'Frame: Italian acetate. Lenses: polarised CR-39.' },
  { slug: 'oi-embroidered-cap-sand', title: 'Embroidered Six-Panel Cap', price: 65, category: 'accessories', subcategory: 'headwear', gender: 'unisex', color: C.sand, sizes: OS, images: [P.sandCap, P.beanies], tags: ['new', 'best-seller'], createdAt: '2026-11-29', fabric: '100% cotton twill. Adjustable leather strap with brass clasp. Spot clean.' },
  { slug: 'oi-ribbed-beanie', title: 'Ribbed Merino Beanie', price: 75, category: 'accessories', subcategory: 'headwear', gender: 'unisex', color: C.multi, colors: [C.charcoal, C.pink, C.gold], sizes: OS, images: [P.beanies, P.flatlayKnitBeanie], tags: ['winter-2026', 'essentials', 'best-seller'], createdAt: '2026-10-28', fabric: '100% merino wool, 2×2 rib. Hand wash cold.' },
  { slug: 'oi-canvas-rucksack-charcoal', title: 'Waxed Canvas Rucksack', price: 285, category: 'accessories', subcategory: 'bags', gender: 'unisex', color: C.charcoal, sizes: OS, images: [P.canvasBackpack, P.leatherBackpack], tags: ['technical', 'new'], createdAt: '2026-12-05', details: ['Padded 16" laptop sleeve', 'Leather straps and trims', 'Magnetic flap closure', '22L capacity'], fabric: 'Body: waxed cotton canvas. Trims: vegetable-tanned leather. Spot clean.' },
  { slug: 'oi-leather-backpack-rose', title: 'Leather Backpack', price: 545, category: 'accessories', subcategory: 'bags', gender: 'unisex', color: C.rust, sizes: OS, images: [P.leatherBackpack, P.canvasBackpack], tags: ['atelier'], createdAt: '2026-09-26', fabric: 'Body: pull-up oil-tanned leather. Lining: cotton twill. Condition regularly.' },
  { slug: 'oi-womens-top-handle-bag-red', title: 'Womens Top Handle Bag', price: 695, category: 'accessories', subcategory: 'bags', gender: 'womens', color: C.red, sizes: OS, images: [P.redTopHandle, P.crocCrossbody], tags: ['womens-winter-2026', 'new', 'atelier'], createdAt: '2026-12-12', fabric: 'Body: polished calf leather. Hardware: palladium-plated brass. Spot clean.' },
  { slug: 'oi-womens-croc-crossbody-brown', title: 'Womens Croc Crossbody', price: 495, category: 'accessories', subcategory: 'bags', gender: 'womens', color: C.brown, sizes: OS, images: [P.crocCrossbody, P.redTopHandle], tags: ['womens-winter-2026', 'best-seller'], createdAt: '2026-11-09', fabric: 'Body: croc-embossed calf leather. Lining: suede. Spot clean.' },
  { slug: 'oi-chronograph-rose-gold', title: 'Chronograph Watch', price: 695, category: 'accessories', subcategory: 'watches', gender: 'unisex', color: C.roseGold, sizes: OS, images: [P.roseChrono, P.minimalWatch], tags: ['atelier', 'new'], createdAt: '2026-12-08', details: ['40mm 316L steel case, rose gold PVD', 'Swiss quartz chronograph movement', 'Sapphire crystal', '50m water resistance', 'Alligator-embossed leather strap'], fabric: 'Case: 316L stainless steel. Strap: calf leather.' },
  { slug: 'oi-minimal-watch-tan', title: 'Minimal Dress Watch', price: 345, category: 'accessories', subcategory: 'watches', gender: 'unisex', color: C.tan, sizes: OS, images: [P.minimalWatch, P.roseChrono], tags: ['essentials'], createdAt: '2026-08-02', fabric: 'Case: 36mm 316L stainless steel. Crystal: sapphire. Strap: suede.' },
  { slug: 'oi-leather-billfold-brown', title: 'Leather Billfold', price: 145, category: 'accessories', subcategory: 'leather-goods', gender: 'unisex', color: C.brown, sizes: OS, images: [P.wallet, P.leatherBackpack], tags: ['essentials', 'best-seller'], createdAt: '2026-07-09', fabric: 'Full-grain vegetable-tanned leather, hand-stitched edges. Condition occasionally.' },
  { slug: 'oi-layered-chain-necklace-gold', title: 'Layered Chain Necklace', price: 225, category: 'accessories', gender: 'womens', color: C.gold, sizes: OS, images: [P.necklaces, P.jewelryPile], tags: ['womens-winter-2026', 'new'], createdAt: '2026-12-10', details: ['Two strands: 40cm and 45cm', 'Lobster clasp', 'Hypoallergenic'], fabric: '18k gold vermeil on 925 sterling silver. Store dry; avoid perfume.' },
  { slug: 'oi-crescent-pendant-gold', title: 'Crescent Pendant', price: 195, category: 'accessories', gender: 'unisex', color: C.gold, sizes: OS, images: [P.pendant, P.necklaces], tags: ['atelier'], createdAt: '2026-10-14', fabric: '18k gold vermeil on 925 sterling silver with cubic zirconia. Store dry.' },
  { slug: 'oi-pave-ring-silver', title: 'Pavé Halo Ring', price: 275, category: 'accessories', gender: 'womens', color: C.silver, sizes: RING, images: [P.ring, P.jewelryPile], tags: ['atelier', 'womens-winter-2026'], createdAt: '2026-11-17', fabric: '925 sterling silver with rose gold accents and cubic zirconia. Polish with cloth.' },
  { slug: 'oi-infinity-bracelet-rose-gold', title: 'Infinity Link Bracelet', price: 185, category: 'accessories', gender: 'womens', color: C.roseGold, sizes: OS, images: [P.bracelet, P.jewelryPile], tags: ['new'], createdAt: '2026-12-01', fabric: '14k rose gold vermeil on 925 sterling silver with pavé stones.' },
  { slug: 'oi-plaid-wool-scarf', title: 'Plaid Lambswool Scarf', price: 125, category: 'accessories', gender: 'unisex', color: C.plaid, sizes: OS, images: [P.scarf, P.plaidScarfBox], tags: ['winter-2026', 'best-seller'], createdAt: '2026-11-03', details: ['190 × 30cm', 'Fringed ends', 'Woven in Scotland'], fabric: '100% lambswool. Dry clean or hand wash cold.' },
]

function describe(s: Seed, gender: Gender): string {
  const line = s.tags.includes('atelier')
    ? 'the OVER IT Atelier line'
    : s.tags.includes('womens-winter-2026')
      ? 'OVER IT Womens Winter 2026'
      : s.tags.includes('winter-2026')
        ? 'OVER IT Winter 2026'
        : s.tags.includes('technical')
          ? 'OVER IT Technical'
          : 'OVER IT'
  const who = gender === 'mens' ? 'mens' : gender
  return `${LEAD[s.category]} The ${s.title} arrives in ${s.color.name.toLowerCase()} as part of the ${who} offering from ${line}.`
}

/** The expanded catalog. IDs are `c001…` so they never collide with base `p001…` products. */
export const catalog: Product[] = seeds.map((s, i) => {
  const gender = s.gender ?? 'mens'
  return {
    ...s,
    id: `c${String(i + 1).padStart(3, '0')}`,
    gender,
    colors: s.colors ?? [s.color],
    details: s.details ?? DETAILS[s.category],
    fabric: s.fabric ?? FABRIC[s.category],
    description: s.description ?? describe(s, gender),
    tags: s.tags.includes('catalog') ? s.tags : [...s.tags, 'catalog'],
  }
})

// ——— Sections / helpers ——————————————————————————————————————————
export type CatalogSectionId = 'outerwear' | 'knitwear' | 'shirting' | 'hoodies' | 'pants' | 'footwear' | 'accessories'

export interface CatalogSection {
  id: CatalogSectionId
  label: string
  category: Category
}

export const CATALOG_SECTIONS: CatalogSection[] = [
  { id: 'outerwear', label: 'Outerwear', category: 'outerwear' },
  { id: 'knitwear', label: 'Knitwear', category: 'knitwear' },
  { id: 'shirting', label: 'Shirting', category: 'shirts' },
  { id: 'hoodies', label: 'Hoodies & Sweatshirts', category: 'hoodies' },
  { id: 'pants', label: 'Pants & Denim', category: 'pants' },
  { id: 'footwear', label: 'Footwear', category: 'sneakers' },
  { id: 'accessories', label: 'Accessories', category: 'accessories' },
]

export const catalogBySlug = (slug: string): Product | undefined => catalog.find((p) => p.slug === slug)

export const catalogByCategory = (category: Category): Product[] => catalog.filter((p) => p.category === category)

export const catalogBySection = (id: CatalogSectionId): Product[] => {
  const section = CATALOG_SECTIONS.find((s) => s.id === id)
  return section ? catalogByCategory(section.category) : []
}

/** Every image path referenced by the catalog (deduped). Used by the verifier + preloading. */
export const catalogImages: string[] = Array.from(new Set(catalog.flatMap((p) => p.images)))

/**
 * Base products + catalog (de-duplicated by slug, base wins). Since Session 20 the merge lives in
 * `src/data/products.ts` (`products`), so these are live re-exports of the single source of truth.
 * (Re-exported rather than imported to avoid a runtime circular import.)
 */
export { products as allProducts, productBySlug as findAnyProductBySlug } from '../../data/products'

export default catalog
