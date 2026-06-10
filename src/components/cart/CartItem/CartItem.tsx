import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { QuantitySelector } from '@/components/product/QuantitySelector/QuantitySelector'
import { PriceDisplay } from '@/components/product/PriceDisplay/PriceDisplay'
import { Button } from '@/components/ui/Button/Button'
import { formatCurrency } from '@/lib/format'
import { productPath } from '@/lib/routes'
import { useCartStore } from '@/stores/cartStore'
import type { CartItem as CartItemType } from '@/types/cart.types'

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)

  return (
    <div className="flex gap-4 border-b border-border py-6 last:border-0">
      <Link
        to={productPath(item.id)}
        className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-border bg-surface-elevated"
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between sm:flex-row sm:items-center">
        <div className="min-w-0">
          <Link
            to={productPath(item.id)}
            className="line-clamp-2 text-sm font-medium hover:text-accent"
          >
            {item.title}
          </Link>
          <p className="mt-1 text-sm text-foreground-muted">
            {formatCurrency(item.price)} each
          </p>
        </div>

        <div className="mt-3 flex items-center gap-4 sm:mt-0">
          <QuantitySelector
            quantity={item.quantity}
            onChange={(qty) => updateQuantity(item.id, qty)}
          />
          <PriceDisplay price={item.price * item.quantity} size="md" />
          <Button
            variant="ghost"
            size="sm"
            className="h-9 w-9 px-0 text-foreground-muted hover:text-error"
            onClick={() => removeItem(item.id)}
            aria-label={`Remove ${item.title}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
