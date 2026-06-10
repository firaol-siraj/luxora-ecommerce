import { ShoppingBag } from 'lucide-react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ProductGallery } from '@/components/product/ProductGallery/ProductGallery'
import { PriceDisplay } from '@/components/product/PriceDisplay/PriceDisplay'
import { QuantitySelector } from '@/components/product/QuantitySelector/QuantitySelector'
import { RatingStars } from '@/components/product/RatingStars/RatingStars'
import { RelatedProducts } from '@/components/product/RelatedProducts/RelatedProducts'
import { WishlistButton } from '@/components/product/WishlistButton/WishlistButton'
import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { Badge } from '@/components/ui/Badge/Badge'
import { Button } from '@/components/ui/Button/Button'
import { ErrorState } from '@/components/ui/ErrorState/ErrorState'
import { ProductCardSkeleton } from '@/components/ui/Skeleton/Skeleton'
import { useProduct } from '@/features/products/hooks/useProduct'
import { usePageTitle } from '@/hooks/usePageTitle'
import { useToast } from '@/hooks/useToast'
import { formatCategory } from '@/lib/format'
import { ROUTES } from '@/lib/constants'
import { shopPath } from '@/lib/routes'
import { useCartStore } from '@/stores/cartStore'

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const productId = Number(id)
  const { data: product, isLoading, isError, refetch } = useProduct(productId)
  const [quantity, setQuantity] = useState(1)
  const addItem = useCartStore((state) => state.addItem)
  const { success } = useToast()

  usePageTitle(product?.title)

  const handleAddToCart = () => {
    if (!product) return
    addItem(
      {
        id: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
      quantity,
    )
    success(`Added ${quantity} item(s) to cart`)
  }

  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <ProductCardSkeleton />
          <ProductCardSkeleton />
        </div>
      </section>
    )
  }

  if (isError || !product) {
    return <ErrorState message="Product not found" onRetry={() => refetch()} />
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: 'Home', href: ROUTES.HOME },
          { label: 'Shop', href: ROUTES.SHOP },
          {
            label: formatCategory(product.category),
            href: shopPath({ category: product.category }),
          },
          { label: product.title },
        ]}
        className="mb-8"
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} title={product.title} />

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <p className="text-sm font-medium uppercase tracking-wider text-foreground-subtle">
            {product.brand}
          </p>
          <h1 className="mt-2 text-heading-lg font-semibold tracking-tight">
            {product.title}
          </h1>
          <RatingStars rating={product.rating} size="md" className="mt-3" />
          <PriceDisplay
            price={product.price}
            discountPercentage={product.discountPercentage}
            size="lg"
            className="mt-4"
          />

          <div className="mt-4 flex items-center gap-2">
            <Badge variant={product.stock > 10 ? 'success' : 'warning'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </Badge>
            <Badge variant="accent">{formatCategory(product.category)}</Badge>
          </div>

          <p className="mt-6 text-foreground-muted leading-relaxed">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <QuantitySelector
              quantity={quantity}
              onChange={setQuantity}
              max={product.stock}
            />
            <Button
              size="lg"
              className="flex-1 gap-2 sm:flex-none"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
            >
              <ShoppingBag className="h-5 w-5" />
              Add to Cart
            </Button>
            <WishlistButton product={product} size="md" />
          </div>
        </motion.div>
      </div>

      <RelatedProducts category={product.category} excludeId={product.id} />
    </section>
  )
}
