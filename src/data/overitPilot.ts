import type { Product } from './products'
import { assetUrl } from '../utils/assetUrl'

/*
 * OVER IT PILOT — Winter 2026 pilot catalogue (48 pieces, 129 colourways incl. originals).
 * One Product per colour VARIANT. Variants of a piece share `title` and `group`
 * (e.g. 'pilot-43'); siblingForColor() matches by group + colour name, and listing views show
 * only the first (original) variant of each group via isListingPrimary() in ./products.
 * Images: public/images/pilot/<folder>/(cores/<colour>/)a_produto.jpg (white packshot), b/c model shots.
 *
 * Generated from the pilot staging JSON — only `import type` from './products' (no runtime cycle).
 */

const APPAREL = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const WAIST = ['28', '30', '32', '34', '36']
const SNEAKER = ['36', '37', '38', '39', '40', '41', '42', '43', '44', '45']
const PUMP = ['35', '36', '37', '38', '39', '40', '41']
const OS = ['OS']
const CREATED = '2026-12-17'

interface PieceVariant {
  colorName: string
  hex: string
  slug: string
  /** Already resolved through assetUrl() (base-prefixed at build time by vite.config prefixAssetLiterals). */
  images: string[]
}

interface Piece {
  group: string
  title: string
  price: number
  category: Product['category']
  subcategory?: Product['subcategory']
  gender: Product['gender']
  sizes: string[]
  description: string
  fabric: string
  details: string[]
  variants: PieceVariant[]
}

