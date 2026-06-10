import { useQuery } from '@tanstack/react-query'
import { fetchRelatedProducts } from '@/services/api/products.api'

export function useRelatedProducts(category: string, excludeId: number) {
  return useQuery({
    queryKey: ['related-products', category, excludeId],
    queryFn: () => fetchRelatedProducts(category, excludeId),
    enabled: Boolean(category) && excludeId > 0,
  })
}
