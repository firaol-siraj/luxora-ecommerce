import { Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/Button/Button'
import { cn } from '@/lib/cn'

interface QuantitySelectorProps {
  quantity: number
  onChange: (quantity: number) => void
  min?: number
  max?: number
  className?: string
}

export function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 99,
  className,
}: QuantitySelectorProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-md border border-border',
        className,
      )}
    >
      <Button
        variant="ghost"
        size="sm"
        className="h-10 w-10 rounded-none px-0"
        onClick={() => onChange(Math.max(min, quantity - 1))}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-4 w-4" />
      </Button>
      <span className="flex h-10 w-12 items-center justify-center text-sm font-medium tabular-nums">
        {quantity}
      </span>
      <Button
        variant="ghost"
        size="sm"
        className="h-10 w-10 rounded-none px-0"
        onClick={() => onChange(Math.min(max, quantity + 1))}
        disabled={quantity >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-4 w-4" />
      </Button>
    </div>
  )
}
