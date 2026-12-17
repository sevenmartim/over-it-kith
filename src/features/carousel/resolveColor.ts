import { products, siblingForColor, type Product, type ProductColor } from '../../data/products'

/**
 * Find the product that represents `color` for a card showing `product`.
 * 1. exact sibling (same title) via data/products#siblingForColor
 * 2. same category product in that color that lists `product`'s color as a
 *    sibling colorway (e.g. Vintage Box Logo Tee White ↔ Classic Logo Tee Black)
 */
export function resolveColorProduct(product: Product, color: ProductColor): Product | undefined {
  if (color.name === product.color.name) return product
  // Grouped pieces (pilot catalogue) only ever resolve within their own group.
  if (product.group) return siblingForColor(product, color.name)
  return (
    siblingForColor(product, color.name) ??
    products.find(
      (p) =>
        p.id !== product.id &&
        !p.group &&
        p.category === product.category &&
        p.color.name === color.name &&
        p.colors.some((c) => c.name === product.color.name),
    )
  )
}
