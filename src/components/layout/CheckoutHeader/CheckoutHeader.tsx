import { ArrowLeft, Lock } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button/Button'
import { APP_NAME, ROUTES } from '@/lib/constants'

export function CheckoutHeader() {
  const navigate = useNavigate()

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            className="gap-2"
            onClick={() => navigate(ROUTES.CART)}
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to cart</span>
          </Button>
          <Link
            to={ROUTES.HOME}
            className="text-lg font-semibold tracking-tight text-foreground"
          >
            {APP_NAME}
          </Link>
        </div>

        <div className="flex items-center gap-2 text-sm text-foreground-muted">
          <Lock className="h-4 w-4" />
          <span className="hidden sm:inline">Secure checkout</span>
        </div>
      </div>
    </header>
  )
}
