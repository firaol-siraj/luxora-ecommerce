import { Outlet } from 'react-router-dom'
import { CartDrawer } from '@/components/cart/CartDrawer/CartDrawer'
import { Footer } from '@/components/layout/Footer/Footer'
import { Header } from '@/components/layout/Header/Header'
import { MobileNav } from '@/components/layout/MobileNav/MobileNav'
import { PageTransition } from '@/components/layout/PageTransition/PageTransition'

export function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <MobileNav />
      <CartDrawer />
      <main className="flex-1">
        <PageTransition>
          <Outlet />
        </PageTransition>
      </main>
      <Footer />
    </div>
  )
}
