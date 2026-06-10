import { formatCurrency, calcDiscountedPrice } from '@/lib/format'
import { cn } from '@/lib/cn'

interface PriceDisplayProps {
  price: number
  discountPercentage?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeStyles = {
  sm: 'text-sm',
  md: 'text-lg',
  lg: 'text-2xl',
} as const

export function PriceDisplay({
  price,
  discountPercentage = 0,
  size = 'md',
  className,
}: PriceDisplayProps) {
  const hasDiscount = discountPercentage > 0
  const finalPrice = hasDiscount
    ? calcDiscountedPrice(price, discountPercentage)
    : price

  return (
    <div className={cn('flex items-baseline gap-2', className)}>
      <span
        className={cn(
          'font-semibold tabular-nums tracking-tight',
          sizeStyles[size],
        )}
      >
        {formatCurrency(finalPrice)}
      </span>
      {hasDiscount && (
        <>
          <span className="text-sm text-foreground-muted line-through tabular-nums">
            {formatCurrency(price)}
          </span>
          <span className="text-xs font-medium text-error">
            -{Math.round(discountPercentage)}%
          </span>
        </>
      )}
    </div>
  )
}
