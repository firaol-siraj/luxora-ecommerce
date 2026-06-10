import { X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { CartItem } from '@/components/cart/CartItem/CartItem'
import { Button } from '@/components/ui/Button/Button'
import { EmptyState } from '@/components/ui/EmptyState/EmptyState'
import { formatCurrency } from '@/lib/format'
import { ROUTES } from '@/lib/constants'
import { useCartStore } from '@/stores/cartStore'
import { useUiStore } from '@/stores/uiStore'
import { calcCartTotals } from '@/lib/cart'

export function CartDrawer() {
  const isOpen = useUiStore((state) => state.isCartDrawerOpen)
  const setCartDrawerOpen = useUiStore((state) => state.setCartDrawerOpen)
  const items = useCartStore((state) => state.items)
  const navigate = useNavigate()

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const { total } = calcCartTotals(subtotal)

  const handleCheckout = () => {
    setCartDrawerOpen(false)
    navigate(ROUTES.CHECKOUT)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40"
            onClick={() => setCartDrawerOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-border bg-surface shadow-lg"
          >
            <div className="flex items-center justify-between border-b border-border p-4">
              <h2 className="text-lg font-semibold">
                Cart ({itemCount})
              </h2>
              <Button
                variant="ghost"
                size="sm"
                className="h-9 w-9 px-0"
                onClick={() => setCartDrawerOpen(false)}
                aria-label="Close cart"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex-1 overflow-y-auto px-4">
              {items.length === 0 ? (
                <EmptyState
                  title="Your cart is empty"
                  description="Browse our collection and add items to your cart."
                  action={
                    <Link to={ROUTES.SHOP} onClick={() => setCartDrawerOpen(false)}>
                      <Button>Shop Now</Button>
                    </Link>
                  }
                />
              ) : (
                items.map((item) => <CartItem key={item.id} item={item} />)
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-border p-4 space-y-3">
                <div className="flex justify-between text-base font-semibold">
                  <span>Total</span>
                  <span className="tabular-nums">{formatCurrency(total)}</span>
                </div>
                <Button className="w-full" onClick={handleCheckout}>
                  Checkout
                </Button>
                <Link
                  to={ROUTES.CART}
                  onClick={() => setCartDrawerOpen(false)}
                  className="block text-center text-sm text-accent hover:underline"
                >
                  View full cart
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
