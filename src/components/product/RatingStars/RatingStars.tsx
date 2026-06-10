import { Star } from 'lucide-react'
import { cn } from '@/lib/cn'

interface RatingStarsProps {
  rating: number
  className?: string
  size?: 'sm' | 'md'
}

export function RatingStars({ rating, className, size = 'sm' }: RatingStarsProps) {
  const iconSize = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            iconSize,
            i < Math.round(rating)
              ? 'fill-warning text-warning'
              : 'fill-border text-border',
          )}
        />
      ))}
      <span className="ml-1 text-xs text-foreground-muted">
        {rating.toFixed(1)}
      </span>
    </div>
  )
}
