import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge/Badge'
import { Button } from '@/components/ui/Button/Button'
import { PriceDisplay } from '@/components/product/PriceDisplay/PriceDisplay'
import { RatingStars } from '@/components/product/RatingStars/RatingStars'
import { WishlistButton } from '@/components/product/WishlistButton/WishlistButton'
import { useToast } from '@/hooks/useToast'
import { productPath } from '@/lib/routes'
import { cn } from '@/lib/cn'
import { useCartStore } from '@/stores/cartStore'
import { useUiStore } from '@/stores/uiStore'
import type { Product } from '@/types/product.types'

interface ProductCardProps {
  product: Product
  index?: number
  className?: string
}

export function ProductCard({ product, index = 0, className }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const setCartDrawerOpen = useUiStore((state) => state.setCartDrawerOpen)
  const { success } = useToast()

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
    })
    success('Added to cart')
    setCartDrawerOpen(true)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={cn('group', className)}
    >
      <Link to={productPath(product.id)} className="block">
        <div className="relative overflow-hidden rounded-lg border border-border bg-surface">
          <div className="aspect-[4/5] overflow-hidden bg-surface-elevated">
            <img
              src={product.thumbnail}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {product.discountPercentage > 0 && (
            <Badge variant="error" className="absolute left-3 top-3">
              Sale
            </Badge>
          )}

          <div className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100">
            <WishlistButton product={product} size="sm" />
          </div>

          <div className="absolute bottom-3 left-3 right-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
            <Button
              size="sm"
              className="w-full gap-2"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-4 w-4" />
              Add to Cart
            </Button>
          </div>
        </div>

        <div className="mt-3 space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-foreground-subtle">
            {product.brand}
          </p>
          <h3 className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
            {product.title}
          </h3>
          <RatingStars rating={product.rating} />
          <PriceDisplay
            price={product.price}
            discountPercentage={product.discountPercentage}
            size="sm"
          />
        </div>
      </Link>
    </motion.article>
  )
}
