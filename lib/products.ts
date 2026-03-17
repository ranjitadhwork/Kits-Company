import { PRODUCTS, type ProductData } from './data/products'

export type Product = ProductData

export async function getProducts(): Promise<Product[]> {
  // Using local data now
  return PRODUCTS
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  // Finding in local products
  return PRODUCTS.find((p) => p.slug === slug)
}

export async function getProductsByLine(line: 'gourmet' | 'everyday' | 'limited-edition'): Promise<Product[]> {
  const products = await getProducts()
  return products.filter((p) => p.line === line)
}