const pieces: Piece[] = [
  {
    group: 'pilot-01', title: 'OVER IT Shearling Aviator Jacket', price: 895, category: 'outerwear', gender: 'unisex', sizes: APPAREL,
    description: 'Shearling-collared aviator jacket in brushed suede-effect leather, finished with the OVER IT eye.',
    fabric: 'Suede-effect leather shell, shearling collar and lining.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Brown', hex: '#513324', slug: 'over-it-shearling-aviator-jacket-brown', images: [assetUrl('/images/pilot/01_casaco-shearling-castanho/a_produto.jpg'), assetUrl('/images/pilot/01_casaco-shearling-castanho/b_modelo.jpg'), assetUrl('/images/pilot/01_casaco-shearling-castanho/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#4A1F21', slug: 'over-it-shearling-aviator-jacket-bordeaux', images: [assetUrl('/images/pilot/01_casaco-shearling-castanho/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#564435,#251912,#E4D2C5)', slug: 'over-it-shearling-aviator-jacket-multi', images: [assetUrl('/images/pilot/01_casaco-shearling-castanho/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#56523F', slug: 'over-it-shearling-aviator-jacket-olive', images: [assetUrl('/images/pilot/01_casaco-shearling-castanho/cores/verde-oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-02', title: 'OVER IT Denim Trucker Jacket', price: 245, category: 'outerwear', gender: 'mens', sizes: APPAREL,
    description: 'Classic trucker jacket in rigid indigo denim with the woven OVER IT sleeve plate.',
    fabric: '100% cotton denim, 13oz.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Indigo', hex: '#2B446A', slug: 'over-it-denim-trucker-jacket-indigo', images: [assetUrl('/images/pilot/02_casaco-ganga/a_produto.jpg'), assetUrl('/images/pilot/02_casaco-ganga/b_modelo.jpg'), assetUrl('/images/pilot/02_casaco-ganga/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-03', title: 'OVER IT Harrington Jacket', price: 295, category: 'outerwear', gender: 'unisex', sizes: APPAREL,
    description: 'Clean zip-front Harrington in black cotton twill with the OVER IT sleeve plate.',
    fabric: 'Cotton twill shell, lightweight lining.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black', hex: '#20201F', slug: 'over-it-harrington-jacket-black', images: [assetUrl('/images/pilot/03_blusao-preto/a_produto.jpg'), assetUrl('/images/pilot/03_blusao-preto/b_modelo.jpg'), assetUrl('/images/pilot/03_blusao-preto/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-04', title: 'OVER IT Quilted Puffer Jacket', price: 385, category: 'outerwear', gender: 'unisex', sizes: APPAREL,
    description: 'Boxy quilted puffer in deep navy, insulated for winter with the OVER IT eye.',
    fabric: 'Recycled nylon shell, synthetic down fill.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy', hex: '#2A2C3A', slug: 'over-it-quilted-puffer-jacket-navy', images: [assetUrl('/images/pilot/04_puffer-azul-marinho/a_produto.jpg'), assetUrl('/images/pilot/04_puffer-azul-marinho/b_modelo.jpg'), assetUrl('/images/pilot/04_puffer-azul-marinho/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-05', title: 'OVER IT Striped Chunky Zip Cardigan', price: 265, category: 'knitwear', gender: 'unisex', sizes: APPAREL,
    description: 'Chunky zip cardigan with bold contrast stripes and the OVER IT eye.',
    fabric: 'Wool blend chunky knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black Stripe', hex: '#131315', slug: 'over-it-striped-chunky-zip-cardigan-black-stripe', images: [assetUrl('/images/pilot/05_casaco-malha-riscas/a_produto.jpg'), assetUrl('/images/pilot/05_casaco-malha-riscas/b_modelo.jpg'), assetUrl('/images/pilot/05_casaco-malha-riscas/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-06', title: 'OVER IT Utility Nylon Backpack', price: 285, category: 'accessories', subcategory: 'bags', gender: 'unisex', sizes: OS,
    description: 'Structured nylon backpack with buckled flap and the OVER IT eye plate.',
    fabric: 'Recycled technical nylon, webbing straps.',
    details: ['Adjustable padded straps', 'Lined interior with inner pocket', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black', hex: '#202020', slug: 'over-it-utility-nylon-backpack-black', images: [assetUrl('/images/pilot/06_mochila-nylon-preta-a/a_produto.jpg'), assetUrl('/images/pilot/06_mochila-nylon-preta-a/b_modelo.jpg'), assetUrl('/images/pilot/06_mochila-nylon-preta-a/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-07', title: 'OVER IT Cargo Nylon Backpack', price: 325, category: 'accessories', subcategory: 'bags', gender: 'unisex', sizes: OS,
    description: 'Multi-pocket cargo backpack in black nylon with the OVER IT eye plate.',
    fabric: 'Recycled technical nylon, webbing straps.',
    details: ['Adjustable padded straps', 'Lined interior with inner pocket', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black', hex: '#1F2021', slug: 'over-it-cargo-nylon-backpack-black', images: [assetUrl('/images/pilot/07_mochila-nylon-preta-b/a_produto.jpg'), assetUrl('/images/pilot/07_mochila-nylon-preta-b/b_modelo.jpg'), assetUrl('/images/pilot/07_mochila-nylon-preta-b/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-08', title: 'OVER IT Knit Polo', price: 165, category: 'knitwear', gender: 'womens', sizes: APPAREL,
    description: 'Fine-gauge knit polo with ribbed trims and the embroidered OVER IT eye.',
    fabric: 'Merino wool blend fine knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Red', hex: '#BC0516', slug: 'over-it-knit-polo-red', images: [assetUrl('/images/pilot/08_polo-malha-vermelho/a_produto.jpg'), assetUrl('/images/pilot/08_polo-malha-vermelho/b_modelo.jpg'), assetUrl('/images/pilot/08_polo-malha-vermelho/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#492B20', slug: 'over-it-knit-polo-chocolate', images: [assetUrl('/images/pilot/08_polo-malha-vermelho/cores/castanho-chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#5A2822,#564E35,#D1C5BF)', slug: 'over-it-knit-polo-multi', images: [assetUrl('/images/pilot/08_polo-malha-vermelho/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Bottle Green', hex: '#1C3B2C', slug: 'over-it-knit-polo-bottle-green', images: [assetUrl('/images/pilot/08_polo-malha-vermelho/cores/verde-garrafa/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-09', title: 'OVER IT Eye Tee', price: 75, category: 'tees', gender: 'womens', sizes: APPAREL,
    description: 'Heavyweight boxy tee with the embroidered OVER IT eye on the chest.',
    fabric: '100% organic cotton jersey, 240gsm.',
    details: ['Boxy fit with dropped shoulders', 'Ribbed crew neckline', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-eye-tee-white', images: [assetUrl('/images/pilot/09_tshirt-branca/a_produto.jpg'), assetUrl('/images/pilot/09_tshirt-branca/b_modelo.jpg'), assetUrl('/images/pilot/09_tshirt-branca/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#792B38', slug: 'over-it-eye-tee-bordeaux', images: [assetUrl('/images/pilot/09_tshirt-branca/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#725344', slug: 'over-it-eye-tee-chocolate', images: [assetUrl('/images/pilot/09_tshirt-branca/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#8E896B,#F7EFE2,#983A44)', slug: 'over-it-eye-tee-multi', images: [assetUrl('/images/pilot/09_tshirt-branca/cores/multicolor/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-10', title: 'OVER IT Shearling Collar Suede Jacket', price: 695, category: 'outerwear', gender: 'unisex', sizes: APPAREL,
    description: 'Suede bomber with a plush shearling collar and the OVER IT sleeve plate.',
    fabric: 'Suede shell, shearling collar.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Camel', hex: '#865930', slug: 'over-it-shearling-collar-suede-jacket-camel', images: [assetUrl('/images/pilot/10_casaco-camel-gola-shearling/a_produto.jpg'), assetUrl('/images/pilot/10_casaco-camel-gola-shearling/b_modelo.jpg'), assetUrl('/images/pilot/10_casaco-camel-gola-shearling/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-11', title: 'OVER IT Suede Overshirt', price: 425, category: 'outerwear', gender: 'mens', sizes: APPAREL,
    description: 'Relaxed suede overshirt with chest pockets and the OVER IT sleeve plate.',
    fabric: 'Suede leather.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Tan', hex: '#C49A6D', slug: 'over-it-suede-overshirt-tan', images: [assetUrl('/images/pilot/11_sobrecamisa-camurca/a_produto.jpg'), assetUrl('/images/pilot/11_sobrecamisa-camurca/b_modelo.jpg'), assetUrl('/images/pilot/11_sobrecamisa-camurca/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-12', title: 'OVER IT Essential Tee', price: 70, category: 'tees', gender: 'unisex', sizes: APPAREL,
    description: 'Soft heavyweight tee in cream with a small embroidered OVER IT eye.',
    fabric: '100% organic cotton jersey, 240gsm.',
    details: ['Boxy fit with dropped shoulders', 'Ribbed crew neckline', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Cream', hex: '#F9F3E5', slug: 'over-it-essential-tee-cream', images: [assetUrl('/images/pilot/12_tshirt-creme/a_produto.jpg'), assetUrl('/images/pilot/12_tshirt-creme/b_modelo.jpg'), assetUrl('/images/pilot/12_tshirt-creme/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-13', title: 'OVER IT Hooded Anorak', price: 325, category: 'outerwear', gender: 'unisex', sizes: APPAREL,
    description: 'Pull-on hooded anorak with drawcord and the OVER IT sleeve plate.',
    fabric: 'Cotton-nylon blend, water-repellent finish.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Beige', hex: '#D9B588', slug: 'over-it-hooded-anorak-beige', images: [assetUrl('/images/pilot/13_anorak-bege-capuz/a_produto.jpg'), assetUrl('/images/pilot/13_anorak-bege-capuz/b_modelo.jpg'), assetUrl('/images/pilot/13_anorak-bege-capuz/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-14', title: 'OVER IT Knit Cardigan', price: 225, category: 'knitwear', gender: 'unisex', sizes: APPAREL,
    description: 'V-neck button cardigan with a tonal embroidered OVER IT eye.',
    fabric: 'Wool blend knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black', hex: '#161719', slug: 'over-it-knit-cardigan-black', images: [assetUrl('/images/pilot/14_casaco-malha-preto/a_produto.jpg'), assetUrl('/images/pilot/14_casaco-malha-preto/b_modelo.jpg'), assetUrl('/images/pilot/14_casaco-malha-preto/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-15', title: 'OVER IT Knit Cardigan', price: 225, category: 'knitwear', gender: 'unisex', sizes: APPAREL,
    description: 'V-neck button cardigan with a tonal embroidered OVER IT eye.',
    fabric: 'Wool blend knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Cream', hex: '#FAF1E3', slug: 'over-it-knit-cardigan-cream', images: [assetUrl('/images/pilot/15_casaco-malha-creme/a_produto.jpg'), assetUrl('/images/pilot/15_casaco-malha-creme/b_modelo.jpg'), assetUrl('/images/pilot/15_casaco-malha-creme/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-16', title: 'OVER IT Oxford Shirt', price: 155, category: 'shirts', gender: 'unisex', sizes: APPAREL,
    description: 'Classic button-down oxford shirt with the embroidered OVER IT eye.',
    fabric: '100% cotton oxford.',
    details: ['Relaxed fit', 'Button front, curved hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Blue', hex: '#517CB8', slug: 'over-it-oxford-shirt-blue', images: [assetUrl('/images/pilot/16_camisa-azul/a_produto.jpg'), assetUrl('/images/pilot/16_camisa-azul/b_modelo.jpg'), assetUrl('/images/pilot/16_camisa-azul/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#7B5252', slug: 'over-it-oxford-shirt-bordeaux', images: [assetUrl('/images/pilot/16_camisa-azul/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#756557', slug: 'over-it-oxford-shirt-chocolate', images: [assetUrl('/images/pilot/16_camisa-azul/cores/castanho-chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#715354,#886D69,#C1B19E)', slug: 'over-it-oxford-shirt-multi', images: [assetUrl('/images/pilot/16_camisa-azul/cores/multicolor/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-19', title: 'OVER IT Patch Overshirt', price: 195, category: 'shirts', gender: 'mens', sizes: APPAREL,
    description: 'Cotton overshirt with the OVER IT eye patch on the sleeve.',
    fabric: '100% cotton twill.',
    details: ['Relaxed fit', 'Button front, curved hem', 'OVER IT eye patch', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy', hex: '#1B2A41', slug: 'over-it-patch-overshirt-navy', images: [assetUrl('/images/pilot/19_blue-cotton-overshirt-with-patch/a_produto.jpg'), assetUrl('/images/pilot/19_blue-cotton-overshirt-with-patch/b_modelo.jpg'), assetUrl('/images/pilot/19_blue-cotton-overshirt-with-patch/c_modelo.jpg')] },
      { colorName: 'Ecru', hex: '#EDE9DE', slug: 'over-it-patch-overshirt-ecru', images: [assetUrl('/images/pilot/19_blue-cotton-overshirt-with-patch/cores/ecru/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#192840,#504339,#C6BEB3)', slug: 'over-it-patch-overshirt-multi', images: [assetUrl('/images/pilot/19_blue-cotton-overshirt-with-patch/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Black', hex: '#28292D', slug: 'over-it-patch-overshirt-black', images: [assetUrl('/images/pilot/19_blue-cotton-overshirt-with-patch/cores/preto/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-20', title: 'OVER IT Goat Embroidery Sweater', price: 245, category: 'knitwear', gender: 'mens', sizes: APPAREL,
    description: 'Crewneck wool sweater with an embroidered goat scene and the OVER IT eye.',
    fabric: 'Wool knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Beige', hex: '#F1DAAF', slug: 'over-it-goat-embroidery-sweater-beige', images: [assetUrl('/images/pilot/20_beige-wool-sweater-with-goat-embroidery/a_produto.jpg'), assetUrl('/images/pilot/20_beige-wool-sweater-with-goat-embroidery/b_modelo.jpg'), assetUrl('/images/pilot/20_beige-wool-sweater-with-goat-embroidery/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-21', title: 'OVER IT Jacquard Goat Sweater', price: 265, category: 'knitwear', gender: 'mens', sizes: APPAREL,
    description: 'Multicolour jacquard crewneck with goat motif and the OVER IT eye.',
    fabric: 'Wool jacquard knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#486837,#AEBBC3,#DED3BA)', slug: 'over-it-jacquard-goat-sweater-multi', images: [assetUrl('/images/pilot/21_multicolor-jacquard-sweater-with-goat-embroidery/a_produto.jpg'), assetUrl('/images/pilot/21_multicolor-jacquard-sweater-with-goat-embroidery/b_modelo.jpg'), assetUrl('/images/pilot/21_multicolor-jacquard-sweater-with-goat-embroidery/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-23', title: 'OVER IT Sailor Pompom Beanie', price: 75, category: 'accessories', subcategory: 'headwear', gender: 'mens', sizes: OS,
    description: 'Patterned sailor beanie with pompom and the OVER IT eye.',
    fabric: 'Wool blend knit.',
    details: ['One size', 'Soft, unstructured shape', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#C5A47F,#7C5956,#E0D5CA)', slug: 'over-it-sailor-pompom-beanie-multi', images: [assetUrl('/images/pilot/23_multicolor-sailor-beanie-with-pompom/a_produto.jpg'), assetUrl('/images/pilot/23_multicolor-sailor-beanie-with-pompom/b_modelo.jpg'), assetUrl('/images/pilot/23_multicolor-sailor-beanie-with-pompom/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-24', title: 'OVER IT Alpaca Patch Beanie', price: 85, category: 'accessories', subcategory: 'headwear', gender: 'unisex', sizes: OS,
    description: 'Ribbed alpaca-blend beanie with a tonal OVER IT eye patch.',
    fabric: 'Alpaca wool blend.',
    details: ['One size', 'Soft, unstructured shape', 'OVER IT eye patch', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-alpaca-patch-beanie-white', images: [assetUrl('/images/pilot/24_white-alpaca-beanie-with-patch/a_produto.jpg'), assetUrl('/images/pilot/24_white-alpaca-beanie-with-patch/b_modelo.jpg'), assetUrl('/images/pilot/24_white-alpaca-beanie-with-patch/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-25', title: 'OVER IT Eye Bucket Hat', price: 70, category: 'accessories', subcategory: 'headwear', gender: 'unisex', sizes: OS,
    description: 'Cotton bucket hat with the OVER IT eye on the front.',
    fabric: '100% cotton twill.',
    details: ['One size', 'Soft, unstructured shape', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy', hex: '#252739', slug: 'over-it-eye-bucket-hat-navy', images: [assetUrl('/images/pilot/25_blue-cotton-label-hat/a_produto.jpg'), assetUrl('/images/pilot/25_blue-cotton-label-hat/b_modelo.jpg'), assetUrl('/images/pilot/25_blue-cotton-label-hat/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-28', title: 'OVER IT Ringer Tee', price: 75, category: 'tees', gender: 'unisex', sizes: APPAREL,
    description: 'Ringer tee with contrast trims and the embroidered OVER IT eye.',
    fabric: '100% cotton jersey.',
    details: ['Boxy fit with dropped shoulders', 'Ribbed crew neckline', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-ringer-tee-white', images: [assetUrl('/images/pilot/28_white-cotton-t-shirt-with-embroidery/a_produto.jpg'), assetUrl('/images/pilot/28_white-cotton-t-shirt-with-embroidery/b_modelo.jpg'), assetUrl('/images/pilot/28_white-cotton-t-shirt-with-embroidery/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-29', title: 'OVER IT Mesh Runner Sneaker', price: 225, category: 'sneakers', gender: 'mens', sizes: SNEAKER,
    description: 'Mesh and suede runner with a gum sole and OVER IT eye detailing.',
    fabric: 'Mesh, suede and rubber.',
    details: ['True to size', 'Cushioned footbed, rubber outsole', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-mesh-runner-sneaker-white', images: [assetUrl('/images/pilot/29_white-mesh-mirage-sneakers/a_produto.jpg'), assetUrl('/images/pilot/29_white-mesh-mirage-sneakers/b_modelo.jpg'), assetUrl('/images/pilot/29_white-mesh-mirage-sneakers/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-30', title: 'OVER IT Leather Pump', price: 265, category: 'sneakers', gender: 'womens', sizes: PUMP,
    description: 'Pointed cowhide leather pump on a sculpted heel.',
    fabric: 'Cowhide leather.',
    details: ['True to size', 'Leather lining and sole', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Red', hex: '#7F1D1C', slug: 'over-it-leather-pump-red', images: [assetUrl('/images/pilot/30_red-cowhide-leather-pumps/a_produto.jpg'), assetUrl('/images/pilot/30_red-cowhide-leather-pumps/b_modelo.jpg'), assetUrl('/images/pilot/30_red-cowhide-leather-pumps/c_modelo.jpg')] },
      { colorName: 'Camel', hex: '#C0946E', slug: 'over-it-leather-pump-camel', images: [assetUrl('/images/pilot/30_red-cowhide-leather-pumps/cores/camel/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#5D2923,#BE8E6B,#E3D2C5)', slug: 'over-it-leather-pump-multi', images: [assetUrl('/images/pilot/30_red-cowhide-leather-pumps/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Black', hex: '#312F2C', slug: 'over-it-leather-pump-black', images: [assetUrl('/images/pilot/30_red-cowhide-leather-pumps/cores/preto/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-32', title: 'OVER IT Double-Breasted Wool Blazer', price: 495, category: 'outerwear', gender: 'mens', sizes: APPAREL,
    description: 'Double-breasted wool blazer with the OVER IT sleeve plate.',
    fabric: 'Wool suiting.',
    details: ['Relaxed fit, true to size', 'Notch lapels, flap pockets, half lined', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy', hex: '#1D1D28', slug: 'over-it-double-breasted-wool-blazer-navy', images: [assetUrl('/images/pilot/32_blue-double-breasted-wool-blazer/a_produto.jpg'), assetUrl('/images/pilot/32_blue-double-breasted-wool-blazer/b_modelo.jpg'), assetUrl('/images/pilot/32_blue-double-breasted-wool-blazer/c_modelo.jpg')] },
      { colorName: 'Camel', hex: '#AB805B', slug: 'over-it-double-breasted-wool-blazer-camel', images: [assetUrl('/images/pilot/32_blue-double-breasted-wool-blazer/cores/camel/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#3F2A22', slug: 'over-it-double-breasted-wool-blazer-chocolate', images: [assetUrl('/images/pilot/32_blue-double-breasted-wool-blazer/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#272029,#D3CBC6,#A27C62)', slug: 'over-it-double-breasted-wool-blazer-multi', images: [assetUrl('/images/pilot/32_blue-double-breasted-wool-blazer/cores/multicolor/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-33', title: 'OVER IT Check Wool Blazer', price: 475, category: 'outerwear', gender: 'unisex', sizes: APPAREL,
    description: 'Single-breasted checked wool blazer with the OVER IT sleeve plate.',
    fabric: 'Wool check suiting.',
    details: ['Relaxed fit, true to size', 'Notch lapels, flap pockets, half lined', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Grey Check', hex: '#797670', slug: 'over-it-check-wool-blazer-grey-check', images: [assetUrl('/images/pilot/33_grey-single-breasted-checkered-wool-blazer/a_produto.jpg'), assetUrl('/images/pilot/33_grey-single-breasted-checkered-wool-blazer/b_modelo.jpg'), assetUrl('/images/pilot/33_grey-single-breasted-checkered-wool-blazer/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#725A44', slug: 'over-it-check-wool-blazer-chocolate', images: [assetUrl('/images/pilot/33_grey-single-breasted-checkered-wool-blazer/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#95775A,#D2BCA6,#5B432C)', slug: 'over-it-check-wool-blazer-multi', images: [assetUrl('/images/pilot/33_grey-single-breasted-checkered-wool-blazer/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Navy', hex: '#5E626A', slug: 'over-it-check-wool-blazer-navy', images: [assetUrl('/images/pilot/33_grey-single-breasted-checkered-wool-blazer/cores/navy/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-34', title: 'OVER IT Pinstripe Wool Blazer', price: 525, category: 'outerwear', gender: 'mens', sizes: APPAREL,
    description: 'Double-breasted pinstripe wool blazer with the OVER IT sleeve plate.',
    fabric: 'Wool pinstripe suiting.',
    details: ['Relaxed fit, true to size', 'Notch lapels, flap pockets, half lined', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy Pinstripe', hex: '#262832', slug: 'over-it-pinstripe-wool-blazer-navy-pinstripe', images: [assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/a_produto.jpg'), assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/b_modelo.jpg'), assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/c_modelo.jpg')] },
      { colorName: 'Navy', hex: '#262832', slug: 'over-it-pinstripe-wool-blazer-navy', images: [assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/cores/azul-marinho/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#47372E', slug: 'over-it-pinstripe-wool-blazer-chocolate', images: [assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#24222C,#4F2D2B,#C9C1BA)', slug: 'over-it-pinstripe-wool-blazer-multi', images: [assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#5A5743', slug: 'over-it-pinstripe-wool-blazer-olive', images: [assetUrl('/images/pilot/34_blue-double-breasted-striped-wool-blazer/cores/oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-36', title: 'OVER IT Baggy Jeans', price: 175, category: 'pants', gender: 'unisex', sizes: WAIST,
    description: 'Baggy-fit five-pocket jeans in white cotton denim with the OVER IT eye.',
    fabric: '100% cotton denim.',
    details: ['Relaxed fit through the leg', 'Belt loops, side and back pockets', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-baggy-jeans-white', images: [assetUrl('/images/pilot/36_white-baggy-fit-cotton-jeans/a_produto.jpg'), assetUrl('/images/pilot/36_white-baggy-fit-cotton-jeans/b_modelo.jpg'), assetUrl('/images/pilot/36_white-baggy-fit-cotton-jeans/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-37', title: 'OVER IT Check Wool Trousers', price: 245, category: 'pants', gender: 'unisex', sizes: WAIST,
    description: 'Large-fit checked wool trousers with pressed creases.',
    fabric: 'Wool check.',
    details: ['Relaxed fit through the leg', 'Belt loops, side and back pockets', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Grey Check', hex: '#75736D', slug: 'over-it-check-wool-trousers-grey-check', images: [assetUrl('/images/pilot/37_grey-large-fit-checked-wool-trousers/a_produto.jpg'), assetUrl('/images/pilot/37_grey-large-fit-checked-wool-trousers/b_modelo.jpg'), assetUrl('/images/pilot/37_grey-large-fit-checked-wool-trousers/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#6D523E', slug: 'over-it-check-wool-trousers-chocolate', images: [assetUrl('/images/pilot/37_grey-large-fit-checked-wool-trousers/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#9D8569,#614E36,#D7C2AB)', slug: 'over-it-check-wool-trousers-multi', images: [assetUrl('/images/pilot/37_grey-large-fit-checked-wool-trousers/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Navy', hex: '#606269', slug: 'over-it-check-wool-trousers-navy', images: [assetUrl('/images/pilot/37_grey-large-fit-checked-wool-trousers/cores/navy/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-38', title: 'OVER IT Boxy Striped Shirt', price: 145, category: 'shirts', gender: 'mens', sizes: APPAREL,
    description: 'Boxy striped cotton shirt with the embroidered OVER IT eye.',
    fabric: '100% cotton poplin.',
    details: ['Relaxed fit', 'Button front, curved hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Blue Stripe', hex: '#7591C3', slug: 'over-it-boxy-striped-shirt-blue-stripe', images: [assetUrl('/images/pilot/38_blue-boxy-striped-cotton-shirt/a_produto.jpg'), assetUrl('/images/pilot/38_blue-boxy-striped-cotton-shirt/b_modelo.jpg'), assetUrl('/images/pilot/38_blue-boxy-striped-cotton-shirt/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-39', title: 'OVER IT Pocket Shirt', price: 165, category: 'shirts', gender: 'mens', sizes: APPAREL,
    description: 'Cotton shirt with twin flap pockets and the OVER IT eye.',
    fabric: '100% cotton.',
    details: ['Relaxed fit', 'Button front, curved hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-pocket-shirt-white', images: [assetUrl('/images/pilot/39_white-cotton-shirt-with-pockets/a_produto.jpg'), assetUrl('/images/pilot/39_white-cotton-shirt-with-pockets/b_modelo.jpg'), assetUrl('/images/pilot/39_white-cotton-shirt-with-pockets/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#72503B', slug: 'over-it-pocket-shirt-chocolate', images: [assetUrl('/images/pilot/39_white-cotton-shirt-with-pockets/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#F2EAE2,#77493D,#C0B3A4)', slug: 'over-it-pocket-shirt-multi', images: [assetUrl('/images/pilot/39_white-cotton-shirt-with-pockets/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#7A7C60', slug: 'over-it-pocket-shirt-olive', images: [assetUrl('/images/pilot/39_white-cotton-shirt-with-pockets/cores/verde-oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-41', title: 'OVER IT Leather Pouch Bag', price: 395, category: 'accessories', subcategory: 'bags', gender: 'unisex', sizes: OS,
    description: 'Soft lamb leather drawstring pouch bag with the OVER IT eye plate.',
    fabric: 'Lamb leather.',
    details: ['Drawstring closure', 'Lined interior with inner pocket', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black', hex: '#2D2E2F', slug: 'over-it-leather-pouch-bag-black', images: [assetUrl('/images/pilot/41_black-lamb-leather-candy-pouch-bag/a_produto.jpg'), assetUrl('/images/pilot/41_black-lamb-leather-candy-pouch-bag/b_modelo.jpg'), assetUrl('/images/pilot/41_black-lamb-leather-candy-pouch-bag/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#5A3F32', slug: 'over-it-leather-pouch-bag-chocolate', images: [assetUrl('/images/pilot/41_black-lamb-leather-candy-pouch-bag/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Cream', hex: '#DECCB7', slug: 'over-it-leather-pouch-bag-cream', images: [assetUrl('/images/pilot/41_black-lamb-leather-candy-pouch-bag/cores/creme/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#453127,#77594D,#DACDC1)', slug: 'over-it-leather-pouch-bag-multi', images: [assetUrl('/images/pilot/41_black-lamb-leather-candy-pouch-bag/cores/multicolor/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-43', title: 'OVER IT Flap Backpack', price: 265, category: 'accessories', subcategory: 'bags', gender: 'unisex', sizes: OS,
    description: 'Nylon flap backpack with twin front pockets and the OVER IT eye plate.',
    fabric: 'Recycled nylon.',
    details: ['Adjustable padded straps', 'Lined interior with inner pocket', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Green', hex: '#214E43', slug: 'over-it-flap-backpack-green', images: [assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/a_produto.jpg'), assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/b_modelo.jpg'), assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/c_modelo.jpg')] },
      { colorName: 'Navy', hex: '#29364C', slug: 'over-it-flap-backpack-navy', images: [assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/cores/azul-marinho/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#523A2C', slug: 'over-it-flap-backpack-chocolate', images: [assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#21342C,#6E5F51,#DFD7C9)', slug: 'over-it-flap-backpack-multi', images: [assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Bottle Green', hex: '#214E43', slug: 'over-it-flap-backpack-bottle-green', images: [assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/cores/verde-garrafa/a_produto.jpg'), assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/cores/verde-garrafa/b_modelo.jpg'), assetUrl('/images/pilot/43_green-nylon-marcel-flap-backpack/cores/verde-garrafa/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-44', title: 'OVER IT Raw-Hem Bermuda Shorts', price: 135, category: 'pants', gender: 'mens', sizes: APPAREL,
    description: 'Straight bermuda shorts in cotton with fringed hems and the OVER IT eye.',
    fabric: '100% cotton.',
    details: ['Straight fit, above the knee', 'Belt loops, side and back pockets', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-raw-hem-bermuda-shorts-white', images: [assetUrl('/images/pilot/44_white-cotton-straight-bermuda-shorts/a_produto.jpg'), assetUrl('/images/pilot/44_white-cotton-straight-bermuda-shorts/b_modelo.jpg'), assetUrl('/images/pilot/44_white-cotton-straight-bermuda-shorts/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#674B3D', slug: 'over-it-raw-hem-bermuda-shorts-chocolate', images: [assetUrl('/images/pilot/44_white-cotton-straight-bermuda-shorts/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#584236,#F1E8DF,#AE9F93)', slug: 'over-it-raw-hem-bermuda-shorts-multi', images: [assetUrl('/images/pilot/44_white-cotton-straight-bermuda-shorts/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Black', hex: '#1F2022', slug: 'over-it-raw-hem-bermuda-shorts-black', images: [assetUrl('/images/pilot/44_white-cotton-straight-bermuda-shorts/cores/preto/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-45', title: 'OVER IT Piqué Polo', price: 95, category: 'tees', gender: 'mens', sizes: APPAREL,
    description: 'Cotton piqué polo with the embroidered OVER IT eye.',
    fabric: '100% cotton piqué.',
    details: ['Boxy fit with dropped shoulders', 'Ribbed crew neckline', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Blue', hex: '#086CCA', slug: 'over-it-pique-polo-blue', images: [assetUrl('/images/pilot/45_blue-cotton-polo/a_produto.jpg'), assetUrl('/images/pilot/45_blue-cotton-polo/b_modelo.jpg'), assetUrl('/images/pilot/45_blue-cotton-polo/c_modelo.jpg')] },
    ],
  },
  {
    group: 'pilot-47', title: 'OVER IT Leather Zip Jacket', price: 895, category: 'outerwear', gender: 'womens', sizes: APPAREL,
    description: 'Goat leather zip jacket with shearling collar and the OVER IT sleeve plate.',
    fabric: 'Goat leather, shearling collar.',
    details: ['Relaxed fit, true to size', 'Full front closure, lined body', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Brown', hex: '#895A2F', slug: 'over-it-leather-zip-jacket-brown', images: [assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/a_produto.jpg'), assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/b_modelo.jpg'), assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/c_modelo.jpg')] },
      { colorName: 'Caramel', hex: '#895A2F', slug: 'over-it-leather-zip-jacket-caramel', images: [assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/cores/caramelo/a_produto.jpg'), assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/cores/caramelo/b_modelo.jpg'), assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/cores/caramelo/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#4F3526', slug: 'over-it-leather-zip-jacket-chocolate', images: [assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#A67D52,#5B3C2F,#DFD1BF)', slug: 'over-it-leather-zip-jacket-multi', images: [assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#626347', slug: 'over-it-leather-zip-jacket-olive', images: [assetUrl('/images/pilot/47_brown-goat-leather-zipped-jacket/cores/oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-49', title: 'OVER IT Patch Overshirt — Womens', price: 195, category: 'shirts', gender: 'womens', sizes: APPAREL,
    description: 'Cotton overshirt with the OVER IT eye patch on the sleeve.',
    fabric: '100% cotton twill.',
    details: ['Relaxed fit', 'Button front, curved hem', 'OVER IT eye patch', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy', hex: '#1B2A41', slug: 'over-it-patch-overshirt-womens-navy', images: [assetUrl('/images/pilot/49_blue-cotton-overshirt-with-patch/a_produto.jpg'), assetUrl('/images/pilot/49_blue-cotton-overshirt-with-patch/b_modelo.jpg'), assetUrl('/images/pilot/49_blue-cotton-overshirt-with-patch/c_modelo.jpg')] },
      { colorName: 'Ecru', hex: '#EDE9DE', slug: 'over-it-patch-overshirt-womens-ecru', images: [assetUrl('/images/pilot/49_blue-cotton-overshirt-with-patch/cores/ecru/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#192840,#504339,#C6BEB3)', slug: 'over-it-patch-overshirt-womens-multi', images: [assetUrl('/images/pilot/49_blue-cotton-overshirt-with-patch/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Black', hex: '#282A2D', slug: 'over-it-patch-overshirt-womens-black', images: [assetUrl('/images/pilot/49_blue-cotton-overshirt-with-patch/cores/preto/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-50', title: 'OVER IT Goat Embroidery Sweater — Womens', price: 245, category: 'knitwear', gender: 'womens', sizes: APPAREL,
    description: 'Crewneck wool sweater with an embroidered goat scene and the OVER IT eye.',
    fabric: 'Wool knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Beige', hex: '#E7D1A5', slug: 'over-it-goat-embroidery-sweater-womens-beige', images: [assetUrl('/images/pilot/50_beige-wool-sweater-with-goat-embroidery/a_produto.jpg'), assetUrl('/images/pilot/50_beige-wool-sweater-with-goat-embroidery/b_modelo.jpg'), assetUrl('/images/pilot/50_beige-wool-sweater-with-goat-embroidery/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#592228', slug: 'over-it-goat-embroidery-sweater-womens-bordeaux', images: [assetUrl('/images/pilot/50_beige-wool-sweater-with-goat-embroidery/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Cream', hex: '#EADECA', slug: 'over-it-goat-embroidery-sweater-womens-cream', images: [assetUrl('/images/pilot/50_beige-wool-sweater-with-goat-embroidery/cores/creme/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#565145,#BF976D,#E1D9CF)', slug: 'over-it-goat-embroidery-sweater-womens-multi', images: [assetUrl('/images/pilot/50_beige-wool-sweater-with-goat-embroidery/cores/multicolor/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-53', title: 'OVER IT Sailor Pompom Beanie — Womens', price: 75, category: 'accessories', subcategory: 'headwear', gender: 'womens', sizes: OS,
    description: 'Patterned sailor beanie with pompom and the OVER IT eye.',
    fabric: 'Wool blend knit.',
    details: ['One size', 'Soft, unstructured shape', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#C4A27D,#765252,#DFD6CC)', slug: 'over-it-sailor-pompom-beanie-womens-multi', images: [assetUrl('/images/pilot/53_multicolor-sailor-beanie-with-pompom/a_produto.jpg'), assetUrl('/images/pilot/53_multicolor-sailor-beanie-with-pompom/b_modelo.jpg'), assetUrl('/images/pilot/53_multicolor-sailor-beanie-with-pompom/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#74372E', slug: 'over-it-sailor-pompom-beanie-womens-bordeaux', images: [assetUrl('/images/pilot/53_multicolor-sailor-beanie-with-pompom/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#7D5438', slug: 'over-it-sailor-pompom-beanie-womens-chocolate', images: [assetUrl('/images/pilot/53_multicolor-sailor-beanie-with-pompom/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Ecru', hex: '#E3D4C1', slug: 'over-it-sailor-pompom-beanie-womens-ecru', images: [assetUrl('/images/pilot/53_multicolor-sailor-beanie-with-pompom/cores/ecru/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-57', title: 'OVER IT Striped Tee', price: 75, category: 'tees', gender: 'unisex', sizes: APPAREL,
    description: 'Striped cotton tee with the embroidered OVER IT eye.',
    fabric: '100% cotton jersey.',
    details: ['Boxy fit with dropped shoulders', 'Ribbed crew neckline', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Yellow Stripe', hex: '#EACA82', slug: 'over-it-striped-tee-yellow-stripe', images: [assetUrl('/images/pilot/57_yellow-striped-cotton-t-shirt/a_produto.jpg'), assetUrl('/images/pilot/57_yellow-striped-cotton-t-shirt/b_modelo.jpg'), assetUrl('/images/pilot/57_yellow-striped-cotton-t-shirt/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#833D46', slug: 'over-it-striped-tee-bordeaux', images: [assetUrl('/images/pilot/57_yellow-striped-cotton-t-shirt/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#CA9B70,#81564E,#E2C9B3)', slug: 'over-it-striped-tee-multi', images: [assetUrl('/images/pilot/57_yellow-striped-cotton-t-shirt/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#727360', slug: 'over-it-striped-tee-olive', images: [assetUrl('/images/pilot/57_yellow-striped-cotton-t-shirt/cores/verde-oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-59', title: 'OVER IT Mesh Runner Sneaker — Womens', price: 225, category: 'sneakers', gender: 'womens', sizes: SNEAKER,
    description: 'Mesh and suede runner with a gum sole and OVER IT eye detailing.',
    fabric: 'Mesh, suede and rubber.',
    details: ['True to size', 'Cushioned footbed, rubber outsole', 'OVER IT eye plate', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-mesh-runner-sneaker-womens-white', images: [assetUrl('/images/pilot/59_white-mesh-mirage-sneakers/a_produto.jpg'), assetUrl('/images/pilot/59_white-mesh-mirage-sneakers/b_modelo.jpg'), assetUrl('/images/pilot/59_white-mesh-mirage-sneakers/c_modelo.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#9D6F4F,#DFD5C9,#44342E)', slug: 'over-it-mesh-runner-sneaker-womens-multi', images: [assetUrl('/images/pilot/59_white-mesh-mirage-sneakers/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Black', hex: '#504234', slug: 'over-it-mesh-runner-sneaker-womens-black', images: [assetUrl('/images/pilot/59_white-mesh-mirage-sneakers/cores/preto/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#7D6746', slug: 'over-it-mesh-runner-sneaker-womens-olive', images: [assetUrl('/images/pilot/59_white-mesh-mirage-sneakers/cores/verde-oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-68', title: 'OVER IT Boxy Striped Shirt — Womens', price: 145, category: 'shirts', gender: 'womens', sizes: APPAREL,
    description: 'Boxy striped cotton shirt with the embroidered OVER IT eye.',
    fabric: '100% cotton poplin.',
    details: ['Relaxed fit', 'Button front, curved hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Blue Stripe', hex: '#7291CC', slug: 'over-it-boxy-striped-shirt-womens-blue-stripe', images: [assetUrl('/images/pilot/68_blue-boxy-striped-cotton-shirt/a_produto.jpg'), assetUrl('/images/pilot/68_blue-boxy-striped-cotton-shirt/b_modelo.jpg'), assetUrl('/images/pilot/68_blue-boxy-striped-cotton-shirt/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#694A38', slug: 'over-it-boxy-striped-shirt-womens-chocolate', images: [assetUrl('/images/pilot/68_blue-boxy-striped-cotton-shirt/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#444F68,#532A30,#C1AB9A)', slug: 'over-it-boxy-striped-shirt-womens-multi', images: [assetUrl('/images/pilot/68_blue-boxy-striped-cotton-shirt/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#70705A', slug: 'over-it-boxy-striped-shirt-womens-olive', images: [assetUrl('/images/pilot/68_blue-boxy-striped-cotton-shirt/cores/verde-oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-70', title: 'OVER IT Poplin Shirt', price: 145, category: 'shirts', gender: 'womens', sizes: APPAREL,
    description: 'Crisp cotton poplin shirt with the embroidered OVER IT eye.',
    fabric: '100% cotton poplin.',
    details: ['Relaxed fit', 'Button front, curved hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'White', hex: '#F7F7F5', slug: 'over-it-poplin-shirt-white', images: [assetUrl('/images/pilot/70_white-cotton-shirt/a_produto.jpg'), assetUrl('/images/pilot/70_white-cotton-shirt/b_modelo.jpg'), assetUrl('/images/pilot/70_white-cotton-shirt/c_modelo.jpg')] },
      { colorName: 'Navy', hex: '#2A3655', slug: 'over-it-poplin-shirt-navy', images: [assetUrl('/images/pilot/70_white-cotton-shirt/cores/azul-marinho/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#F3E9DF,#D3B99F,#606066)', slug: 'over-it-poplin-shirt-multi', images: [assetUrl('/images/pilot/70_white-cotton-shirt/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Dusty Pink', hex: '#E4AEAC', slug: 'over-it-poplin-shirt-dusty-pink', images: [assetUrl('/images/pilot/70_white-cotton-shirt/cores/rosa-velho/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-78', title: 'OVER IT Piqué Polo — Womens', price: 95, category: 'tees', gender: 'womens', sizes: APPAREL,
    description: 'Cotton piqué polo with the embroidered OVER IT eye.',
    fabric: '100% cotton piqué.',
    details: ['Boxy fit with dropped shoulders', 'Ribbed crew neckline', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Blue', hex: '#0B77DE', slug: 'over-it-pique-polo-womens-blue', images: [assetUrl('/images/pilot/78_blue-cotton-polo/a_produto.jpg'), assetUrl('/images/pilot/78_blue-cotton-polo/b_modelo.jpg'), assetUrl('/images/pilot/78_blue-cotton-polo/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#6D202F', slug: 'over-it-pique-polo-womens-bordeaux', images: [assetUrl('/images/pilot/78_blue-cotton-polo/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#242E50,#C5A384,#E7DDD2)', slug: 'over-it-pique-polo-womens-multi', images: [assetUrl('/images/pilot/78_blue-cotton-polo/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Bottle Green', hex: '#4A7760', slug: 'over-it-pique-polo-womens-bottle-green', images: [assetUrl('/images/pilot/78_blue-cotton-polo/cores/verde-garrafa/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-88', title: 'OVER IT Knit Hoodie', price: 225, category: 'hoodies', gender: 'mens', sizes: APPAREL,
    description: 'Fine-knit hoodie with the OVER IT eye.',
    fabric: 'Merino wool blend knit.',
    details: ['Relaxed fit', 'Lined hood, ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Black', hex: '#1D1C20', slug: 'over-it-knit-hoodie-black', images: [assetUrl('/images/pilot/88_zinnia-knit-hoodie/a_produto.jpg'), assetUrl('/images/pilot/88_zinnia-knit-hoodie/b_modelo.jpg'), assetUrl('/images/pilot/88_zinnia-knit-hoodie/c_modelo.jpg')] },
      { colorName: 'Chocolate', hex: '#503A2F', slug: 'over-it-knit-hoodie-chocolate', images: [assetUrl('/images/pilot/88_zinnia-knit-hoodie/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#54252D,#B28766,#E1D0C0)', slug: 'over-it-knit-hoodie-multi', images: [assetUrl('/images/pilot/88_zinnia-knit-hoodie/cores/multicolor/a_produto.jpg')] },
      { colorName: 'Olive', hex: '#4A4C3C', slug: 'over-it-knit-hoodie-olive', images: [assetUrl('/images/pilot/88_zinnia-knit-hoodie/cores/verde-oliva/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-95', title: 'OVER IT Flannel Check Shirt', price: 145, category: 'shirts', gender: 'unisex', sizes: APPAREL,
    description: 'Brushed flannel check shirt with the OVER IT eye.',
    fabric: 'Brushed cotton flannel.',
    details: ['Relaxed fit', 'Button front, curved hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Red Check', hex: '#5A1B36', slug: 'over-it-flannel-check-shirt-red-check', images: [assetUrl('/images/pilot/95_albion-long-sleeve-shirt/a_produto.jpg'), assetUrl('/images/pilot/95_albion-long-sleeve-shirt/b_modelo.jpg'), assetUrl('/images/pilot/95_albion-long-sleeve-shirt/c_modelo.jpg')] },
      { colorName: 'Bordeaux Check', hex: '#4C2C2D', slug: 'over-it-flannel-check-shirt-bordeaux-check', images: [assetUrl('/images/pilot/95_albion-long-sleeve-shirt/cores/bordeaux-oliva/a_produto.jpg')] },
      { colorName: 'Chocolate Check', hex: '#805B44', slug: 'over-it-flannel-check-shirt-chocolate-check', images: [assetUrl('/images/pilot/95_albion-long-sleeve-shirt/cores/chocolate-camel/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#47232F,#887B65,#CFBEAB)', slug: 'over-it-flannel-check-shirt-multi', images: [assetUrl('/images/pilot/95_albion-long-sleeve-shirt/cores/multicolor/a_produto.jpg')] },
    ],
  },
  {
    group: 'pilot-203', title: 'OVER IT Zip Knit Jacket', price: 165, category: 'knitwear', gender: 'womens', sizes: APPAREL,
    description: 'Cropped zip-through knit with contrast piping and the embroidered OVER IT eye.',
    fabric: 'Cotton blend knit.',
    details: ['Relaxed fit', 'Ribbed cuffs and hem', 'Embroidered OVER IT eye', 'Designed in Lisbon'],
    variants: [
      { colorName: 'Navy', hex: '#1D2239', slug: 'over-it-zip-knit-jacket-navy', images: [assetUrl('/images/pilot/203_kiddo-full-zip-knit/a_produto.jpg'), assetUrl('/images/pilot/203_kiddo-full-zip-knit/b_modelo.jpg'), assetUrl('/images/pilot/203_kiddo-full-zip-knit/c_modelo.jpg')] },
      { colorName: 'Bordeaux', hex: '#53222B', slug: 'over-it-zip-knit-jacket-bordeaux', images: [assetUrl('/images/pilot/203_kiddo-full-zip-knit/cores/bordeaux/a_produto.jpg')] },
      { colorName: 'Chocolate', hex: '#412D23', slug: 'over-it-zip-knit-jacket-chocolate', images: [assetUrl('/images/pilot/203_kiddo-full-zip-knit/cores/chocolate/a_produto.jpg')] },
      { colorName: 'Multi', hex: 'linear-gradient(135deg,#33322C,#B48E6D,#DDCDBE)', slug: 'over-it-zip-knit-jacket-multi', images: [assetUrl('/images/pilot/203_kiddo-full-zip-knit/cores/multicolor/a_produto.jpg')] },
    ],
  },
]

export const overitPilotProducts: Product[] = pieces.flatMap((piece) => {
  const colors = piece.variants.map((v) => ({ name: v.colorName, hex: v.hex }))
  return piece.variants.map(
    (v): Product => ({
      id: v.slug,
      slug: v.slug,
      title: piece.title,
      price: piece.price,
      category: piece.category,
      ...(piece.subcategory ? { subcategory: piece.subcategory } : {}),
      gender: piece.gender,
      group: piece.group,
      color: { name: v.colorName, hex: v.hex },
      colors,
      sizes: piece.sizes,
      images: v.images,
      tags: ['new', 'pilot', 'winter-2026', piece.group],
      createdAt: CREATED,
      description: piece.description,
      details: piece.details,
      fabric: piece.fabric,
    }),
  )
})

/** Slug of the original (first) colourway of each pilot piece, keyed by group. */
export const pilotPrimarySlugByGroup: Record<string, string> = Object.fromEntries(
  pieces.map((piece) => [piece.group, piece.variants[0].slug]),
)
