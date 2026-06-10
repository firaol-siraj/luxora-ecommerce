import { ShoppingBag } from 'lucide-react'
import { cn } from '@/lib/cn'
import { useCartStore } from '@/stores/cartStore'
import { useUiStore } from '@/stores/uiStore'

interface CartIconProps {
  className?: string
}

export function CartIcon({ className }: CartIconProps) {
  const itemCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  )
  const toggleCartDrawer = useUiStore((state) => state.toggleCartDrawer)

  return (
    <button
      type="button"
      onClick={toggleCartDrawer}
      aria-label={`Cart, ${itemCount} items`}
      className={cn(
        'relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-surface text-foreground transition-colors hover:bg-surface-elevated',
        className,
      )}
    >
      <ShoppingBag className="h-5 w-5" />
      {itemCount > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </button>
  )
}
