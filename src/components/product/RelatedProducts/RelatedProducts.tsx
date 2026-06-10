import { ProductCard } from '@/components/product/ProductCard/ProductCard'
import { ProductCardSkeleton } from '@/components/ui/Skeleton/Skeleton'
import { useRelatedProducts } from '@/features/products/hooks/useRelatedProducts'

interface RelatedProductsProps {
  category: string
  excludeId: number
}

export function RelatedProducts({ category, excludeId }: RelatedProductsProps) {
  const { data, isLoading } = useRelatedProducts(category, excludeId)

  if (!isLoading && (!data || data.length === 0)) return null

  return (
    <section className="mt-16">
      <h2 className="text-heading-md font-semibold tracking-tight">
        You May Also Like
      </h2>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 lg:gap-6">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))
          : data?.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
      </div>
    </section>
  )
}
