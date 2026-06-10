import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card/Card'
import { formatCurrency } from '@/lib/format'
import { calcCartTotals } from '@/lib/cart'
import type { CartItem } from '@/types/cart.types'

interface OrderSummaryProps {
  items: CartItem[]
}

export function OrderSummary({ items }: OrderSummaryProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  )
  const { shippingCost, tax, total } = calcCartTotals(subtotal)

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle>Your Order</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="max-h-64 space-y-3 overflow-y-auto">
          {items.map((item) => (
            <li key={item.id} className="flex gap-3 text-sm">
              <img
                src={item.thumbnail}
                alt=""
                className="h-12 w-10 rounded object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="line-clamp-1 font-medium">{item.title}</p>
                <p className="text-foreground-muted">Qty: {item.quantity}</p>
              </div>
              <span className="shrink-0 tabular-nums">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground-muted">Subtotal</span>
            <span className="tabular-nums">{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground-muted">Shipping</span>
            <span className="tabular-nums">
              {shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-foreground-muted">Tax</span>
            <span className="tabular-nums">{formatCurrency(tax)}</span>
          </div>
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatCurrency(total)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
