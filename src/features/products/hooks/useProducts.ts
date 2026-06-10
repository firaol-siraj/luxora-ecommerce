import { useQuery } from '@tanstack/react-query'
import { fetchProducts } from '@/services/api/products.api'
import type { ProductFilters } from '@/types/product.types'

export function useProducts(filters: ProductFilters) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
  })
}
