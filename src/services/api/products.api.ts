import { apiClient } from '@/services/api/client'
import { mapProduct, mapProducts } from '@/services/mappers/product.mapper'
import type {
  DummyJsonCategory,
  DummyJsonProductResponse,
  DummyJsonProductsResponse,
} from '@/types/api.types'
import type { Category, Product, ProductFilters } from '@/types/product.types'

const DEFAULT_LIMIT = 12

export async function fetchProducts(filters: ProductFilters = {}) {
  const limit = filters.limit ?? DEFAULT_LIMIT
  const page = filters.page ?? 1
  const skip = (page - 1) * limit

  if (filters.q) {
    const { data } = await apiClient.get<DummyJsonProductsResponse>(
      '/products/search',
      { params: { q: filters.q } },
    )
    let products = mapProducts(data.products)
    products = applyClientFilters(products, filters)
    return { products, total: products.length, page, limit }
  }

  if (filters.category) {
    const { data } = await apiClient.get<DummyJsonProductsResponse>(
      `/products/category/${filters.category}`,
    )
    let products = mapProducts(data.products)
    products = applyClientFilters(products, filters)
    return { products, total: products.length, page, limit }
  }

  const { data } = await apiClient.get<DummyJsonProductsResponse>('/products', {
    params: { limit: 100, skip: 0 },
  })

  let products = mapProducts(data.products)
  products = applyClientFilters(products, filters)
  const total = products.length
  const paginated = products.slice(skip, skip + limit)

  return { products: paginated, total, page, limit }
}

export async function fetchProductById(id: number) {
  const { data } = await apiClient.get<DummyJsonProductResponse>(
    `/products/${id}`,
  )
  return mapProduct(data)
}

export async function fetchCategories(): Promise<Category[]> {
  const { data } = await apiClient.get<DummyJsonCategory[]>(
    '/products/categories',
  )
  return data.map((item) => ({
    slug: item.slug,
    name: item.name,
  }))
}

export async function fetchRelatedProducts(category: string, excludeId: number) {
  const { data } = await apiClient.get<DummyJsonProductsResponse>(
    `/products/category/${category}`,
  )
  return mapProducts(data.products)
    .filter((p) => p.id !== excludeId)
    .slice(0, 4)
}

function applyClientFilters(products: Product[], filters: ProductFilters) {
  let result = [...products]

  if (filters.minPrice !== undefined) {
    result = result.filter((p) => p.price >= filters.minPrice!)
  }
  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= filters.maxPrice!)
  }

  switch (filters.sort) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      result.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      result.sort((a, b) => b.rating - a.rating)
      break
    case 'title':
      result.sort((a, b) => a.title.localeCompare(b.title))
      break
    default:
      break
  }

  return result
}
