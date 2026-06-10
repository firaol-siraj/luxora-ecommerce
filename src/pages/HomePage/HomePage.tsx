import { useNavigate } from 'react-router-dom'
import { ProductGrid } from '@/components/product/ProductGrid/ProductGrid'
import { Button } from '@/components/ui/Button/Button'
import { Hero } from '@/components/marketing/Hero/Hero'
import { FeatureStrip } from '@/components/marketing/FeatureStrip/FeatureStrip'
import { CategoryShowcase } from '@/components/marketing/CategoryShowcase/CategoryShowcase'
import { Newsletter } from '@/components/marketing/Newsletter/Newsletter'
import { useProducts } from '@/features/products/hooks/useProducts'
import { ROUTES } from '@/lib/constants'

export default function HomePage() {
  const navigate = useNavigate()
  const { data, isLoading } = useProducts({ limit: 8, sort: 'rating' })

  return (
    <>
      <Hero />
      <FeatureStrip />
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-heading-lg font-semibold tracking-tight">
              Trending Now
            </h2>
            <p className="mt-2 text-foreground-muted">
              Top-rated products loved by our customers
            </p>
          </div>
          <Button variant="ghost" onClick={() => navigate(ROUTES.SHOP)}>
            View All
          </Button>
        </div>
        <ProductGrid products={data?.products ?? []} isLoading={isLoading} />
      </section>
      <CategoryShowcase />
      <Newsletter />
    </>
  )
}
