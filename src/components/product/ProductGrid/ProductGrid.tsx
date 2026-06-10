import { ProductCard } from '@/components/product/ProductCard/ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Skeleton/Skeleton'
import type { Product } from '@/types/product.types'

interface ProductGridProps {
  products: Product[]
  isLoading?: boolean
  skeletonCount?: number
}

export function ProductGrid({
  products,
  isLoading = false,
  skeletonCount = 8,
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  )
}
