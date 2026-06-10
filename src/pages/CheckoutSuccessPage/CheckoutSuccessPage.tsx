import { CheckCircle2 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button/Button'
import { Card, CardContent } from '@/components/ui/Card/Card'
import { formatCurrency, formatDate } from '@/lib/format'
import { ROUTES } from '@/lib/constants'
import { useOrderStore } from '@/stores/orderStore'

export default function CheckoutSuccessPage() {
  const [searchParams] = useSearchParams()
  const orderId = searchParams.get('orderId')
  const order = useOrderStore((state) =>
    orderId ? state.getOrder(orderId) : state.orders[0],
  )

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10 text-success"
      >
        <CheckCircle2 className="h-10 w-10" />
      </motion.div>

      <h1 className="text-display-lg font-semibold tracking-tight">
        Order Confirmed!
      </h1>
      <p className="mt-3 text-foreground-muted">
        Thank you for your purchase. A confirmation has been sent to your email.
      </p>

      {order && (
        <Card className="mt-8 w-full text-left">
          <CardContent className="space-y-3 pt-6 text-sm">
            <div className="flex justify-between">
              <span className="text-foreground-muted">Order ID</span>
              <span className="font-mono font-medium">{order.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground-muted">Date</span>
              <span>{formatDate(order.createdAt)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground-muted">Total</span>
              <span className="font-semibold tabular-nums">
                {formatCurrency(order.total)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-foreground-muted">Status</span>
              <span className="capitalize text-accent">{order.status}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to={ROUTES.DASHBOARD_ORDERS}>
          <Button>View Orders</Button>
        </Link>
        <Link to={ROUTES.SHOP}>
          <Button variant="secondary">Continue Shopping</Button>
        </Link>
      </div>
    </section>
  )
}
