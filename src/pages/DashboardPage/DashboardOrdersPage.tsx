import { Link } from 'react-router-dom'
import { Badge } from '@/components/ui/Badge/Badge'
import { Button } from '@/components/ui/Button/Button'
import { Card, CardContent } from '@/components/ui/Card/Card'
import { EmptyState } from '@/components/ui/EmptyState/EmptyState'
import { formatCurrency, formatDate } from '@/lib/format'
import { ROUTES } from '@/lib/constants'
import { useOrderStore } from '@/stores/orderStore'

export default function DashboardOrdersPage() {
  const orders = useOrderStore((state) => state.orders)

  if (orders.length === 0) {
    return (
      <EmptyState
        title="No orders yet"
        description="When you place an order, it will appear here."
        action={
          <Link to={ROUTES.SHOP}>
            <Button>Start Shopping</Button>
          </Link>
        }
      />
    )
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <Card key={order.id}>
          <CardContent className="flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <p className="font-mono text-sm font-medium">{order.id}</p>
                <Badge
                  variant={
                    order.status === 'delivered'
                      ? 'success'
                      : order.status === 'shipped'
                        ? 'accent'
                        : 'warning'
                  }
                >
                  {order.status}
                </Badge>
              </div>
              <p className="mt-1 text-sm text-foreground-muted">
                {formatDate(order.createdAt)} · {order.items.length} item
                {order.items.length !== 1 ? 's' : ''}
              </p>
            </div>
            <p className="text-lg font-semibold tabular-nums">
              {formatCurrency(order.total)}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
