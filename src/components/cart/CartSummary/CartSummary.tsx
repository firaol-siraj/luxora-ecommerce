import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card/Card'
import { calcCartTotals, getFreeShippingRemaining } from '@/lib/cart'
import { formatCurrency } from '@/lib/format'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/cn'

interface CartSummaryProps {
  subtotal: number
  itemCount: number
  checkoutLabel?: string
  checkoutHref?: string
  onCheckout?: () => void
  className?: string
}

export function CartSummary({
  subtotal,
  itemCount,
  checkoutLabel = 'Proceed to Checkout',
  checkoutHref = ROUTES.CHECKOUT,
  onCheckout,
  className,
}: CartSummaryProps) {
  const { shippingCost, tax, total } = calcCartTotals(subtotal)

  return (
    <Card className={cn('sticky top-24', className)}>
      <CardHeader>
        <CardTitle>Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-foreground-muted">
              Subtotal ({itemCount} items)
            </span>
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
          <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatCurrency(total)}</span>
          </div>
        </div>

        {getFreeShippingRemaining(subtotal) > 0 && (
          <p className="text-xs text-foreground-muted">
            Add {formatCurrency(getFreeShippingRemaining(subtotal))} more for
            free shipping.
          </p>
        )}

        {onCheckout ? (
          <Button className="w-full" onClick={onCheckout}>
            {checkoutLabel}
          </Button>
        ) : (
          <Link to={checkoutHref} className="block">
            <Button className="w-full">{checkoutLabel}</Button>
          </Link>
        )}
      </CardContent>
    </Card>
  )
}
