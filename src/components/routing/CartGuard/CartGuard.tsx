import type { ReactNode } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { ROUTES } from '@/lib/constants'
import { useCartStore } from '@/stores/cartStore'

interface CartGuardProps {
  children: ReactNode
}

export function CartGuard({ children }: CartGuardProps) {
  const hasItems = useCartStore((state) => state.items.length > 0)
  const location = useLocation()

  if (!hasItems) {
    return <Navigate to={ROUTES.CART} replace state={{ from: location }} />
  }

  return children
}
