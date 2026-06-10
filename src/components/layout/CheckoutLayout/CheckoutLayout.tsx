import { Outlet } from 'react-router-dom'
import { CheckoutHeader } from '@/components/layout/CheckoutHeader/CheckoutHeader'
import { PageTransition } from '@/components/layout/PageTransition/PageTransition'

export function CheckoutLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <CheckoutHeader />
      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
    </div>
  )
}
