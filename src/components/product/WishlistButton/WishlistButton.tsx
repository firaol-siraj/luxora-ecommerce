import { Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button/Button'
import { useToast } from '@/hooks/useToast'
import { cn } from '@/lib/cn'
import { useWishlistStore } from '@/stores/wishlistStore'
import type { Product } from '@/types/product.types'

interface WishlistButtonProps {
  product: Product
  className?: string
  size?: 'sm' | 'md'
}

export function WishlistButton({
  product,
  className,
  size = 'md',
}: WishlistButtonProps) {
  const isInWishlist = useWishlistStore((state) =>
    state.items.some((item) => item.id === product.id),
  )
  const toggleItem = useWishlistStore((state) => state.toggleItem)
  const { success, info } = useToast()

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleItem(product)
    if (isInWishlist) info('Removed from wishlist')
    else success('Added to wishlist')
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={handleToggle}
      aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
      className={cn(
        size === 'sm' ? 'h-9 w-9 px-0' : 'h-10 w-10 px-0',
        isInWishlist && 'border-error/30 text-error',
        className,
      )}
    >
      <motion.div
        key={isInWishlist ? 'on' : 'off'}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 500, damping: 15 }}
      >
        <Heart className={cn('h-4 w-4', isInWishlist && 'fill-current')} />
      </motion.div>
    </Button>
  )
}
