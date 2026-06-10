import { ShoppingBag } from 'lucide-react'
import { CartItem } from '@/components/cart/CartItem/CartItem'
import { CartSummary } from '@/components/cart/CartSummary/CartSummary'
import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { Button } from '@/components/ui/Button/Button'
import { EmptyState } from '@/components/ui/EmptyState/EmptyState'
import { ROUTES } from '@/lib/constants'
import { useCartStore } from '@/stores/cartStore'
import { Link } from 'react-router-dom'

export default function CartPage() {
  const items = useCartStore((state) => state.items)

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: 'Home', href: ROUTES.HOME }, { label: 'Cart' }]}
        className="mb-6"
      />
      <h1 className="text-display-lg font-semibold tracking-tight">
        Shopping Cart
      </h1>

      {items.length === 0 ? (
        <EmptyState
          icon={<ShoppingBag className="h-8 w-8" />}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet."
          action={
            <Link to={ROUTES.SHOP}>
              <Button>Start Shopping</Button>
            </Link>
          }
        />
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>
          <CartSummary subtotal={subtotal} itemCount={itemCount} />
        </div>
      )}
    </section>
  )
}
