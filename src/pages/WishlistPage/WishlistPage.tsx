import { Heart, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { Button } from '@/components/ui/Button/Button'
import { EmptyState } from '@/components/ui/EmptyState/EmptyState'
import { formatCurrency } from '@/lib/format'
import { productPath } from '@/lib/routes'
import { ROUTES } from '@/lib/constants'
import { useCartStore } from '@/stores/cartStore'
import { useWishlistStore } from '@/stores/wishlistStore'
import { useToast } from '@/hooks/useToast'

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items)
  const removeItem = useWishlistStore((state) => state.removeItem)
  const addItem = useCartStore((state) => state.addItem)
  const { success } = useToast()

  const handleMoveToCart = (item: (typeof items)[0]) => {
    addItem({
      id: item.id,
      title: item.title,
      price: item.price,
      thumbnail: item.thumbnail,
    })
    removeItem(item.id)
    success('Moved to cart')
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[{ label: 'Home', href: ROUTES.HOME }, { label: 'Wishlist' }]}
        className="mb-6"
      />
      <h1 className="text-display-lg font-semibold tracking-tight">
        Wishlist
      </h1>
      <p className="mt-2 text-foreground-muted">
        {items.length} saved item{items.length !== 1 ? 's' : ''}
      </p>

      {items.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-8 w-8" />}
          title="Your wishlist is empty"
          description="Save products you love and come back to them later."
          action={
            <Link to={ROUTES.SHOP}>
              <Button>Browse Products</Button>
            </Link>
          }
        />
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex gap-4 rounded-lg border border-border bg-surface p-4"
            >
              <Link
                to={productPath(item.id)}
                className="h-24 w-20 shrink-0 overflow-hidden rounded-md"
              >
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  <Link
                    to={productPath(item.id)}
                    className="line-clamp-2 text-sm font-medium hover:text-accent"
                  >
                    {item.title}
                  </Link>
                  <p className="mt-1 text-sm tabular-nums">
                    {formatCurrency(item.price)}
                  </p>
                </div>
                <div className="mt-3 flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1 gap-1"
                    onClick={() => handleMoveToCart(item)}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Cart
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 w-9 px-0 text-error"
                    onClick={() => removeItem(item.id)}
                    aria-label="Remove"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
