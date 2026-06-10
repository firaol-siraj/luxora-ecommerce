import { Breadcrumb } from '@/components/ui/Breadcrumb/Breadcrumb'
import { CheckoutForm } from '@/components/checkout/CheckoutForm/CheckoutForm'
import { OrderSummary } from '@/components/checkout/OrderSummary/OrderSummary'
import { ROUTES } from '@/lib/constants'
import { useCartStore } from '@/stores/cartStore'

export default function CheckoutPage() {
  const items = useCartStore((state) => state.items)

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumb
        items={[
          { label: 'Cart', href: ROUTES.CART },
          { label: 'Checkout' },
        ]}
        className="mb-6"
      />
      <h1 className="text-display-lg font-semibold tracking-tight">Checkout</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <CheckoutForm />
        </div>
        <div className="lg:col-span-2">
          <OrderSummary items={items} />
        </div>
      </div>
    </section>
  )
}
