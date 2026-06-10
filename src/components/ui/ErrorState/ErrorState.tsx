import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/Button/Button'

interface ErrorStateProps {
  message?: string
  onRetry?: () => void
}

export function ErrorState({
  message = 'Something went wrong. Please try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-error/10 text-error">
        <AlertTriangle className="h-8 w-8" />
      </div>
      <h3 className="text-lg font-semibold">Error</h3>
      <p className="mt-2 max-w-sm text-sm text-foreground-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" className="mt-6" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  )
}
